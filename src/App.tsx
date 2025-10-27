import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Navigation } from '@/components/Navigation';
import { SearchView } from '@/views/SearchView';
import { ReviewsView } from '@/views/ReviewsView';
import { AnalyticsView } from '@/views/AnalyticsView';
import { ScrapingView } from '@/views/ScrapingView';
import { ExportView } from '@/views/ExportView';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <div className="min-h-screen bg-background font-sans antialiased">
          <Navigation />
          <Routes>
            <Route path="/" element={<SearchView />} />
            <Route path="/reviews" element={<ReviewsView />} />
            <Route path="/analytics" element={<AnalyticsView />} />
            <Route path="/scraping" element={<ScrapingView />} />
            <Route path="/export" element={<ExportView />} />
          </Routes>
        </div>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;
