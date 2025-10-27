import type { VercelRequest, VercelResponse } from '@vercel/node';
import { fetchFromAirtable } from './utils/airtable';
import { downloadBlob } from './utils/export-helper';

export default async function handler(
  req: VercelRequest,
  res: VercelResponse
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { format, fields, filters, includeTranslations, includeSentiment } = req.body;

    if (!format || !['json', 'csv'].includes(format)) {
      return res.status(400).json({ error: 'Valid format (json/csv) is required' });
    }

    // Build filter formula
    let filterConditions: string[] = [];

    if (filters?.platform) {
      filterConditions.push(`{platform} = "${filters.platform}"`);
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

    // Fetch reviews from Airtable
    const result = await fetchFromAirtable('Reviews', {
      filterByFormula: filterFormula || undefined,
      maxRecords: 1000, // Limit for export
    });

    const reviews = result.records.map((record: any) => {
      const data: any = {
        id: record.id,
      };

      // Add requested fields
      if (!fields || fields.includes('product_name')) {
        data.product_name = record.fields.product_id; // Would need to join with Products table
      }
      if (!fields || fields.includes('rating')) {
        data.rating = record.fields.rating;
      }
      if (!fields || fields.includes('review_text')) {
        data.review_text = record.fields.review_text;
      }
      if (includeTranslations && (!fields || fields.includes('review_text_translated'))) {
        data.review_text_translated = record.fields.review_text_translated;
      }
      if (includeSentiment && (!fields || fields.includes('sentiment_label'))) {
        data.sentiment_label = record.fields.sentiment_label;
        data.sentiment_confidence = record.fields.sentiment_confidence;
      }
      if (!fields || fields.includes('topics')) {
        data.topics = record.fields.topics ? JSON.parse(record.fields.topics) : [];
      }
      if (!fields || fields.includes('reviewer_name')) {
        data.reviewer_name = record.fields.reviewer_name;
      }
      if (!fields || fields.includes('review_timestamp')) {
        data.review_timestamp = record.fields.review_timestamp;
      }
      if (!fields || fields.includes('platform')) {
        data.platform = record.fields.platform;
      }
      if (!fields || fields.includes('helpful_count')) {
        data.helpful_count = record.fields.helpful_count;
      }

      return data;
    });

    // Generate export file
    if (format === 'json') {
      const jsonData = JSON.stringify({ reviews, total: reviews.length, exported_at: new Date().toISOString() }, null, 2);
      
      res.setHeader('Content-Type', 'application/json');
      res.setHeader('Content-Disposition', `attachment; filename=reviews_export_${Date.now()}.json`);
      res.status(200).send(jsonData);
    } else if (format === 'csv') {
      // Generate CSV
      const csvRows = [];
      
      // Header row
      const headers = Object.keys(reviews[0] || {});
      csvRows.push(headers.join(','));

      // Data rows
      for (const review of reviews) {
        const values = headers.map(header => {
          const value = review[header];
          if (Array.isArray(value)) {
            return `"${value.join(';')}"`;
          }
          if (typeof value === 'string' && value.includes(',')) {
            return `"${value.replace(/"/g, '""')}"`;
          }
          return value || '';
        });
        csvRows.push(values.join(','));
      }

      const csvData = csvRows.join('\n');
      
      res.setHeader('Content-Type', 'text/csv');
      res.setHeader('Content-Disposition', `attachment; filename=reviews_export_${Date.now()}.csv`);
      res.status(200).send(csvData);
    }

  } catch (error: any) {
    console.error('Export error:', error);
    res.status(500).json({ error: error.message || 'Internal server error' });
  }
}
