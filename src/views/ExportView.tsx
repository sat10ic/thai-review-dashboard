import { useState } from 'react';
import { Download, FileJson, FileText, Settings, CheckSquare } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ExportTemplate {
  id: string;
  name: string;
  description: string;
  format: 'json' | 'csv';
  icon: any;
}

const exportTemplates: ExportTemplate[] = [
  {
    id: 'full',
    name: 'Full Export',
    description: 'Complete dataset with all fields and translations',
    format: 'json',
    icon: FileJson,
  },
  {
    id: 'sentiment',
    name: 'Sentiment Only',
    description: 'Reviews with sentiment analysis and confidence scores',
    format: 'csv',
    icon: FileText,
  },
  {
    id: 'llm',
    name: 'LLM-Ready',
    description: 'Optimized format for LLM processing with structured fields',
    format: 'json',
    icon: FileJson,
  },
  {
    id: 'rd',
    name: 'R&D Report',
    description: 'Feature extraction, topics, and insights for product development',
    format: 'csv',
    icon: FileText,
  },
];

const availableFields = [
  { id: 'id', label: 'Review ID', category: 'Basic' },
  { id: 'product_name', label: 'Product Name', category: 'Basic' },
  { id: 'rating', label: 'Rating', category: 'Basic' },
  { id: 'review_text', label: 'Original Text (Thai)', category: 'Content' },
  { id: 'review_text_translated', label: 'Translated Text (English)', category: 'Content' },
  { id: 'sentiment_label', label: 'Sentiment Label', category: 'Analysis' },
  { id: 'sentiment_confidence', label: 'Sentiment Confidence', category: 'Analysis' },
  { id: 'topics', label: 'Extracted Topics', category: 'Analysis' },
  { id: 'reviewer_name', label: 'Reviewer Name', category: 'Metadata' },
  { id: 'review_timestamp', label: 'Review Date', category: 'Metadata' },
  { id: 'platform', label: 'Platform', category: 'Metadata' },
  { id: 'helpful_count', label: 'Helpful Count', category: 'Metadata' },
];

