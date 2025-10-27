import { useState } from 'react';
import { Star, Languages, ThumbsUp, Filter, ChevronDown } from 'lucide-react';
import { cn, formatRelativeTime, getSentimentColor } from '@/lib/utils';
import type { Review } from '@/types';

// Mock data for demonstration
const mockReviews: Review[] = [
  {
    id: '1',
    product_id: 'prod-1',
    source_id: 'konvy',
    source_review_id: 'rev-001',
    rating: 5,
    review_title: 'สินค้าดีมาก',
    review_text: 'สินค้าคุณภาพดี จัดส่งเร็ว บรรจุภัณฑ์ดี จะกลับมาซื้อใหม่แน่นอน ราคาคุ้มค่ามาก แนะนำเลยค่ะ',
    review_text_translated: 'Great product quality. Fast delivery. Good packaging. Will definitely buy again. Very good value for money. Highly recommended.',
    language_code: 'th',
    review_timestamp: '2025-10-27T10:30:00Z',
    reviewer_name: 'สมชาย',
    helpful_count: 12,
    verified_purchase: true,
    sentiment_label: 'positive',
    sentiment_confidence: 0.92,
    translation_status: 'completed',
    topics: ['quality', 'delivery', 'packaging'],
    platform: 'konvy',
  },
  {
    id: '2',
    product_id: 'prod-1',
    source_id: 'konvy',
    source_review_id: 'rev-002',
    rating: 4,
    review_title: 'โอเคดี',
    review_text: 'สินค้าโอเค ใช้งานได้ดี แต่การจัดส่งช้าไปหน่อย ตัวสินค้าไม่มีปัญหาอะไร',
    review_text_translated: 'Product is okay. Works well. But delivery was a bit slow. The product itself has no issues.',
    language_code: 'th',
    review_timestamp: '2025-10-26T14:20:00Z',
    reviewer_name: 'วิไล',
    helpful_count: 8,
    verified_purchase: true,
    sentiment_label: 'neutral',
    sentiment_confidence: 0.78,
    translation_status: 'completed',
    topics: ['delivery'],
    platform: 'konvy',
  },
  {
    id: '3',
    product_id: 'prod-1',
    source_id: 'shopee',
    source_review_id: 'rev-003',
    rating: 2,
    review_title: 'ผิดหวัง',
    review_text: 'สินค้าไม่ตรงตามคำบรรยาย คุณภาพไม่ดีเท่าที่คาดหวัง ราคาแพงเกินไป ไม่แนะนำให้ซื้อ',
    review_text_translated: 'Product does not match description. Quality is not as expected. Too expensive. Do not recommend buying.',
    language_code: 'th',
    review_timestamp: '2025-10-25T09:15:00Z',
    reviewer_name: 'ประเสริฐ',
    helpful_count: 15,
    verified_purchase: true,
    sentiment_label: 'negative',
    sentiment_confidence: 0.88,
    translation_status: 'completed',
    topics: ['quality', 'price'],
    platform: 'shopee',
  },
];

