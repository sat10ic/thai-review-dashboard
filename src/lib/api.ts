import axios from 'axios';
import type { 
  Review, 
  Product, 
  AnalyticsData, 
  ScrapingJob, 
  SearchFilters,
  ExportConfig 
} from '@/types';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const api = {
  // Search & Products
  searchProducts: async (query: string, platform?: string): Promise<Product[]> => {
    const response = await apiClient.get('/search', { params: { query, platform } });
    return response.data;
  },

  // Reviews
  getReviews: async (filters?: SearchFilters, page = 1, limit = 20): Promise<{ reviews: Review[]; total: number }> => {
    const response = await apiClient.post('/reviews', { filters, page, limit });
    return response.data;
  },

  getReviewById: async (id: string): Promise<Review> => {
    const response = await apiClient.get(`/reviews/${id}`);
    return response.data;
  },

  // Translation
  translateReview: async (reviewId: string): Promise<{ translated_text: string }> => {
    const response = await apiClient.post('/translate', { reviewId });
    return response.data;
  },

  // Analytics
  getAnalytics: async (filters?: SearchFilters): Promise<AnalyticsData> => {
    const response = await apiClient.post('/analytics', { filters });
    return response.data;
  },

  // Scraping
  startScraping: async (url: string, platform: string): Promise<ScrapingJob> => {
    const response = await apiClient.post('/scrape', { url, platform });
    return response.data;
  },

  getScrapingJobs: async (): Promise<ScrapingJob[]> => {
    const response = await apiClient.get('/scrape/jobs');
    return response.data;
  },

  getScrapingJobStatus: async (jobId: string): Promise<ScrapingJob> => {
    const response = await apiClient.get(`/scrape/jobs/${jobId}`);
    return response.data;
  },

  // Export
  exportData: async (config: ExportConfig): Promise<Blob> => {
    const response = await apiClient.post('/export', config, {
      responseType: 'blob',
    });
    return response.data;
  },
};

export default apiClient;
