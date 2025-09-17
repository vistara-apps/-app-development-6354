import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { Card, CardHeader, CardContent, CardTitle } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { useApp } from '../../context/AppContext';
import { TrendingUp, Users, MessageCircle, Target } from 'lucide-react';

const performanceData = [
  { month: 'Jan', sent: 120, opened: 65, replied: 23 },
  { month: 'Feb', sent: 150, opened: 89, replied: 34 },
  { month: 'Mar', sent: 180, opened: 102, replied: 41 },
  { month: 'Apr', sent: 145, opened: 87, replied: 29 },
];

const intentData = [
  { day: 'Mon', score: 72 },
  { day: 'Tue', score: 78 },
  { day: 'Wed', score: 85 },
  { day: 'Thu', score: 82 },
  { day: 'Fri', score: 90 },
  { day: 'Sat', score: 88 },
  { day: 'Sun', score: 85 },
];

export function DashboardOverview() {
  const { campaigns, prospects } = useApp();

  const totalSent = campaigns.reduce((sum, campaign) => sum + campaign.sentCount, 0);
  const totalOpened = campaigns.reduce((sum, campaign) => sum + campaign.openedCount, 0);
  const totalReplied = campaigns.reduce((sum, campaign) => sum + campaign.repliedCount, 0);
  const openRate = totalSent > 0 ? ((totalOpened / totalSent) * 100).toFixed(1) : '0';
  const replyRate = totalSent > 0 ? ((totalReplied / totalSent) * 100).toFixed(1) : '0';

  const highIntentProspects = prospects.filter(p => p.intentScore >= 80).length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-4xl font-bold text-text-primary">Dashboard</h1>
        <p className="text-text-secondary mt-2">
          Track your sales performance and discover new opportunities
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-text-secondary text-sm font-medium">Total Prospects</p>
                <p className="text-2xl font-bold text-text-primary">{prospects.length}</p>
              </div>
              <div className="h-12 w-12 bg-blue-600/20 rounded-lg flex items-center justify-center">
                <Users className="h-6 w-6 text-blue-400" />
              </div>
            </div>
            <div className="flex items-center mt-4">
              <TrendingUp className="h-4 w-4 text-green-400 mr-1" />
              <span className="text-green-400 text-sm">+12% from last month</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-text-secondary text-sm font-medium">Open Rate</p>
                <p className="text-2xl font-bold text-text-primary">{openRate}%</p>
              </div>
              <div className="h-12 w-12 bg-green-600/20 rounded-lg flex items-center justify-center">
                <MessageCircle className="h-6 w-6 text-green-400" />
              </div>
            </div>
            <div className="flex items-center mt-4">
              <TrendingUp className="h-4 w-4 text-green-400 mr-1" />
              <span className="text-green-400 text-sm">+5.2% from last month</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-text-secondary text-sm font-medium">Reply Rate</p>
                <p className="text-2xl font-bold text-text-primary">{replyRate}%</p>
              </div>
              <div className="h-12 w-12 bg-accent/20 rounded-lg flex items-center justify-center">
                <Target className="h-6 w-6 text-accent" />
              </div>
            </div>
            <div className="flex items-center mt-4">
              <TrendingUp className="h-4 w-4 text-green-400 mr-1" />
              <span className="text-green-400 text-sm">+2.1% from last month</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-text-secondary text-sm font-medium">High Intent</p>
                <p className="text-2xl font-bold text-text-primary">{highIntentProspects}</p>
              </div>
              <div className="h-12 w-12 bg-orange-600/20 rounded-lg flex items-center justify-center">
                <Target className="h-6 w-6 text-orange-400" />
              </div>
            </div>
            <div className="flex items-center mt-4">
              <TrendingUp className="h-4 w-4 text-green-400 mr-1" />
              <span className="text-green-400 text-sm">+8.7% from last month</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Campaign Performance</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="month" stroke="#9CA3AF" />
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
            <CardTitle>Intent Score Trends</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={intentData}>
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
                  dataKey="score" 
                  stroke="#06D6A0" 
                  strokeWidth={3}
                  dot={{ fill: '#06D6A0', strokeWidth: 2, r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {campaigns.slice(0, 3).map((campaign) => (
              <div key={campaign.campaignID} className="flex items-center justify-between py-3 border-b border-gray-700 last:border-b-0">
                <div className="flex items-center space-x-3">
                  <div className="h-10 w-10 bg-primary/20 rounded-lg flex items-center justify-center">
                    <MessageCircle className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-text-primary">{campaign.name}</p>
                    <p className="text-sm text-text-secondary">
                      {campaign.sentCount} emails sent • {campaign.openedCount} opened
                    </p>
                  </div>
                </div>
                <Badge variant={campaign.status === 'active' ? 'success' : 'default'}>
                  {campaign.status}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}