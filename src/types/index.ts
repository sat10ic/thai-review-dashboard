export interface Review {
  id: string;
  product_id: string;
  source_id: string;
  source_review_id: string;
  rating: number;
  review_title?: string;
  review_text: string;
  review_text_translated?: string;
  language_code: string;
  review_timestamp: string;
  reviewer_name?: string;
  helpful_count?: number;
  verified_purchase?: boolean;
  sentiment_label?: 'positive' | 'neutral' | 'negative';
  sentiment_confidence?: number;
  translation_status?: 'pending' | 'processing' | 'completed' | 'failed';
  topics?: string[];
  platform: 'konvy' | 'shopee' | 'lazada';
}

export interface Product {
  id: string;
  name: string;
  platform: 'konvy' | 'shopee' | 'lazada';
  url: string;
  price?: number;
  image_url?: string;
  category?: string;
  total_reviews?: number;
  avg_rating?: number;
}

export interface AnalyticsData {
  total_reviews: number;
  avg_rating: number;
  sentiment_distribution: {
    positive: number;
    neutral: number;
    negative: number;
  };
  top_features: Array<{ feature: string; count: number }>;
  platform_breakdown: Record<string, number>;
}

export interface ScrapingJob {
  id: string;
  product_name: string;
  platform: 'konvy' | 'shopee' | 'lazada';
  url: string;
  status: 'queued' | 'processing' | 'completed' | 'failed';
  progress: number;
  total_reviews: number;
  scraped_reviews: number;
  started_at?: string;
  completed_at?: string;
  error_message?: string;
}

export interface SearchFilters {
  platform?: 'konvy' | 'shopee' | 'lazada';
  rating?: number[];
  sentiment?: string[];
  dateRange?: [string, string];
  language?: string;
}

export interface ExportConfig {
  format: 'json' | 'csv';
  fields: string[];
  filters?: SearchFilters;
  includeTranslations: boolean;
  includeSentiment: boolean;
}
