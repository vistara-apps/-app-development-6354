import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { Card, CardHeader, CardContent, CardTitle } from '../ui/Card';
import { useApp } from '../../context/AppContext';
import { Calendar, TrendingUp, TrendingDown, Minus } from 'lucide-react';

const timeRanges = [
  { value: '7d', label: 'Last 7 days' },
  { value: '30d', label: 'Last 30 days' },
  { value: '90d', label: 'Last 90 days' },
  { value: '1y', label: 'Last year' },
];

const campaignPerformanceData = [
  { name: 'Week 1', sent: 120, opened: 65, replied: 23, clicked: 18 },
  { name: 'Week 2', sent: 150, opened: 89, replied: 34, clicked: 28 },
  { name: 'Week 3', sent: 180, opened: 102, replied: 41, clicked: 35 },
  { name: 'Week 4', sent: 145, opened: 87, replied: 29, clicked: 22 },
];

const responseTimeData = [
  { day: 'Mon', avgHours: 4.2 },
  { day: 'Tue', avgHours: 3.8 },
  { day: 'Wed', avgHours: 5.1 },
  { day: 'Thu', avgHours: 2.9 },
  { day: 'Fri', avgHours: 6.3 },
  { day: 'Sat', avgHours: 8.1 },
  { day: 'Sun', avgHours: 7.4 },
];

const industryDistribution = [
  { name: 'Technology', value: 45, color: '#3B82F6' },
  { name: 'Healthcare', value: 25, color: '#10B981' },
  { name: 'Finance', value: 15, color: '#F59E0B' },
  { name: 'E-commerce', value: 10, color: '#EF4444' },
  { name: 'Other', value: 5, color: '#8B5CF6' },
];

export function AnalyticsView() {
  const { campaigns, prospects } = useApp();
  const [selectedTimeRange, setSelectedTimeRange] = useState('30d');

  const totalSent = campaigns.reduce((sum, campaign) => sum + campaign.sentCount, 0);
  const totalOpened = campaigns.reduce((sum, campaign) => sum + campaign.openedCount, 0);
  const totalReplied = campaigns.reduce((sum, campaign) => sum + campaign.repliedCount, 0);

  const openRate = totalSent > 0 ? ((totalOpened / totalSent) * 100) : 0;
  const replyRate = totalSent > 0 ? ((totalReplied / totalSent) * 100) : 0;
  const clickRate = totalSent > 0 ? ((totalReplied * 0.8 / totalSent) * 100) : 0; // Estimated

  const getTrendIcon = (value: number) => {
    if (value > 5) return <TrendingUp className="h-4 w-4 text-green-400" />;
    if (value < -5) return <TrendingDown className="h-4 w-4 text-red-400" />;
    return <Minus className="h-4 w-4 text-text-secondary" />;
  };

  const getTrendColor = (value: number) => {
    if (value > 5) return 'text-green-400';
    if (value < -5) return 'text-red-400';
    return 'text-text-secondary';
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-text-primary">Analytics</h1>
          <p className="text-text-secondary mt-2">
            Track your outreach performance and optimize campaigns
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <Calendar className="h-5 w-5 text-text-secondary" />
          <select
            value={selectedTimeRange}
            onChange={(e) => setSelectedTimeRange(e.target.value)}
            className="input"
          >
            {timeRanges.map((range) => (
              <option key={range.value} value={range.value}>
                {range.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-text-secondary text-sm font-medium">Open Rate</p>
                <p className="text-2xl font-bold text-text-primary">{openRate.toFixed(1)}%</p>
              </div>
              <div className="flex items-center space-x-1">
                {getTrendIcon(2.3)}
                <span className={`text-sm ${getTrendColor(2.3)}`}>+2.3%</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-text-secondary text-sm font-medium">Reply Rate</p>
                <p className="text-2xl font-bold text-text-primary">{replyRate.toFixed(1)}%</p>
              </div>
              <div className="flex items-center space-x-1">
                {getTrendIcon(5.7)}
                <span className={`text-sm ${getTrendColor(5.7)}`}>+5.7%</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-text-secondary text-sm font-medium">Click Rate</p>
                <p className="text-2xl font-bold text-text-primary">{clickRate.toFixed(1)}%</p>
              </div>
              <div className="flex items-center space-x-1">
                {getTrendIcon(-1.2)}
                <span className={`text-sm ${getTrendColor(-1.2)}`}>-1.2%</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-text-secondary text-sm font-medium">Avg Response Time</p>
                <p className="text-2xl font-bold text-text-primary">4.8h</p>
              </div>
              <div className="flex items-center space-x-1">
                {getTrendIcon(-8.5)}
                <span className={`text-sm ${getTrendColor(-8.5)}`}>-8.5%</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Campaign Performance Over Time</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={campaignPerformanceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="name" stroke="#9CA3AF" />
                <YAxis stroke="#9CA3AF" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#374151', 
                    border: 'none', 
                    borderRadius: '8px',
                    color: '#F3F4F6'
                  }} 
                />
                <Bar dataKey="sent" fill="#3B82F6" name="Sent" />
                <Bar dataKey="opened" fill="#10B981" name="Opened" />
                <Bar dataKey="replied" fill="#06D6A0" name="Replied" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Average Response Time</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={responseTimeData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="day" stroke="#9CA3AF" />
                <YAxis stroke="#9CA3AF" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#374151', 
                    border: 'none', 
                    borderRadius: '8px',
                    color: '#F3F4F6'
                  }} 
                />
                <Line 
                  type="monotone" 
                  dataKey="avgHours" 
                  stroke="#06D6A0" 
                  strokeWidth={3}
                  dot={{ fill: '#06D6A0', strokeWidth: 2, r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Industry Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={industryDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {industryDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#374151', 
                    border: 'none', 
                    borderRadius: '8px',
                    color: '#F3F4F6'
                  }} 
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-4 space-y-2">
              {industryDistribution.map((item, index) => (
                <div key={index} className="flex items-center justify-between text-sm">
                  <div className="flex items-center space-x-2">
                    <div 
                      className="w-3 h-3 rounded-full" 
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="text-text-primary">{item.name}</span>
                  </div>
                  <span className="text-text-secondary">{item.value}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Campaign Performance Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {campaigns.slice(0, 5).map((campaign, index) => {
                const openRate = campaign.sentCount > 0 ? ((campaign.openedCount / campaign.sentCount) * 100) : 0;
                const replyRate = campaign.sentCount > 0 ? ((campaign.repliedCount / campaign.sentCount) * 100) : 0;

                return (
                  <div key={campaign.campaignID} className="flex items-center justify-between p-4 bg-gray-800/50 rounded-lg">
                    <div className="flex-1">
                      <p className="font-medium text-text-primary">{campaign.name}</p>
                      <p className="text-sm text-text-secondary">
                        {campaign.sentCount} sent • {campaign.status}
                      </p>
                    </div>
                    <div className="flex items-center space-x-6">
                      <div className="text-center">
                        <p className="text-lg font-semibold text-text-primary">{openRate.toFixed(1)}%</p>
                        <p className="text-xs text-text-secondary">Open Rate</p>
                      </div>
                      <div className="text-center">
                        <p className="text-lg font-semibold text-text-primary">{replyRate.toFixed(1)}%</p>
                        <p className="text-xs text-text-secondary">Reply Rate</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}