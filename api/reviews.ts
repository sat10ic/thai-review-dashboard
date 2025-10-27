import type { VercelRequest, VercelResponse } from '@vercel/node';
import { fetchFromAirtable } from './utils/airtable';

export default async function handler(
  req: VercelRequest,
  res: VercelResponse
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { filters, page = 1, limit = 20 } = req.body;

    // Build filter formula
    let filterConditions: string[] = [];

    if (filters?.platform) {
      filterConditions.push(`{platform} = "${filters.platform}"`);
    }

    if (filters?.rating && filters.rating.length > 0) {
      const ratingFilters = filters.rating.map((r: number) => `{rating} = ${r}`);
      filterConditions.push(`OR(${ratingFilters.join(', ')})`);
    }

    if (filters?.sentiment && filters.sentiment.length > 0) {
      const sentimentFilters = filters.sentiment.map(
        (s: string) => `{sentiment_label} = "${s}"`
      );
      filterConditions.push(`OR(${sentimentFilters.join(', ')})`);
    }

    const filterFormula =
      filterConditions.length > 0
        ? `AND(${filterConditions.join(', ')})`
        : '';

    const offset = (page - 1) * limit;
    const result = await fetchFromAirtable('Reviews', {
      filterByFormula: filterFormula || undefined,
      maxRecords: limit,
      pageSize: limit,
      sort: [{ field: 'review_timestamp', direction: 'desc' }],
    });

    const reviews = result.records.map((record: any) => ({
      id: record.id,
      product_id: record.fields.product_id,
      source_id: record.fields.source_id,
      source_review_id: record.fields.source_review_id,
      rating: record.fields.rating,
      review_title: record.fields.review_title,
      review_text: record.fields.review_text,
      review_text_translated: record.fields.review_text_translated,
      language_code: record.fields.language_code,
      review_timestamp: record.fields.review_timestamp,
      reviewer_name: record.fields.reviewer_name,
      helpful_count: record.fields.helpful_count || 0,
      verified_purchase: record.fields.verified_purchase || false,
      sentiment_label: record.fields.sentiment_label,
      sentiment_confidence: record.fields.sentiment_confidence,
      translation_status: record.fields.translation_status || 'pending',
      topics: record.fields.topics ? JSON.parse(record.fields.topics) : [],
      platform: record.fields.platform,
    }));

    // Get total count (this is simplified - in production you'd need a separate count query)
    const total = reviews.length;

    res.status(200).json({ reviews, total });
  } catch (error: any) {
    console.error('Reviews error:', error);
    res.status(500).json({ error: error.message || 'Internal server error' });
  }
}
