import React from 'react';
import { BarChart3, Users, MessageCircle, Target, Settings } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { NavigationTab } from '../../types';
import { cn } from '../../utils/cn';

const navigationItems = [
  { id: 'dashboard' as NavigationTab, label: 'Dashboard', icon: BarChart3 },
  { id: 'prospects' as NavigationTab, label: 'Prospects', icon: Users },
  { id: 'campaigns' as NavigationTab, label: 'Campaigns', icon: MessageCircle },
  { id: 'analytics' as NavigationTab, label: 'Analytics', icon: Target },
  { id: 'settings' as NavigationTab, label: 'Settings', icon: Settings },
];

export function Navigation() {
  const { activeTab, setActiveTab } = useApp();

  return (
    <nav className="bg-surface border-r border-gray-700 w-64 min-h-screen">
      <div className="p-6">
        <div className="space-y-1">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={cn(
                  'w-full flex items-center space-x-3 px-4 py-3 rounded-md transition-colors text-left',
                  isActive 
                    ? 'bg-primary text-white' 
                    : 'text-text-secondary hover:text-text-primary hover:bg-gray-700'
                )}
              >
                <Icon className="h-5 w-5" />
                <span className="font-medium">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}