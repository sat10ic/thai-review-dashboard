// @ts-nocheck
import EChartsReact from 'echarts-for-react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

export function AnalyticsView() {
  // Sentiment Timeline Chart
  const sentimentTimelineOption = {
    title: {
      text: '',
    },
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'cross',
      },
    },
    legend: {
      data: ['Positive', 'Neutral', 'Negative'],
      bottom: 0,
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '10%',
      containLabel: true,
    },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      data: ['Oct 20', 'Oct 21', 'Oct 22', 'Oct 23', 'Oct 24', 'Oct 25', 'Oct 26', 'Oct 27'],
    },
    yAxis: {
      type: 'value',
    },
    series: [
      {
        name: 'Positive',
        type: 'line',
        data: [120, 132, 101, 134, 190, 230, 210, 250],
        smooth: true,
        itemStyle: { color: '#10B981' },
        areaStyle: {
          color: {
            type: 'linear',
            x: 0,
            y: 0,
            x2: 0,
            y2: 1,
            colorStops: [
              { offset: 0, color: 'rgba(16, 185, 129, 0.3)' },
              { offset: 1, color: 'rgba(16, 185, 129, 0.05)' },
            ],
          },
        },
      },
      {
        name: 'Neutral',
        type: 'line',
        data: [50, 60, 55, 70, 65, 75, 80, 85],
        smooth: true,
        itemStyle: { color: '#F59E0B' },
      },
      {
        name: 'Negative',
        type: 'line',
        data: [20, 25, 30, 22, 28, 35, 30, 25],
        smooth: true,
        itemStyle: { color: '#EF4444' },
      },
    ],
  };

  // Feature Extraction Chart
  const featureExtractionOption = {
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow',
      },
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      containLabel: true,
    },
    xAxis: {
      type: 'value',
      boundaryGap: [0, 0.01],
    },
    yAxis: {
      type: 'category',
      data: ['Shipping', 'Packaging', 'Price', 'Customer Service', 'Durability', 'Design', 'Performance', 'Quality'],
    },
    series: [
      {
        name: 'Mentions',
        type: 'bar',
        data: [58, 72, 95, 112, 145, 178, 205, 234],
        itemStyle: {
          color: '#0066FF',
          borderRadius: [0, 4, 4, 0],
        },
        barWidth: '32px',
      },
    ],
  };

  // Topic Clusters Chart
  const topicClustersOption = {
    tooltip: {
      trigger: 'item',
    },
    series: [
      {
        type: 'scatter',
        symbolSize: (val: number[]) => val[2] * 2,
        data: [
          [120, 150, 60, 'Quality'],
          [80, 200, 45, 'Price'],
          [180, 100, 55, 'Delivery'],
          [150, 220, 38, 'Service'],
          [90, 180, 42, 'Packaging'],
          [200, 150, 50, 'Design'],
          [110, 130, 35, 'Durability'],
        ],
        itemStyle: {
          color: (params: any) => {
            const colors = ['#10B981', '#0066FF', '#F59E0B', '#EF4444', '#3B82F6', '#8B5CF6', '#EC4899'];
            return colors[params.dataIndex % colors.length];
          },
        },
      },
    ],
    xAxis: {
      name: 'Frequency',
      splitLine: {
        lineStyle: {
          type: 'dashed',
        },
      },
    },
    yAxis: {
      name: 'Sentiment Score',
      splitLine: {
        lineStyle: {
          type: 'dashed',
        },
      },
    },
  };

  // Platform Comparison Chart
  const platformComparisonOption = {
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow',
      },
    },
    legend: {
      data: ['5 Star', '4 Star', '3 Star', '2 Star', '1 Star'],
      bottom: 0,
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '10%',
      containLabel: true,
    },
    xAxis: {
      type: 'category',
      data: ['Konvy', 'Shopee', 'Lazada'],
    },
    yAxis: {
      type: 'value',
    },
    series: [
      {
        name: '5 Star',
        type: 'bar',
        stack: 'total',
        data: [320, 302, 301],
        itemStyle: { color: '#10B981' },
      },
      {
        name: '4 Star',
        type: 'bar',
        stack: 'total',
        data: [120, 132, 101],
        itemStyle: { color: '#3B82F6' },
      },
      {
        name: '3 Star',
        type: 'bar',
        stack: 'total',
        data: [50, 60, 55],
        itemStyle: { color: '#F59E0B' },
      },
      {
        name: '2 Star',
        type: 'bar',
        stack: 'total',
        data: [30, 28, 35],
        itemStyle: { color: '#EF4444' },
      },
      {
        name: '1 Star',
        type: 'bar',
        stack: 'total',
        data: [20, 18, 25],
        itemStyle: { color: '#991B1B' },
      },
    ],
  };

  const keyMetrics = [
    { label: 'Avg Rating', value: '4.2', change: '+0.3', trend: 'up' },
    { label: 'Total Reviews', value: '12,450', change: '+1,234', trend: 'up' },
    { label: 'Positive %', value: '68%', change: '+5%', trend: 'up' },
    { label: 'Response Rate', value: '45%', change: '-2%', trend: 'down' },
    { label: 'Avg Review Length', value: '127', change: '0', trend: 'neutral' },
    { label: 'Feature Mentions', value: '1,890', change: '+156', trend: 'up' },
  ];

  const getTrendIcon = (trend: string) => {
    if (trend === 'up') return <TrendingUp className="w-4 h-4 text-success-500" />;
    if (trend === 'down') return <TrendingDown className="w-4 h-4 text-error-500" />;
    return <Minus className="w-4 h-4 text-neutral-500" />;
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Date Selector */}
        <div className="flex items-center justify-between mb-8 p-4 bg-surface rounded-card shadow-card">
          <h1 className="text-subtitle font-semibold text-neutral-900">Analytics Dashboard</h1>
          <div className="flex items-center space-x-4">
            <select className="px-4 py-2 rounded-base border border-neutral-200 text-small">
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
              <option>Last 90 Days</option>
              <option>Custom Range</option>
            </select>
            <select className="px-4 py-2 rounded-base border border-neutral-200 text-small">
              <option>All Platforms</option>
              <option>Konvy</option>
              <option>Shopee</option>
              <option>Lazada</option>
            </select>
          </div>
        </div>

        {/* Key Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {keyMetrics.map((metric, index) => (
            <div
              key={index}
              className="bg-surface p-6 rounded-card shadow-card hover:shadow-card-hover transition-all duration-base hover:-translate-y-1"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-small text-neutral-700">{metric.label}</span>
                {getTrendIcon(metric.trend)}
              </div>
              <div className="text-title font-bold text-neutral-900">{metric.value}</div>
              <div className={`text-small font-medium ${
                metric.trend === 'up' ? 'text-success-500' : 
                metric.trend === 'down' ? 'text-error-500' : 
                'text-neutral-500'
              }`}>
                {metric.change}
              </div>
            </div>
          ))}
        </div>

        {/* Charts */}
        <div className="space-y-8">
          {/* Sentiment Timeline */}
          <div className="bg-surface p-6 rounded-card shadow-card">
            <h2 className="text-subtitle font-semibold text-neutral-900 mb-4">Sentiment Timeline</h2>
            <EChartsReact option={sentimentTimelineOption} style={{ height: '400px' }} />
          </div>

          {/* Feature Extraction */}
          <div className="bg-surface p-6 rounded-card shadow-card">
            <h2 className="text-subtitle font-semibold text-neutral-900 mb-4">Top Mentioned Features</h2>
            <EChartsReact option={featureExtractionOption} style={{ height: '400px' }} />
          </div>

          {/* Topic Clusters */}
          <div className="bg-surface p-6 rounded-card shadow-card">
            <h2 className="text-subtitle font-semibold text-neutral-900 mb-4">Topic Clusters</h2>
            <EChartsReact option={topicClustersOption} style={{ height: '500px' }} />
          </div>

          {/* Platform Comparison */}
          <div className="bg-surface p-6 rounded-card shadow-card">
            <h2 className="text-subtitle font-semibold text-neutral-900 mb-4">Platform Comparison</h2>
            <EChartsReact option={platformComparisonOption} style={{ height: '400px' }} />
          </div>
        </div>
      </div>
    </div>
  );
}
