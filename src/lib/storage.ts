// Browser-based local storage utilities for testing
import type { Review, Product, ScrapingJob } from '@/types';

const STORAGE_KEYS = {
  REVIEWS: 'thai_dashboard_reviews',
  PRODUCTS: 'thai_dashboard_products', 
  SCRAPING_JOBS: 'thai_dashboard_jobs',
  USER_PREFS: 'thai_dashboard_prefs',
};

export const browserStorage = {
  // Reviews
  saveReviews: (reviews: Review[]) => {
    localStorage.setItem(STORAGE_KEYS.REVIEWS, JSON.stringify(reviews));
  },
  
  getReviews: (): Review[] => {
    const stored = localStorage.getItem(STORAGE_KEYS.REVIEWS);
    return stored ? JSON.parse(stored) : [];
  },
  
  // Products
  saveProducts: (products: Product[]) => {
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
  },
  
  getProducts: (): Product[] => {
    const stored = localStorage.getItem(STORAGE_KEYS.PRODUCTS);
    return stored ? JSON.parse(stored) : [];
  },
  
  // Scraping Jobs
  saveScrapingJobs: (jobs: ScrapingJob[]) => {
    localStorage.setItem(STORAGE_KEYS.SCRAPING_JOBS, JSON.stringify(jobs));
  },
  
  getScrapingJobs: (): ScrapingJob[] => {
    const stored = localStorage.getItem(STORAGE_KEYS.SCRAPING_JOBS);
    return stored ? JSON.parse(stored) : [];
  },
  
  // User Preferences
  saveUserPrefs: (prefs: any) => {
    localStorage.setItem(STORAGE_KEYS.USER_PREFS, JSON.stringify(prefs));
  },
  
  getUserPrefs: () => {
    const stored = localStorage.getItem(STORAGE_KEYS.USER_PREFS);
    return stored ? JSON.parse(stored) : {};
  },
  
  // Clear all data
  clearAll: () => {
    Object.values(STORAGE_KEYS).forEach(key => {
      localStorage.removeItem(key);
    });
  }
};

// Mock API responses for development
export const mockAPI = {
  searchProducts: async (query: string, platform?: string) => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const mockProducts: Product[] = [
      {
        id: 'prod-1',
        name: 'iPhone 15 Pro Max',
        platform: 'konvy',
        price: 45900,
        avg_rating: 4.5,
        total_reviews: 1247,
        image_url: '/placeholder-product.jpg',
        url: 'https://konvy.com/iphone-15-pro-max',
      },
      {
        id: 'prod-2', 
        name: 'Samsung Galaxy S24 Ultra',
        platform: 'shopee',
        price: 42900,
        avg_rating: 4.3,
        total_reviews: 892,
        image_url: '/placeholder-product.jpg',
        url: 'https://shopee.co.th/samsung-s24-ultra',
      }
    ];
    
    return mockProducts.filter(p => 
      p.name.toLowerCase().includes(query.toLowerCase()) &&
      (!platform || p.platform === platform)
    );
  },
  
  translateReview: async (text: string) => {
    // Mock translation - in real app this would call OpenRouter
    const translations: Record<string, string> = {
      'สินค้าดีมาก': 'Great product quality',
      'โอเคดี': 'Product is okay',
      'ผิดหวัง': 'Disappointed',
      'สินค้าคุณภาพดี': 'Good product quality',
      'จัดส่งเร็ว': 'Fast delivery',
    };
    
    return {
      translated_text: translations[text] || `Translated: ${text}`
    };
  }
};