export function ReviewsView() {
  const [reviews, setReviews] = useState<Review[]>(mockReviews);
  const [expandedReviews, setExpandedReviews] = useState<Set<string>>(new Set());
  const [selectedRating, setSelectedRating] = useState<number | null>(null);
  const [selectedSentiment, setSelectedSentiment] = useState<string | null>(null);
  const [selectedPlatform, setSelectedPlatform] = useState<string | null>(null);

  const toggleReview = (id: string) => {
    const newExpanded = new Set(expandedReviews);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedReviews(newExpanded);
  };

  const renderStars = (rating: number) => {
    return (
      <div className="flex items-center space-x-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={cn(
              'w-5 h-5',
              star <= rating ? 'fill-warning-500 text-warning-500' : 'text-neutral-300'
            )}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Filter Bar */}
      <div className="sticky top-[72px] z-40 bg-surface border-b border-neutral-200">
        <div className="container mx-auto px-4">
          <div className="h-[64px] flex items-center space-x-3 overflow-x-auto">
            <Filter className="w-5 h-5 text-neutral-500 flex-shrink-0" />
            
            {/* Platform Filter */}
            <div className="flex items-center space-x-2">
              {['All', 'Konvy', 'Shopee', 'Lazada'].map((platform) => (
                <button
                  key={platform}
                  onClick={() => setSelectedPlatform(platform === 'All' ? null : platform.toLowerCase())}
                  className={cn(
                    'px-4 py-2 rounded-base font-medium transition-all duration-fast whitespace-nowrap',
                    selectedPlatform === (platform === 'All' ? null : platform.toLowerCase())
                      ? 'bg-primary-500 text-white'
                      : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
                  )}
                >
                  {platform}
                </button>
              ))}
            </div>

            {/* Rating Filter */}
            <div className="flex items-center space-x-2 pl-3 border-l border-neutral-200">
              {[5, 4, 3, 2, 1].map((rating) => (
                <button
                  key={rating}
                  onClick={() => setSelectedRating(selectedRating === rating ? null : rating)}
                  className={cn(
                    'px-3 py-2 rounded-base font-medium transition-all duration-fast whitespace-nowrap flex items-center space-x-1',
                    selectedRating === rating
                      ? 'bg-primary-500 text-white'
                      : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
                  )}
                >
                  <Star className="w-4 h-4" />
                  <span>{rating}</span>
                </button>
              ))}
            </div>

            {/* Sentiment Filter */}
            <div className="flex items-center space-x-2 pl-3 border-l border-neutral-200">
              {['Positive', 'Neutral', 'Negative'].map((sentiment) => (
                <button
                  key={sentiment}
                  onClick={() => setSelectedSentiment(selectedSentiment === sentiment.toLowerCase() ? null : sentiment.toLowerCase())}
                  className={cn(
                    'px-4 py-2 rounded-base font-medium transition-all duration-fast whitespace-nowrap',
                    selectedSentiment === sentiment.toLowerCase()
                      ? 'bg-primary-500 text-white'
                      : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
                  )}
                >
                  {sentiment}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Reviews List */}
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto space-y-4">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-subtitle font-semibold text-neutral-900">
              {reviews.length} Reviews
            </h2>
            <select className="px-4 py-2 rounded-base border border-neutral-200 text-small">
              <option>Most Recent</option>
              <option>Highest Rating</option>
              <option>Lowest Rating</option>
              <option>Most Helpful</option>
            </select>
          </div>

          {reviews.map((review) => {
            const isExpanded = expandedReviews.has(review.id);
            
            return (
              <div
                key={review.id}
                className="bg-surface p-6 rounded-card shadow-card hover:shadow-card-hover transition-all duration-base"
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      {renderStars(review.rating)}
                      <span
                        className="px-3 py-1 rounded-full text-caption font-medium text-white"
                        style={{ backgroundColor: getSentimentColor(review.sentiment_label || 'neutral') }}
                      >
                        {review.sentiment_label}
                      </span>
                      <span className="px-3 py-1 rounded-full text-caption font-medium bg-neutral-100 text-neutral-700">
                        {review.platform}
                      </span>
                    </div>
                    {review.review_title && (
                      <h3 className="font-semibold text-neutral-900 mb-1">{review.review_title}</h3>
                    )}
                    <div className="flex items-center space-x-2 text-small text-neutral-700">
                      <span>{review.reviewer_name}</span>
                      <span>•</span>
                      <span>{formatRelativeTime(review.review_timestamp)}</span>
                      {review.verified_purchase && (
                        <>
                          <span>•</span>
                          <span className="text-success-500">Verified Purchase</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                {/* Thai Text */}
                <div className="mb-3">
                  <p className="text-large text-neutral-900 font-thai leading-relaxed">
                    {review.review_text}
                  </p>
                </div>

                {/* Translation Toggle */}
                <button
                  onClick={() => toggleReview(review.id)}
                  className="flex items-center space-x-2 text-primary-500 hover:text-primary-600 transition-colors duration-fast mb-3"
                >
                  <Languages className="w-5 h-5" />
                  <span className="font-medium text-small">
                    {isExpanded ? 'Hide translation' : 'View translation'}
                  </span>
                  <ChevronDown
                    className={cn(
                      'w-4 h-4 transition-transform duration-base',
                      isExpanded && 'rotate-180'
                    )}
                  />
                </button>

                {/* English Translation */}
                {isExpanded && review.review_text_translated && (
                  <div className="p-4 bg-neutral-50 rounded-base mb-3">
                    <p className="text-body text-neutral-700 leading-relaxed">
                      {review.review_text_translated}
                    </p>
                    <div className="mt-2 text-caption text-neutral-500">
                      Translated from Thai • Confidence: {((review.sentiment_confidence || 0) * 100).toFixed(0)}%
                    </div>
                  </div>
                )}

                {/* Topics */}
                {review.topics && review.topics.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-3">
                    {review.topics.map((topic) => (
                      <span
                        key={topic}
                        className="px-3 py-1 bg-primary-50 text-primary-500 rounded-full text-caption font-medium"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                )}

                {/* Footer */}
                <div className="flex items-center justify-between pt-3 border-t border-neutral-200">
                  <button className="flex items-center space-x-2 text-neutral-700 hover:text-neutral-900 transition-colors duration-fast">
                    <ThumbsUp className="w-4 h-4" />
                    <span className="text-small">Helpful ({review.helpful_count})</span>
                  </button>
                  <button className="text-small text-primary-500 hover:text-primary-600 transition-colors duration-fast font-medium">
                    View Details
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
