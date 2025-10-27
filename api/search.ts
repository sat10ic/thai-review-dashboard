import type { VercelRequest, VercelResponse } from '@vercel/node';
import { fetchFromAirtable } from './utils/airtable';

export default async function handler(
  req: VercelRequest,
  res: VercelResponse
) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { query, platform } = req.query;

    if (!query) {
      return res.status(400).json({ error: 'Query parameter is required' });
    }

    // Search in Products table
    const filterFormula = platform
      ? `AND(SEARCH(LOWER("${query}"), LOWER({name})), {platform} = "${platform}")`
      : `SEARCH(LOWER("${query}"), LOWER({name}))`;

    const result = await fetchFromAirtable('Products', {
      filterByFormula: filterFormula,
      maxRecords: 20,
      sort: [{ field: 'total_reviews', direction: 'desc' }],
    });

    const products = result.records.map((record: any) => ({
      id: record.id,
      name: record.fields.name,
      platform: record.fields.platform,
      url: record.fields.url,
      price: record.fields.price,
      image_url: record.fields.image_url,
      category: record.fields.category,
      total_reviews: record.fields.total_reviews || 0,
      avg_rating: record.fields.avg_rating || 0,
    }));

    res.status(200).json(products);
  } catch (error: any) {
    console.error('Search error:', error);
    res.status(500).json({ error: error.message || 'Internal server error' });
  }
}
