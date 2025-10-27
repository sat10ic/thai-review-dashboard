import { useState } from 'react';
import { Play, Pause, CheckCircle, XCircle, Clock, AlertCircle } from 'lucide-react';
import { cn, formatRelativeTime } from '@/lib/utils';

interface ScrapingJob {
  id: string;
  product_name: string;
  platform: string;
  url: string;
  status: 'queued' | 'processing' | 'completed' | 'failed';
  progress: number;
  total_reviews: number;
  scraped_reviews: number;
  started_at?: string;
  completed_at?: string;
  error_message?: string;
}

const mockJobs: ScrapingJob[] = [
  {
    id: '1',
    product_name: 'iPhone 15 Pro Max',
    platform: 'konvy',
    url: 'https://konvy.com/product/...',
    status: 'processing',
    progress: 65,
    total_reviews: 234,
    scraped_reviews: 152,
    started_at: '2025-10-27T14:30:00Z',
  },
  {
    id: '2',
    product_name: 'Samsung Galaxy S24',
    platform: 'shopee',
    url: 'https://shopee.co.th/product/...',
    status: 'queued',
    progress: 0,
    total_reviews: 189,
    scraped_reviews: 0,
  },
  {
    id: '3',
    product_name: 'AirPods Pro',
    platform: 'konvy',
    url: 'https://konvy.com/product/...',
    status: 'completed',
    progress: 100,
    total_reviews: 156,
    scraped_reviews: 156,
    started_at: '2025-10-27T12:00:00Z',
    completed_at: '2025-10-27T12:15:00Z',
  },
];

