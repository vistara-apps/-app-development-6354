import React, { useState } from 'react';
import { Plus, Play, Pause, BarChart3, Users, Mail } from 'lucide-react';
import { Card, CardHeader, CardContent, CardTitle } from '../ui/Card';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { useApp } from '../../context/AppContext';
import { CreateCampaignModal } from './CreateCampaignModal';

export function CampaignsView() {
  const { campaigns, icps, prospects } = useApp();
  const [showCreateModal, setShowCreateModal] = useState(false);

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case 'active': return 'success';
      case 'paused': return 'warning';
      case 'completed': return 'info';
      default: return 'default';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-text-primary">Campaigns</h1>
          <p className="text-text-secondary mt-2">
            Create and manage your outreach campaigns
          </p>
        </div>
        <Button onClick={() => setShowCreateModal(true)} className="flex items-center space-x-2">
          <Plus className="h-4 w-4" />
          <span>Create Campaign</span>
        </Button>
      </div>

      {/* Campaign Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-text-secondary text-sm font-medium">Active Campaigns</p>
                <p className="text-2xl font-bold text-text-primary">
                  {campaigns.filter(c => c.status === 'active').length}
                </p>
              </div>
              <div className="h-12 w-12 bg-green-600/20 rounded-lg flex items-center justify-center">
                <Play className="h-6 w-6 text-green-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-text-secondary text-sm font-medium">Total Sent</p>
                <p className="text-2xl font-bold text-text-primary">
                  {campaigns.reduce((sum, c) => sum + c.sentCount, 0)}
                </p>
              </div>
              <div className="h-12 w-12 bg-blue-600/20 rounded-lg flex items-center justify-center">
                <Mail className="h-6 w-6 text-blue-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-text-secondary text-sm font-medium">Avg. Reply Rate</p>
                <p className="text-2xl font-bold text-text-primary">
                  {campaigns.length > 0 
                    ? ((campaigns.reduce((sum, c) => sum + (c.sentCount > 0 ? (c.repliedCount / c.sentCount) * 100 : 0), 0) / campaigns.length).toFixed(1))
                    : '0'
                  }%
                </p>
              </div>
              <div className="h-12 w-12 bg-accent/20 rounded-lg flex items-center justify-center">
                <BarChart3 className="h-6 w-6 text-accent" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Campaigns List */}
      <Card>
        <CardHeader>
          <CardTitle>All Campaigns</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {campaigns.map((campaign) => {
              const icp = icps.find(i => i.icpID === campaign.icpID);
              const openRate = campaign.sentCount > 0 ? ((campaign.openedCount / campaign.sentCount) * 100).toFixed(1) : '0';
              const replyRate = campaign.sentCount > 0 ? ((campaign.repliedCount / campaign.sentCount) * 100).toFixed(1) : '0';

              return (
                <div key={campaign.campaignID} className="border border-gray-700 rounded-lg p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3">
                        <h3 className="text-lg font-semibold text-text-primary">{campaign.name}</h3>
                        <Badge variant={getStatusBadgeVariant(campaign.status)}>
                          {campaign.status}
                        </Badge>
                      </div>
                      <p className="text-text-secondary mt-1">
                        ICP: {icp?.name || 'Unknown'} • Created {campaign.createdAt.toLocaleDateString()}
                      </p>
                    </div>
                    <div className="flex items-center space-x-2">
                      {campaign.status === 'active' ? (
                        <Button size="sm" variant="outline">
                          <Pause className="h-4 w-4 mr-1" />
                          Pause
                        </Button>
                      ) : (
                        <Button size="sm" variant="outline">
                          <Play className="h-4 w-4 mr-1" />
                          Resume
                        </Button>
                      )}
                      <Button size="sm" variant="outline">
                        <BarChart3 className="h-4 w-4 mr-1" />
                        Analytics
                      </Button>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="text-center p-3 bg-gray-800/50 rounded-lg">
                      <p className="text-2xl font-bold text-text-primary">{campaign.sentCount}</p>
                      <p className="text-sm text-text-secondary">Sent</p>
                    </div>
                    <div className="text-center p-3 bg-gray-800/50 rounded-lg">
                      <p className="text-2xl font-bold text-text-primary">{campaign.openedCount}</p>
                      <p className="text-sm text-text-secondary">Opened ({openRate}%)</p>
                    </div>
                    <div className="text-center p-3 bg-gray-800/50 rounded-lg">
                      <p className="text-2xl font-bold text-text-primary">{campaign.repliedCount}</p>
                      <p className="text-sm text-text-secondary">Replied ({replyRate}%)</p>
                    </div>
                    <div className="text-center p-3 bg-gray-800/50 rounded-lg">
                      <p className="text-2xl font-bold text-text-primary">
                        {prospects.filter(p => p.icpID === campaign.icpID).length}
                      </p>
                      <p className="text-sm text-text-secondary">Prospects</p>
                    </div>
                  </div>
                </div>
              );
            })}

            {campaigns.length === 0 && (
              <div className="text-center py-12">
                <Users className="h-12 w-12 text-text-secondary mx-auto mb-4" />
                <h3 className="text-lg font-medium text-text-primary mb-2">No campaigns yet</h3>
                <p className="text-text-secondary mb-4">Create your first campaign to start reaching out to prospects.</p>
                <Button onClick={() => setShowCreateModal(true)}>
                  Create Campaign
                </Button>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {showCreateModal && (
        <CreateCampaignModal onClose={() => setShowCreateModal(false)} />
      )}
    </div>
  );
}