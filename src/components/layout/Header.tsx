import React from 'react';
import { Target, Bell, Settings, User } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export function Header() {
  const { user } = useApp();

  return (
    <header className="bg-surface border-b border-gray-700 px-6 py-4">
      <div className="flex items-center justify-between max-w-7xl mx-auto">
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2">
            <Target className="h-8 w-8 text-accent" />
            <span className="text-xl font-bold text-text-primary">ProspectAI Pro</span>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <button className="p-2 text-text-secondary hover:text-text-primary rounded-md hover:bg-gray-700 transition-colors">
            <Bell className="h-5 w-5" />
          </button>
          <button className="p-2 text-text-secondary hover:text-text-primary rounded-md hover:bg-gray-700 transition-colors">
            <Settings className="h-5 w-5" />
          </button>
          <div className="flex items-center space-x-3">
            <div className="text-right">
              <p className="text-sm font-medium text-text-primary">{user?.email}</p>
              <p className="text-xs text-text-secondary capitalize">{user?.subscriptionTier} Plan</p>
            </div>
            <div className="h-8 w-8 bg-primary rounded-full flex items-center justify-center">
              <User className="h-4 w-4 text-white" />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}