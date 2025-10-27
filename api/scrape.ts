import type { VercelRequest, VercelResponse } from '@vercel/node';
import { scrapeKonvyProduct, scrapeKonvyMultiplePages } from './utils/konvy-scraper';
import { createInAirtable, updateInAirtable, fetchFromAirtable } from './utils/airtable';
import { translateWithOpenRouter, analyzeSentiment, extractTopics } from './utils/openrouter';

/**
 * POST /api/scrape
 * Start a new scraping job for a product URL
 */
export default async function handler(
  req: VercelRequest,
  res: VercelResponse
) {
  if (req.method === 'GET') {
    // GET: Return scraping jobs status
    return handleGetJobs(req, res);
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { url, platform, maxPages = 3 } = req.body;

    if (!url) {
      return res.status(400).json({ error: 'URL is required' });
    }

    if (!platform || platform !== 'konvy') {
      return res.status(400).json({ 
        error: 'Only Konvy platform is supported in MVP. Shopee and Lazada coming soon.' 
      });
    }

    // Create scraping job record in Airtable
    const jobRecord = await createInAirtable('ScrapingJobs', {
      url,
      platform,
      status: 'processing',
      started_at: new Date().toISOString(),
      progress: 0,
    });

    const jobId = jobRecord.id;

    // Start scraping in background (non-blocking)
    performScraping(jobId, url, platform, maxPages).catch(error => {
      console.error('Background scraping error:', error);
      updateInAirtable('ScrapingJobs', jobId, {
        status: 'failed',
        error_message: error.message,
        completed_at: new Date().toISOString(),
      });
    });

    // Return job immediately
    res.status(202).json({
      id: jobId,
      status: 'processing',
      message: 'Scraping job started. Check status at /api/scrape/jobs/' + jobId,
    });

  } catch (error: any) {
    console.error('Scrape API error:', error);
    res.status(500).json({ error: error.message || 'Internal server error' });
  }
}

/**
 * Perform the actual scraping and save to Airtable
 */
async function performScraping(
  jobId: string,
  url: string,
  platform: string,
  maxPages: number
) {
  try {
    // Step 1: Scrape product and first page of reviews
    const { product, reviews: firstPageReviews } = await scrapeKonvyProduct(url);

    // Create or find product in Airtable
    const existingProduct = await fetchFromAirtable('Products', {
      filterByFormula: `AND({url} = "${url}", {platform} = "${platform}")`,
    });

    let productId: string;

    if (existingProduct.records && existingProduct.records.length > 0) {
      // Update existing product
      productId = existingProduct.records[0].id;
      await updateInAirtable('Products', productId, {
        name: product.name,
        price: product.price,
        image_url: product.image_url,
        total_reviews: product.total_reviews,
        avg_rating: product.avg_rating,
        updated_at: new Date().toISOString(),
      });
    } else {
      // Create new product
      const productRecord = await createInAirtable('Products', {
        name: product.name,
        platform,
        url,
        price: product.price,
        image_url: product.image_url,
        total_reviews: product.total_reviews,
        avg_rating: product.avg_rating,
      });
      productId = productRecord.id;
    }

    // Update job with product info
    await updateInAirtable('ScrapingJobs', jobId, {
      product_name: product.name,
      total_reviews: product.total_reviews,
      progress: 20,
    });

    // Step 2: Scrape additional pages if needed
    let allReviews = [...firstPageReviews];
    
    if (maxPages > 1) {
      const additionalReviews = await scrapeKonvyMultiplePages(url, maxPages);
      allReviews = additionalReviews; // Use all reviews from multi-page scrape
    }

    // Update progress
    await updateInAirtable('ScrapingJobs', jobId, {
      scraped_reviews: allReviews.length,
      progress: 50,
    });

    // Step 3: Process and save reviews with Thai translation
    let processedCount = 0;

    for (const review of allReviews) {
      try {
        // Check if review already exists
        const existingReview = await fetchFromAirtable('Reviews', {
          filterByFormula: `AND({product_id} = "${productId}", {review_text} = "${review.review_text.replace(/"/g, '\\"')}")`,
        });

        if (existingReview.records && existingReview.records.length > 0) {
          // Skip duplicate
          continue;
        }

        // Translate review text (with rate limiting)
        let translatedText = '';
        let sentiment: any = { sentiment_label: 'neutral', confidence: 0.5 };
        let topics: string[] = [];

        try {
          // Translate Thai to English
          translatedText = await translateWithOpenRouter(review.review_text);
          
          // Wait 3 seconds to respect rate limits (20 req/min = 1 req/3sec)
          await new Promise(resolve => setTimeout(resolve, 3000));

          // Analyze sentiment
          sentiment = await analyzeSentiment(review.review_text);
          
          await new Promise(resolve => setTimeout(resolve, 3000));

          // Extract topics
          topics = await extractTopics(review.review_text);

          await new Promise(resolve => setTimeout(resolve, 3000));
        } catch (aiError) {
          console.error('AI processing error:', aiError);
          // Continue with empty/default values
        }

        // Save review to Airtable
        await createInAirtable('Reviews', {
          product_id: productId,
          source_id: platform,
          source_review_id: `${platform}-${Date.now()}-${processedCount}`,
          rating: review.rating,
          review_title: review.review_title,
          review_text: review.review_text,
          review_text_translated: translatedText,
          language_code: 'th',
          review_timestamp: review.review_date,
          reviewer_name: review.reviewer_name,
          helpful_count: review.helpful_count || 0,
          verified_purchase: review.verified_purchase || false,
          sentiment_label: sentiment.sentiment_label,
          sentiment_confidence: sentiment.confidence,
          translation_status: translatedText ? 'completed' : 'pending',
          topics: JSON.stringify(topics),
          platform,
        });

        processedCount++;

        // Update progress
        const progress = 50 + Math.floor((processedCount / allReviews.length) * 50);
        await updateInAirtable('ScrapingJobs', jobId, {
          scraped_reviews: processedCount,
          progress,
        });

      } catch (reviewError) {
        console.error('Error processing review:', reviewError);
        // Continue with next review
      }
    }

    // Step 4: Mark job as completed
    await updateInAirtable('ScrapingJobs', jobId, {
      status: 'completed',
      scraped_reviews: processedCount,
      progress: 100,
      completed_at: new Date().toISOString(),
    });

  } catch (error) {
    console.error('Scraping job failed:', error);
    throw error;
  }
}

/**
 * GET /api/scrape - List all scraping jobs
 */
async function handleGetJobs(req: VercelRequest, res: VercelResponse) {
  try {
    const result = await fetchFromAirtable('ScrapingJobs', {
      sort: [{ field: 'started_at', direction: 'desc' }],
      maxRecords: 50,
    });

    const jobs = result.records.map((record: any) => ({
      id: record.id,
      product_name: record.fields.product_name,
      platform: record.fields.platform,
      url: record.fields.url,
      status: record.fields.status,
      progress: record.fields.progress || 0,
      total_reviews: record.fields.total_reviews || 0,
      scraped_reviews: record.fields.scraped_reviews || 0,
      started_at: record.fields.started_at,
      completed_at: record.fields.completed_at,
      error_message: record.fields.error_message,
    }));

    res.status(200).json(jobs);
  } catch (error: any) {
    console.error('Get jobs error:', error);
    res.status(500).json({ error: error.message || 'Internal server error' });
  }
}
