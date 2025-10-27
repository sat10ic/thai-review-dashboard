import { useState } from 'react';
import { Search, TrendingUp, Clock, Star } from 'lucide-react';

export function SearchView() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPlatform, setSelectedPlatform] = useState<'konvy' | 'shopee' | 'lazada'>('konvy');

  const platforms = [
    { id: 'konvy' as const, name: 'Konvy', color: '#0066FF' },
    { id: 'shopee' as const, name: 'Shopee', color: '#EE4D2D' },
    { id: 'lazada' as const, name: 'Lazada', color: '#0F156D' },
  ];

  const quickStats = [
    { label: 'Total Reviews', value: '12,450', icon: Star, trend: '+12%' },
    { label: 'Platforms', value: '3', icon: TrendingUp, trend: '+1' },
    { label: 'Avg Sentiment', value: '4.2', icon: Star, trend: '+0.3' },
    { label: 'Last Updated', value: '2 hours ago', icon: Clock, trend: '' },
  ];

  const recentSearches = [
    { query: 'iPhone 15 Pro', platform: 'konvy', results: 234, time: '2 hours ago' },
    { query: 'Samsung Galaxy S24', platform: 'shopee', results: 189, time: '1 day ago' },
    { query: 'AirPods Pro', platform: 'konvy', results: 156, time: '2 days ago' },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Search Section */}
      <div className="bg-surface border-b border-neutral-200">
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h1 className="text-title font-bold text-neutral-900">
              Thai E-commerce Review Analytics
            </h1>
            <p className="text-large text-neutral-700">
              Search, analyze, and extract insights from product reviews across Thai e-commerce platforms
            </p>

            {/* Search Bar */}
            <div className="relative">
              <div className="relative flex items-center">
                <Search className="absolute left-4 w-6 h-6 text-neutral-500" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search for products (e.g., iPhone 15, Samsung TV, Nike shoes)"
                  className="w-full h-[64px] pl-14 pr-4 rounded-card border-2 border-neutral-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition-all duration-base text-large"
                />
              </div>
            </div>

            {/* Platform Selector */}
            <div className="flex justify-center items-center space-x-4">
              <span className="text-small text-neutral-700 font-medium">Platform:</span>
              {platforms.map((platform) => (
                <button
                  key={platform.id}
                  onClick={() => setSelectedPlatform(platform.id)}
                  className={`px-6 py-3 rounded-base font-medium transition-all duration-base ${
                    selectedPlatform === platform.id
                      ? 'text-white shadow-card'
                      : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
                  }`}
                  style={{
                    backgroundColor: selectedPlatform === platform.id ? platform.color : undefined,
                  }}
                >
                  {platform.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickStats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className="bg-surface p-6 rounded-card shadow-card hover:shadow-card-hover transition-all duration-base hover:-translate-y-1"
              >
                <div className="flex items-center justify-between mb-2">
                  <Icon className="w-5 h-5 text-neutral-500" />
                  {stat.trend && (
                    <span className="text-small text-success-500 font-medium">{stat.trend}</span>
                  )}
                </div>
                <div className="text-title font-bold text-neutral-900">{stat.value}</div>
                <div className="text-small text-neutral-700">{stat.label}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Recent Searches */}
      <div className="container mx-auto px-4 pb-12">
        <h2 className="text-subtitle font-semibold text-neutral-900 mb-6">Recent Searches</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {recentSearches.map((search, index) => (
            <div
              key={index}
              className="bg-surface p-6 rounded-card shadow-card hover:shadow-card-hover transition-all duration-base cursor-pointer"
            >
              <div className="flex items-start justify-between mb-3">
                <h3 className="font-semibold text-neutral-900">{search.query}</h3>
                <span
                  className="px-3 py-1 rounded-full text-caption font-medium text-white"
                  style={{ backgroundColor: platforms.find(p => p.id === search.platform)?.color }}
                >
                  {search.platform}
                </span>
              </div>
              <div className="flex items-center justify-between text-small text-neutral-700">
                <span>{search.results} reviews</span>
                <span>{search.time}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
