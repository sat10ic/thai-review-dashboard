// Konvy Scraper - Based on research findings (7/10 difficulty, best structure for MVP)
// This scraper extracts product reviews from Konvy Thailand e-commerce platform

import * as cheerio from 'cheerio';

export interface KonvyReview {
  reviewer_name: string;
  rating: number;
  review_title?: string;
  review_text: string;
  review_date: string;
  helpful_count?: number;
  verified_purchase?: boolean;
}

export interface KonvyProduct {
  name: string;
  price?: number;
  image_url?: string;
  total_reviews: number;
  avg_rating: number;
}

/**
 * Scrape product details and reviews from Konvy product page
 * @param url - Konvy product URL
 * @returns Product info and reviews
 */
export async function scrapeKonvyProduct(url: string): Promise<{
  product: KonvyProduct;
  reviews: KonvyReview[];
}> {
  try {
    // Fetch the product page
    const response = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
        'Accept-Language': 'th-TH,th;q=0.9,en-US;q=0.8,en;q=0.7',
      },
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch page: ${response.statusText}`);
    }

    const html = await response.text();
    const $ = cheerio.load(html);

    // Extract product information
    const product: KonvyProduct = {
      name: extractProductName($),
      price: extractPrice($),
      image_url: extractImageUrl($),
      total_reviews: extractTotalReviews($),
      avg_rating: extractAvgRating($),
    };

    // Extract reviews
    const reviews: KonvyReview[] = [];
    
    // Konvy review selectors (these may need adjustment based on actual HTML structure)
    $('.review-item, .review-card, [class*="review"]').each((_, element) => {
      try {
        const $review = $(element);
        
        const review: KonvyReview = {
          reviewer_name: $review.find('.reviewer-name, [class*="reviewer"]').first().text().trim() || 'Anonymous',
          rating: extractReviewRating($review),
          review_title: $review.find('.review-title, [class*="title"]').first().text().trim() || undefined,
          review_text: extractReviewText($review),
          review_date: extractReviewDate($review),
          helpful_count: extractHelpfulCount($review),
          verified_purchase: checkVerifiedPurchase($review),
        };

        if (review.review_text) {
          reviews.push(review);
        }
      } catch (err) {
        console.error('Error parsing individual review:', err);
      }
    });

    return { product, reviews };
  } catch (error) {
    console.error('Konvy scraping error:', error);
    throw error;
  }
}

/**
 * Helper functions for extracting data from HTML
 */

function extractProductName($: cheerio.CheerioAPI): string {
  const selectors = [
    'h1.product-name',
    '[class*="product"][class*="name"] h1',
    '[class*="product"][class*="title"]',
    'h1',
  ];

  for (const selector of selectors) {
    const text = $(selector).first().text().trim();
    if (text) return text;
  }

  return 'Unknown Product';
}

function extractPrice($: cheerio.CheerioAPI): number | undefined {
  const selectors = [
    '.price, .product-price',
    '[class*="price"]',
  ];

  for (const selector of selectors) {
    const text = $(selector).first().text().trim();
    const match = text.match(/[\d,]+/);
    if (match) {
      return parseFloat(match[0].replace(/,/g, ''));
    }
  }

  return undefined;
}

function extractImageUrl($: cheerio.CheerioAPI): string | undefined {
  const selectors = [
    '.product-image img',
    '[class*="product"][class*="image"] img',
    'img[class*="product"]',
  ];

  for (const selector of selectors) {
    const src = $(selector).first().attr('src');
    if (src) return src.startsWith('http') ? src : `https://konvy.com${src}`;
  }

  return undefined;
}

function extractTotalReviews($: cheerio.CheerioAPI): number {
  const selectors = [
    '.review-count',
    '[class*="review"][class*="count"]',
    '[class*="total"][class*="review"]',
  ];

  for (const selector of selectors) {
    const text = $(selector).first().text().trim();
    const match = text.match(/\d+/);
    if (match) return parseInt(match[0]);
  }

  // Fallback: count visible review elements
  return $('.review-item, .review-card, [class*="review"]').length;
}

function extractAvgRating($: cheerio.CheerioAPI): number {
  const selectors = [
    '.average-rating',
    '[class*="avg"][class*="rating"]',
    '[class*="rating"][class*="average"]',
  ];

  for (const selector of selectors) {
    const text = $(selector).first().text().trim();
    const match = text.match(/[\d.]+/);
    if (match) return parseFloat(match[0]);
  }

  return 0;
}

function extractReviewRating($review: cheerio.Cheerio): number {
  // Try to find star rating
  const starElements = $review.find('[class*="star"]');
  const filledStars = starElements.filter('[class*="filled"], [class*="active"]').length;
  
  if (filledStars > 0) return filledStars;

  // Try to find numeric rating
  const ratingText = $review.find('[class*="rating"]').first().text();
  const match = ratingText.match(/[\d.]+/);
  
  return match ? parseFloat(match[0]) : 5;
}

function extractReviewText($review: cheerio.Cheerio): string {
  const selectors = [
    '.review-text',
    '.review-content',
    '[class*="review"][class*="text"]',
    '[class*="review"][class*="content"]',
    'p',
  ];

  for (const selector of selectors) {
    const text = $review.find(selector).first().text().trim();
    if (text && text.length > 10) return text;
  }

  return '';
}

function extractReviewDate($review: cheerio.Cheerio): string {
  const selectors = [
    '.review-date',
    '[class*="date"]',
    'time',
  ];

  for (const selector of selectors) {
    const text = $review.find(selector).first().text().trim();
    if (text) return text;
    
    const datetime = $review.find(selector).first().attr('datetime');
    if (datetime) return datetime;
  }

  return new Date().toISOString();
}

function extractHelpfulCount($review: cheerio.Cheerio): number {
  const selectors = [
    '.helpful-count',
    '[class*="helpful"]',
  ];

  for (const selector of selectors) {
    const text = $review.find(selector).first().text().trim();
    const match = text.match(/\d+/);
    if (match) return parseInt(match[0]);
  }

  return 0;
}

function checkVerifiedPurchase($review: cheerio.Cheerio): boolean {
  const text = $review.text().toLowerCase();
  return text.includes('verified') || text.includes('ยืนยัน') || text.includes('ซื้อแล้ว');
}

/**
 * Scrape multiple pages of reviews
 * @param baseUrl - Product URL
 * @param maxPages - Maximum pages to scrape
 * @returns All reviews from multiple pages
 */
export async function scrapeKonvyMultiplePages(
  baseUrl: string,
  maxPages: number = 5
): Promise<KonvyReview[]> {
  const allReviews: KonvyReview[] = [];

  for (let page = 1; page <= maxPages; page++) {
    try {
      // Konvy pagination pattern (adjust based on actual site)
      const url = page === 1 ? baseUrl : `${baseUrl}?page=${page}`;
      
      const { reviews } = await scrapeKonvyProduct(url);
      
      if (reviews.length === 0) {
        // No more reviews, stop pagination
        break;
      }

      allReviews.push(...reviews);

      // Rate limiting: wait 2 seconds between requests
      if (page < maxPages) {
        await new Promise(resolve => setTimeout(resolve, 2000));
      }
    } catch (error) {
      console.error(`Error scraping page ${page}:`, error);
      break;
    }
  }

  return allReviews;
}
