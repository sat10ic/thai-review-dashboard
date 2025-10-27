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
    const { filters } = req.body;

    // Build filter formula (similar to reviews endpoint)
    let filterConditions: string[] = [];

    if (filters?.platform) {
      filterConditions.push(`{platform} = "${filters.platform}"`);
    }

    const filterFormula =
      filterConditions.length > 0
        ? `AND(${filterConditions.join(', ')})`
        : '';

    // Fetch all reviews matching filters
    const result = await fetchFromAirtable('Reviews', {
      filterByFormula: filterFormula || undefined,
    });

    const reviews = result.records.map((record: any) => record.fields);

    // Calculate analytics
    const total_reviews = reviews.length;
    const avg_rating =
      reviews.reduce((sum: number, r: any) => sum + (r.rating || 0), 0) /
      total_reviews;

    const sentimentCounts = reviews.reduce(
      (acc: any, r: any) => {
        const sentiment = r.sentiment_label || 'neutral';
        acc[sentiment] = (acc[sentiment] || 0) + 1;
        return acc;
      },
      {}
    );

    const topicCounts: Record<string, number> = {};
    reviews.forEach((r: any) => {
      if (r.topics) {
        const topics = JSON.parse(r.topics);
        topics.forEach((topic: string) => {
          topicCounts[topic] = (topicCounts[topic] || 0) + 1;
        });
      }
    });

    const top_features = Object.entries(topicCounts)
      .map(([feature, count]) => ({ feature, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 10);

    const platformCounts = reviews.reduce(
      (acc: any, r: any) => {
        const platform = r.platform;
        acc[platform] = (acc[platform] || 0) + 1;
        return acc;
      },
      {}
    );

    const analytics = {
      total_reviews,
      avg_rating: parseFloat(avg_rating.toFixed(2)),
      sentiment_distribution: {
        positive: sentimentCounts.positive || 0,
        neutral: sentimentCounts.neutral || 0,
        negative: sentimentCounts.negative || 0,
      },
      top_features,
      platform_breakdown: platformCounts,
    };

    res.status(200).json(analytics);
  } catch (error: any) {
    console.error('Analytics error:', error);
    res.status(500).json({ error: error.message || 'Internal server error' });
  }
}
