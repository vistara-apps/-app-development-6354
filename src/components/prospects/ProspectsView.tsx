import React, { useState } from 'react';
import { Search, Filter, Plus, Mail, ExternalLink, TrendingUp } from 'lucide-react';
import { Card, CardHeader, CardContent, CardTitle } from '../ui/Card';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Badge } from '../ui/Badge';
import { useApp } from '../../context/AppContext';
import { AddProspectModal } from './AddProspectModal';

export function ProspectsView() {
  const { prospects, icps } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedICP, setSelectedICP] = useState<string>('all');
  const [showAddModal, setShowAddModal] = useState(false);

  const filteredProspects = prospects.filter(prospect => {
    const matchesSearch = prospect.contactName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         prospect.companyName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         prospect.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesICP = selectedICP === 'all' || prospect.icpID === selectedICP;
    return matchesSearch && matchesICP;
  });

  const getIntentBadgeVariant = (score: number) => {
    if (score >= 80) return 'success';
    if (score >= 60) return 'warning';
    return 'default';
  };

  const getIntentLabel = (score: number) => {
    if (score >= 80) return 'High';
    if (score >= 60) return 'Medium';
    return 'Low';
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-text-primary">Prospects</h1>
          <p className="text-text-secondary mt-2">
            Discover and manage your ideal customers
          </p>
        </div>
        <Button onClick={() => setShowAddModal(true)} className="flex items-center space-x-2">
          <Plus className="h-4 w-4" />
          <span>Add Prospect</span>
        </Button>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-text-secondary" />
                <input
                  type="text"
                  placeholder="Search prospects..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="input pl-10 w-full"
                />
              </div>
            </div>
            <div className="w-full sm:w-48">
              <select
                value={selectedICP}
                onChange={(e) => setSelectedICP(e.target.value)}
                className="input w-full"
              >
                <option value="all">All ICPs</option>
                {icps.map((icp) => (
                  <option key={icp.icpID} value={icp.icpID}>
                    {icp.name}
                  </option>
                ))}
              </select>
            </div>
            <Button variant="outline" className="flex items-center space-x-2">
              <Filter className="h-4 w-4" />
              <span>Filters</span>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Prospects List */}
      <Card>
        <CardHeader>
          <CardTitle>Prospects ({filteredProspects.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-700">
                  <th className="text-left py-3 px-4 text-text-secondary font-medium">Contact</th>
                  <th className="text-left py-3 px-4 text-text-secondary font-medium">Company</th>
                  <th className="text-left py-3 px-4 text-text-secondary font-medium">Title</th>
                  <th className="text-left py-3 px-4 text-text-secondary font-medium">ICP</th>
                  <th className="text-left py-3 px-4 text-text-secondary font-medium">Intent</th>
                  <th className="text-left py-3 px-4 text-text-secondary font-medium">Last Activity</th>
                  <th className="text-left py-3 px-4 text-text-secondary font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredProspects.map((prospect) => {
                  const icp = icps.find(i => i.icpID === prospect.icpID);
                  return (
                    <tr key={prospect.prospectID} className="border-b border-gray-700 hover:bg-gray-800/50">
                      <td className="py-3 px-4">
                        <div>
                          <p className="font-medium text-text-primary">{prospect.contactName}</p>
                          <p className="text-sm text-text-secondary">{prospect.email}</p>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div>
                          <p className="font-medium text-text-primary">{prospect.companyName}</p>
                          <p className="text-sm text-text-secondary">{prospect.industry}</p>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-text-primary">{prospect.jobTitle}</td>
                      <td className="py-3 px-4">
                        <Badge variant="info">{icp?.name || 'Unknown'}</Badge>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center space-x-2">
                          <Badge variant={getIntentBadgeVariant(prospect.intentScore)}>
                            {getIntentLabel(prospect.intentScore)}
                          </Badge>
                          <span className="text-sm text-text-secondary">{prospect.intentScore}</span>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-text-secondary">
                        {prospect.lastActivityDate.toLocaleDateString()}
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center space-x-2">
                          <Button size="sm" variant="outline" className="flex items-center space-x-1">
                            <Mail className="h-3 w-3" />
                            <span>Email</span>
                          </Button>
                          {prospect.linkedInURL && (
                            <Button size="sm" variant="outline" className="flex items-center space-x-1">
                              <ExternalLink className="h-3 w-3" />
                              <span>LinkedIn</span>
                            </Button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            {filteredProspects.length === 0 && (
              <div className="text-center py-8">
                <p className="text-text-secondary">No prospects found matching your criteria.</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {showAddModal && (
        <AddProspectModal onClose={() => setShowAddModal(false)} />
      )}
    </div>
  );
}