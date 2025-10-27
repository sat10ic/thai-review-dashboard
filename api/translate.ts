import type { VercelRequest, VercelResponse } from '@vercel/node';
import { fetchFromAirtable, updateInAirtable } from './utils/airtable';
import { translateWithOpenRouter } from './utils/openrouter';

export default async function handler(
  req: VercelRequest,
  res: VercelResponse
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { reviewId } = req.body;

    if (!reviewId) {
      return res.status(400).json({ error: 'reviewId is required' });
    }

    // Fetch the review from Airtable
    const result = await fetchFromAirtable('Reviews', {
      filterByFormula: `RECORD_ID() = "${reviewId}"`,
    });

    if (!result.records || result.records.length === 0) {
      return res.status(404).json({ error: 'Review not found' });
    }

    const review = result.records[0];
    const reviewText = review.fields.review_text;

    // Check if already translated
    if (review.fields.review_text_translated) {
      return res.status(200).json({
        translated_text: review.fields.review_text_translated,
      });
    }

    // Translate using OpenRouter
    const translatedText = await translateWithOpenRouter(reviewText, 'th', 'en');

    // Update Airtable record
    await updateInAirtable('Reviews', reviewId, {
      review_text_translated: translatedText,
      translation_status: 'completed',
    });

    res.status(200).json({ translated_text: translatedText });
  } catch (error: any) {
    console.error('Translation error:', error);
    res.status(500).json({ error: error.message || 'Internal server error' });
  }
}