export function ExportView() {
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);
  const [exportFormat, setExportFormat] = useState<'json' | 'csv'>('json');
  const [selectedFields, setSelectedFields] = useState<string[]>([
    'id',
    'product_name',
    'rating',
    'review_text',
    'review_text_translated',
    'sentiment_label',
  ]);
  const [includeTranslations, setIncludeTranslations] = useState(true);
  const [includeSentiment, setIncludeSentiment] = useState(true);

  const toggleField = (fieldId: string) => {
    if (selectedFields.includes(fieldId)) {
      setSelectedFields(selectedFields.filter((id) => id !== fieldId));
    } else {
      setSelectedFields([...selectedFields, fieldId]);
    }
  };

  const handleExport = () => {
    console.log('Exporting with config:', {
      format: exportFormat,
      fields: selectedFields,
      includeTranslations,
      includeSentiment,
    });
    // API call would go here
  };

  const exportHistory = [
    { filename: 'reviews_export_2025-10-27.json', size: '2.4 MB', timestamp: '2 hours ago' },
    { filename: 'sentiment_analysis_2025-10-26.csv', size: '1.1 MB', timestamp: '1 day ago' },
    { filename: 'full_dataset_2025-10-25.json', size: '5.8 MB', timestamp: '2 days ago' },
  ];

  const fieldsByCategory = availableFields.reduce((acc, field) => {
    if (!acc[field.category]) acc[field.category] = [];
    acc[field.category].push(field);
    return acc;
  }, {} as Record<string, typeof availableFields>);

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-subtitle font-semibold text-neutral-900 mb-8">Export Data</h1>

        <div className="grid grid-cols-1 lg:grid-cols-7 gap-8">
          {/* Configuration Panel */}
          <div className="lg:col-span-4 space-y-6">
            {/* Templates */}
            <div className="bg-surface p-6 rounded-card shadow-card">
              <h2 className="text-large font-semibold text-neutral-900 mb-4">Export Templates</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {exportTemplates.map((template) => {
                  const Icon = template.icon;
                  return (
                    <div
                      key={template.id}
                      onClick={() => {
                        setSelectedTemplate(template.id);
                        setExportFormat(template.format);
                      }}
                      className={cn(
                        'p-4 rounded-card border-2 cursor-pointer transition-all duration-base',
                        selectedTemplate === template.id
                          ? 'border-primary-500 bg-primary-50'
                          : 'border-neutral-200 hover:border-neutral-300 hover:shadow-card'
                      )}
                    >
                      <div className="flex items-start space-x-3">
                        <Icon className="w-6 h-6 text-primary-500 flex-shrink-0 mt-1" />
                        <div>
                          <h3 className="font-semibold text-neutral-900 mb-1">{template.name}</h3>
                          <p className="text-small text-neutral-700">{template.description}</p>
                          <span className="inline-block mt-2 px-2 py-1 bg-neutral-100 text-neutral-700 rounded text-caption font-medium">
                            {template.format.toUpperCase()}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Format Selection */}
            <div className="bg-surface p-6 rounded-card shadow-card">
              <h2 className="text-large font-semibold text-neutral-900 mb-4">Export Format</h2>
              <div className="flex space-x-4">
                <button
                  onClick={() => setExportFormat('json')}
                  className={cn(
                    'flex-1 py-3 px-4 rounded-base font-medium transition-all duration-base',
                    exportFormat === 'json'
                      ? 'bg-primary-500 text-white'
                      : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
                  )}
                >
                  <FileJson className="w-5 h-5 inline mr-2" />
                  JSON
                </button>
                <button
                  onClick={() => setExportFormat('csv')}
                  className={cn(
                    'flex-1 py-3 px-4 rounded-base font-medium transition-all duration-base',
                    exportFormat === 'csv'
                      ? 'bg-primary-500 text-white'
                      : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
                  )}
                >
                  <FileText className="w-5 h-5 inline mr-2" />
                  CSV
                </button>
              </div>
            </div>

            {/* Field Selection */}
            <div className="bg-surface p-6 rounded-card shadow-card">
              <h2 className="text-large font-semibold text-neutral-900 mb-4">Select Fields</h2>
              <div className="space-y-4">
                {Object.entries(fieldsByCategory).map(([category, fields]) => (
                  <div key={category}>
                    <h3 className="text-small font-semibold text-neutral-700 mb-2">{category}</h3>
                    <div className="space-y-2">
                      {fields.map((field) => (
                        <label
                          key={field.id}
                          className="flex items-center space-x-3 p-2 rounded-base hover:bg-neutral-50 cursor-pointer"
                        >
                          <input
                            type="checkbox"
                            checked={selectedFields.includes(field.id)}
                            onChange={() => toggleField(field.id)}
                            className="w-4 h-4 text-primary-500 border-neutral-300 rounded focus:ring-primary-500"
                          />
                          <span className="text-small text-neutral-900">{field.label}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Options */}
            <div className="bg-surface p-6 rounded-card shadow-card">
              <h2 className="text-large font-semibold text-neutral-900 mb-4">Export Options</h2>
              <div className="space-y-3">
                <label className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={includeTranslations}
                    onChange={(e) => setIncludeTranslations(e.target.checked)}
                    className="w-4 h-4 text-primary-500 border-neutral-300 rounded focus:ring-primary-500"
                  />
                  <span className="text-small text-neutral-900">Include Thai to English translations</span>
                </label>
                <label className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={includeSentiment}
                    onChange={(e) => setIncludeSentiment(e.target.checked)}
                    className="w-4 h-4 text-primary-500 border-neutral-300 rounded focus:ring-primary-500"
                  />
                  <span className="text-small text-neutral-900">Include sentiment analysis</span>
                </label>
              </div>
            </div>

            {/* Export Button */}
            <button
              onClick={handleExport}
              className="w-full py-3 bg-primary-500 text-white rounded-base font-medium hover:bg-primary-600 transition-all duration-fast hover:-translate-y-0.5"
            >
              <Download className="w-5 h-5 inline mr-2" />
              Export Data
            </button>
          </div>

          {/* Preview & History Panel */}
          <div className="lg:col-span-3 space-y-6">
            {/* Preview */}
            <div className="bg-surface p-6 rounded-card shadow-card">
              <h2 className="text-large font-semibold text-neutral-900 mb-4">Export Preview</h2>
              <div className="space-y-3 text-small">
                <div className="flex justify-between">
                  <span className="text-neutral-700">Format:</span>
                  <span className="font-semibold text-neutral-900">{exportFormat.toUpperCase()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-700">Fields:</span>
                  <span className="font-semibold text-neutral-900">{selectedFields.length} selected</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-700">Translations:</span>
                  <span className="font-semibold text-neutral-900">{includeTranslations ? 'Yes' : 'No'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-700">Sentiment:</span>
                  <span className="font-semibold text-neutral-900">{includeSentiment ? 'Yes' : 'No'}</span>
                </div>
                <div className="flex justify-between pt-3 border-t border-neutral-200">
                  <span className="text-neutral-700">Est. Size:</span>
                  <span className="font-semibold text-neutral-900">~3.2 MB</span>
                </div>
              </div>
            </div>

            {/* Download History */}
            <div className="bg-surface p-6 rounded-card shadow-card">
              <h2 className="text-large font-semibold text-neutral-900 mb-4">Download History</h2>
              <div className="space-y-3">
                {exportHistory.map((item, index) => (
                  <div
                    key={index}
                    className="p-3 rounded-base border border-neutral-200 hover:border-neutral-300 hover:shadow-card transition-all duration-base cursor-pointer"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="text-small font-semibold text-neutral-900 mb-1">
                          {item.filename}
                        </h3>
                        <div className="flex items-center space-x-2 text-caption text-neutral-700">
                          <span>{item.size}</span>
                          <span>•</span>
                          <span>{item.timestamp}</span>
                        </div>
                      </div>
                      <Download className="w-4 h-4 text-primary-500 flex-shrink-0" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