export function ScrapingView() {
  const [jobs, setJobs] = useState<ScrapingJob[]>(mockJobs);
  const [newUrl, setNewUrl] = useState('');
  const [newPlatform, setNewPlatform] = useState('konvy');

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'processing':
        return <Clock className="w-5 h-5 text-primary-500 animate-spin" />;
      case 'completed':
        return <CheckCircle className="w-5 h-5 text-success-500" />;
      case 'failed':
        return <XCircle className="w-5 h-5 text-error-500" />;
      case 'queued':
        return <AlertCircle className="w-5 h-5 text-warning-500" />;
      default:
        return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'processing':
        return 'bg-primary-50 text-primary-500';
      case 'completed':
        return 'bg-success-50 text-success-500';
      case 'failed':
        return 'bg-error-50 text-error-500';
      case 'queued':
        return 'bg-warning-50 text-warning-500';
      default:
        return 'bg-neutral-50 text-neutral-500';
    }
  };

  const platformHealth = [
    { platform: 'Konvy', status: 'online', requests: '1.2K', limit: '5K/day', color: '#10B981' },
    { platform: 'Shopee', status: 'degraded', requests: '850', limit: '2K/day', color: '#F59E0B' },
    { platform: 'Lazada', status: 'online', requests: '340', limit: '1K/day', color: '#10B981' },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Start New Scraping Job */}
        <div className="bg-surface p-6 rounded-card shadow-card mb-8">
          <h2 className="text-subtitle font-semibold text-neutral-900 mb-4">Start New Scraping Job</h2>
          <div className="flex items-end space-x-4">
            <div className="flex-1">
              <label className="block text-small font-medium text-neutral-700 mb-2">
                Product URL
              </label>
              <input
                type="url"
                value={newUrl}
                onChange={(e) => setNewUrl(e.target.value)}
                placeholder="https://konvy.com/product/..."
                className="w-full px-4 py-2 rounded-base border border-neutral-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none"
              />
            </div>
            <div className="w-48">
              <label className="block text-small font-medium text-neutral-700 mb-2">
                Platform
              </label>
              <select
                value={newPlatform}
                onChange={(e) => setNewPlatform(e.target.value)}
                className="w-full px-4 py-2 rounded-base border border-neutral-200 focus:border-primary-500 outline-none"
              >
                <option value="konvy">Konvy</option>
                <option value="shopee">Shopee</option>
                <option value="lazada">Lazada</option>
              </select>
            </div>
            <button className="px-6 py-2 bg-primary-500 text-white rounded-base font-medium hover:bg-primary-600 transition-all duration-fast hover:-translate-y-0.5">
              <Play className="w-5 h-5 inline mr-2" />
              Start Scraping
            </button>
          </div>
        </div>

        {/* Platform Health */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {platformHealth.map((platform) => (
            <div
              key={platform.platform}
              className="bg-surface p-6 rounded-card shadow-card"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-neutral-900">{platform.platform}</h3>
                <span
                  className={cn(
                    'px-3 py-1 rounded-full text-caption font-medium',
                    platform.status === 'online' ? 'bg-success-50 text-success-500' : 'bg-warning-50 text-warning-500'
                  )}
                >
                  {platform.status}
                </span>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-small">
                  <span className="text-neutral-700">Requests Today</span>
                  <span className="font-semibold text-neutral-900">{platform.requests}</span>
                </div>
                <div className="flex justify-between text-small">
                  <span className="text-neutral-700">Rate Limit</span>
                  <span className="font-semibold text-neutral-900">{platform.limit}</span>
                </div>
                <div className="w-full bg-neutral-200 rounded-full h-2 mt-2">
                  <div
                    className="h-2 rounded-full transition-all duration-base"
                    style={{
                      width: `${(parseInt(platform.requests.replace('K', '00')) / parseInt(platform.limit.split('/')[0].replace('K', '00'))) * 100}%`,
                      backgroundColor: platform.color,
                    }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Active Jobs */}
        <div className="space-y-4">
          <h2 className="text-subtitle font-semibold text-neutral-900">Active & Recent Jobs</h2>
          
          {jobs.map((job) => (
            <div
              key={job.id}
              className="bg-surface p-6 rounded-card shadow-card hover:shadow-card-hover transition-all duration-base"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    {getStatusIcon(job.status)}
                    <h3 className="font-semibold text-neutral-900">{job.product_name}</h3>
                    <span className={cn('px-3 py-1 rounded-full text-caption font-medium', getStatusColor(job.status))}>
                      {job.status}
                    </span>
                    <span className="px-3 py-1 rounded-full text-caption font-medium bg-neutral-100 text-neutral-700">
                      {job.platform}
                    </span>
                  </div>
                  <p className="text-small text-neutral-700 truncate">{job.url}</p>
                </div>
                <div className="text-right">
                  <div className="text-large font-semibold text-neutral-900">
                    {job.scraped_reviews} / {job.total_reviews}
                  </div>
                  <div className="text-small text-neutral-700">reviews</div>
                </div>
              </div>

              {/* Progress Bar */}
              {job.status === 'processing' && (
                <div className="mb-4">
                  <div className="flex justify-between text-small text-neutral-700 mb-2">
                    <span>Progress</span>
                    <span>{job.progress}%</span>
                  </div>
                  <div className="w-full bg-neutral-200 rounded-full h-2">
                    <div
                      className="bg-primary-500 h-2 rounded-full transition-all duration-base"
                      style={{ width: `${job.progress}%` }}
                    />
                  </div>
                </div>
              )}

              {/* Timestamps */}
              <div className="flex items-center justify-between text-small text-neutral-700">
                <div className="flex items-center space-x-4">
                  {job.started_at && (
                    <span>Started: {formatRelativeTime(job.started_at)}</span>
                  )}
                  {job.completed_at && (
                    <span>Completed: {formatRelativeTime(job.completed_at)}</span>
                  )}
                </div>
                <div className="flex items-center space-x-2">
                  {job.status === 'processing' && (
                    <button className="px-3 py-1 text-error-500 hover:bg-error-50 rounded-base transition-colors duration-fast">
                      <Pause className="w-4 h-4 inline mr-1" />
                      Pause
                    </button>
                  )}
                  {job.status === 'completed' && (
                    <button className="px-3 py-1 text-primary-500 hover:bg-primary-50 rounded-base transition-colors duration-fast">
                      View Results
                    </button>
                  )}
                </div>
              </div>

              {/* Error Message */}
              {job.error_message && (
                <div className="mt-4 p-3 bg-error-50 text-error-500 rounded-base text-small">
                  {job.error_message}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
