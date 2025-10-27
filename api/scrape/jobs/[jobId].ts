import type { VercelRequest, VercelResponse } from '@vercel/node';
import { fetchFromAirtable } from '../utils/airtable';

/**
 * GET /api/scrape/jobs/:jobId
 * Get status of a specific scraping job
 */
export default async function handler(
  req: VercelRequest,
  res: VercelResponse
) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { jobId } = req.query;

    if (!jobId || typeof jobId !== 'string') {
      return res.status(400).json({ error: 'Job ID is required' });
    }

    // Fetch job from Airtable
    const result = await fetchFromAirtable('ScrapingJobs', {
      filterByFormula: `RECORD_ID() = "${jobId}"`,
    });

    if (!result.records || result.records.length === 0) {
      return res.status(404).json({ error: 'Job not found' });
    }

    const record = result.records[0];
    
    const job = {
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
    };

    res.status(200).json(job);
  } catch (error: any) {
    console.error('Get job status error:', error);
    res.status(500).json({ error: error.message || 'Internal server error' });
  }
}
