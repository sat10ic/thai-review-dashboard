import { Link, useLocation } from 'react-router-dom';
import { Search, FileText, BarChart3, Activity, Download } from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { id: 'search', label: 'Search', path: '/', icon: Search },
  { id: 'reviews', label: 'Reviews', path: '/reviews', icon: FileText },
  { id: 'analytics', label: 'Analytics', path: '/analytics', icon: BarChart3 },
  { id: 'scraping', label: 'Scraping', path: '/scraping', icon: Activity },
  { id: 'export', label: 'Export', path: '/export', icon: Download },
];

export function Navigation() {
  const location = useLocation();

  return (
    <nav className="sticky top-0 z-50 bg-surface border-b border-neutral-200 transition-shadow duration-base">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-[72px]">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-9 h-9 bg-primary-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">TR</span>
            </div>
            <span className="text-xl font-semibold text-neutral-900">Thai Reviews</span>
          </div>

          {/* Navigation Tabs */}
          <div className="flex items-center space-x-6">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              const Icon = item.icon;
              
              return (
                <Link
                  key={item.id}
                  to={item.path}
                  className={cn(
                    'relative flex items-center space-x-2 px-3 py-2 rounded-lg font-medium transition-all duration-base',
                    'hover:bg-neutral-100',
                    isActive 
                      ? 'text-primary-500' 
                      : 'text-neutral-700 hover:text-neutral-900'
                  )}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                  {isActive && (
                    <div className="absolute bottom-0 left-0 right-0 h-1 bg-primary-500 rounded-t" />
                  )}
                </Link>
              );
            })}
          </div>

          {/* CTA Button */}
          <button className="px-4 py-2 bg-primary-500 text-white rounded-base font-medium hover:bg-primary-600 transition-all duration-fast hover:-translate-y-0.5 hover:scale-105">
            Start Scraping
          </button>
        </div>
      </div>
    </nav>
  );
}
