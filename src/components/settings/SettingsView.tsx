import React, { useState } from 'react';
import { User, CreditCard, Bell, Shield, Link, Save } from 'lucide-react';
import { Card, CardHeader, CardContent, CardTitle } from '../ui/Card';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Badge } from '../ui/Badge';
import { useApp } from '../../context/AppContext';

export function SettingsView() {
  const { user } = useApp();
  const [activeSection, setActiveSection] = useState('profile');

  const sections = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'billing', label: 'Billing', icon: CreditCard },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'integrations', label: 'Integrations', icon: Link },
    { id: 'security', label: 'Security', icon: Shield },
  ];

  const renderProfileSettings = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-medium text-text-primary mb-4">Profile Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input label="Email" value={user?.email || ''} disabled />
          <Input label="Company" placeholder="Your Company" />
          <Input label="First Name" placeholder="John" />
          <Input label="Last Name" placeholder="Doe" />
          <Input label="Phone" placeholder="+1 (555) 123-4567" />
          <Input label="Time Zone" placeholder="UTC-8 (Pacific)" />
        </div>
      </div>
      <Button>Save Changes</Button>
    </div>
  );

  const renderBillingSettings = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-medium text-text-primary mb-4">Current Plan</h3>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-xl font-semibold text-text-primary capitalize">
                  {user?.subscriptionTier} Plan
                </h4>
                <p className="text-text-secondary">
                  {user?.subscriptionTier === 'pro' ? '$99/month' : '$49/month'}
                </p>
              </div>
              <Badge variant="success">Active</Badge>
            </div>
          </CardContent>
        </Card>
      </div>

      <div>
        <h3 className="text-lg font-medium text-text-primary mb-4">Billing History</h3>
        <Card>
          <CardContent className="p-6">
            <div className="space-y-3">
              {[
                { date: '2024-01-01', amount: '$99.00', status: 'Paid' },
                { date: '2023-12-01', amount: '$99.00', status: 'Paid' },
                { date: '2023-11-01', amount: '$99.00', status: 'Paid' },
              ].map((invoice, index) => (
                <div key={index} className="flex items-center justify-between py-2 border-b border-gray-700 last:border-b-0">
                  <span className="text-text-primary">{invoice.date}</span>
                  <span className="text-text-primary">{invoice.amount}</span>
                  <Badge variant="success">{invoice.status}</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  const renderNotificationSettings = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-medium text-text-primary mb-4">Email Notifications</h3>
        <div className="space-y-4">
          {[
            { label: 'Campaign performance updates', description: 'Get weekly reports on your campaign metrics' },
            { label: 'New prospects found', description: 'Notify when new high-intent prospects are discovered' },
            { label: 'Reply notifications', description: 'Instant alerts when prospects reply to your emails' },
            { label: 'System updates', description: 'Important announcements and feature updates' },
          ].map((notification, index) => (
            <div key={index} className="flex items-center justify-between p-4 border border-gray-700 rounded-lg">
              <div>
                <p className="font-medium text-text-primary">{notification.label}</p>
                <p className="text-sm text-text-secondary">{notification.description}</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" defaultChecked={index < 2} />
                <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
              </label>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderIntegrationSettings = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-medium text-text-primary mb-4">CRM Integrations</h3>
        <div className="space-y-4">
          {[
            { name: 'Salesforce', status: 'connected', description: 'Sync prospects and campaign data' },
            { name: 'HubSpot', status: 'available', description: 'Connect your HubSpot CRM' },
            { name: 'Pipedrive', status: 'available', description: 'Integrate with Pipedrive' },
          ].map((integration, index) => (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="h-10 w-10 bg-primary/20 rounded-lg flex items-center justify-center">
                      <Link className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-text-primary">{integration.name}</p>
                      <p className="text-sm text-text-secondary">{integration.description}</p>
                    </div>
                  </div>
                  {integration.status === 'connected' ? (
                    <Badge variant="success">Connected</Badge>
                  ) : (
                    <Button variant="outline" size="sm">Connect</Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );

  const renderSecuritySettings = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-medium text-text-primary mb-4">Password & Security</h3>
        <div className="space-y-4">
          <Input label="Current Password" type="password" />
          <Input label="New Password" type="password" />
          <Input label="Confirm New Password" type="password" />
          <Button>Update Password</Button>
        </div>
      </div>

      <div>
        <h3 className="text-lg font-medium text-text-primary mb-4">Two-Factor Authentication</h3>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-text-primary">2FA Status</p>
                <p className="text-sm text-text-secondary">Add an extra layer of security to your account</p>
              </div>
              <Button variant="outline">Enable 2FA</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeSection) {
      case 'profile': return renderProfileSettings();
      case 'billing': return renderBillingSettings();
      case 'notifications': return renderNotificationSettings();
      case 'integrations': return renderIntegrationSettings();
      case 'security': return renderSecuritySettings();
      default: return renderProfileSettings();
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-4xl font-bold text-text-primary">Settings</h1>
        <p className="text-text-secondary mt-2">
          Manage your account preferences and integrations
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Settings Navigation */}
        <div className="lg:w-64">
          <Card>
            <CardContent className="p-4">
              <nav className="space-y-1">
                {sections.map((section) => {
                  const Icon = section.icon;
                  return (
                    <button
                      key={section.id}
                      onClick={() => setActiveSection(section.id)}
                      className={`w-full flex items-center space-x-3 px-3 py-2 rounded-md transition-colors text-left ${
                        activeSection === section.id
                          ? 'bg-primary text-white'
                          : 'text-text-secondary hover:text-text-primary hover:bg-gray-700'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                      <span className="font-medium">{section.label}</span>
                    </button>
                  );
                })}
              </nav>
            </CardContent>
          </Card>
        </div>

        {/* Settings Content */}
        <div className="flex-1">
          <Card>
            <CardContent className="p-6">
              {renderContent()}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}