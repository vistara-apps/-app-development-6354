import React, { createContext, useContext, useState, ReactNode } from 'react';
import { User, ICP, Prospect, Campaign, CampaignMessage, NavigationTab } from '../types';

interface AppContextType {
  // Navigation
  activeTab: NavigationTab;
  setActiveTab: (tab: NavigationTab) => void;
  
  // User data
  user: User | null;
  setUser: (user: User) => void;
  
  // ICPs
  icps: ICP[];
  addICP: (icp: Omit<ICP, 'icpID' | 'createdAt'>) => void;
  updateICP: (icpID: string, updates: Partial<ICP>) => void;
  
  // Prospects
  prospects: Prospect[];
  addProspect: (prospect: Omit<Prospect, 'prospectID' | 'createdAt'>) => void;
  updateProspect: (prospectID: string, updates: Partial<Prospect>) => void;
  
  // Campaigns
  campaigns: Campaign[];
  addCampaign: (campaign: Omit<Campaign, 'campaignID' | 'createdAt' | 'sentCount' | 'openedCount' | 'repliedCount'>) => void;
  updateCampaign: (campaignID: string, updates: Partial<Campaign>) => void;
  
  // Messages
  messages: CampaignMessage[];
  addMessage: (message: Omit<CampaignMessage, 'messageID'>) => void;
  updateMessage: (messageID: string, updates: Partial<CampaignMessage>) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}

interface AppProviderProps {
  children: ReactNode;
}

export function AppProvider({ children }: AppProviderProps) {
  const [activeTab, setActiveTab] = useState<NavigationTab>('dashboard');
  const [user, setUser] = useState<User | null>({
    userID: 'user-1',
    email: 'demo@prospectai.pro',
    subscriptionTier: 'pro',
    crmConnected: true,
    createdAt: new Date(),
  });

  // Mock data
  const [icps, setIcps] = useState<ICP[]>([
    {
      icpID: 'icp-1',
      userID: 'user-1',
      name: 'SaaS Startup CTOs',
      criteria: {
        industry: ['Software', 'Technology'],
        companySize: '50-200',
        jobTitles: ['CTO', 'VP Engineering', 'Head of Engineering'],
        location: ['United States', 'Canada'],
        technologies: ['React', 'Node.js', 'AWS'],
      },
      createdAt: new Date('2024-01-15'),
    },
    {
      icpID: 'icp-2',
      userID: 'user-1',
      name: 'E-commerce Marketing Directors',
      criteria: {
        industry: ['E-commerce', 'Retail'],
        companySize: '100-500',
        jobTitles: ['Marketing Director', 'CMO', 'Head of Marketing'],
        location: ['United States', 'United Kingdom'],
      },
      createdAt: new Date('2024-01-20'),
    },
  ]);

  const [prospects, setProspects] = useState<Prospect[]>([
    {
      prospectID: 'prospect-1',
      userID: 'user-1',
      companyName: 'TechFlow Solutions',
      contactName: 'Sarah Chen',
      email: 'sarah.chen@techflow.com',
      phone: '+1-555-0123',
      linkedInURL: 'https://linkedin.com/in/sarahchen',
      jobTitle: 'CTO',
      industry: 'Software',
      icpID: 'icp-1',
      intentScore: 85,
      lastActivityDate: new Date('2024-01-25'),
      createdAt: new Date('2024-01-20'),
    },
    {
      prospectID: 'prospect-2',
      userID: 'user-1',
      companyName: 'DataDriven Inc',
      contactName: 'Michael Rodriguez',
      email: 'mrodriguez@datadriven.io',
      jobTitle: 'VP Engineering',
      industry: 'Technology',
      icpID: 'icp-1',
      intentScore: 72,
      lastActivityDate: new Date('2024-01-24'),
      createdAt: new Date('2024-01-22'),
    },
    {
      prospectID: 'prospect-3',
      userID: 'user-1',
      companyName: 'ShopSmart',
      contactName: 'Emily Johnson',
      email: 'emily@shopsmart.com',
      jobTitle: 'Marketing Director',
      industry: 'E-commerce',
      icpID: 'icp-2',
      intentScore: 90,
      lastActivityDate: new Date('2024-01-26'),
      createdAt: new Date('2024-01-23'),
    },
  ]);

  const [campaigns, setCampaigns] = useState<Campaign[]>([
    {
      campaignID: 'campaign-1',
      userID: 'user-1',
      name: 'Q1 CTO Outreach',
      icpID: 'icp-1',
      status: 'active',
      createdAt: new Date('2024-01-20'),
      sentCount: 45,
      openedCount: 23,
      repliedCount: 8,
    },
    {
      campaignID: 'campaign-2',
      userID: 'user-1',
      name: 'E-commerce Winter Campaign',
      icpID: 'icp-2',
      status: 'active',
      createdAt: new Date('2024-01-22'),
      sentCount: 32,
      openedCount: 18,
      repliedCount: 5,
    },
  ]);

  const [messages, setMessages] = useState<CampaignMessage[]>([
    {
      messageID: 'msg-1',
      campaignID: 'campaign-1',
      prospectID: 'prospect-1',
      subject: 'Scaling Your Engineering Team at TechFlow?',
      body: 'Hi Sarah,\n\nI noticed TechFlow recently raised Series A funding - congratulations! As you scale your engineering team, you might be facing challenges with code quality and developer productivity...',
      sentAt: new Date('2024-01-25T10:30:00'),
      status: 'opened',
      personalizationType: 'ai-generated',
    },
  ]);

  const addICP = (icpData: Omit<ICP, 'icpID' | 'createdAt'>) => {
    const newICP: ICP = {
      ...icpData,
      icpID: `icp-${Date.now()}`,
      createdAt: new Date(),
    };
    setIcps(prev => [...prev, newICP]);
  };

  const updateICP = (icpID: string, updates: Partial<ICP>) => {
    setIcps(prev => prev.map(icp => 
      icp.icpID === icpID ? { ...icp, ...updates } : icp
    ));
  };

  const addProspect = (prospectData: Omit<Prospect, 'prospectID' | 'createdAt'>) => {
    const newProspect: Prospect = {
      ...prospectData,
      prospectID: `prospect-${Date.now()}`,
      createdAt: new Date(),
    };
    setProspects(prev => [...prev, newProspect]);
  };

  const updateProspect = (prospectID: string, updates: Partial<Prospect>) => {
    setProspects(prev => prev.map(prospect => 
      prospect.prospectID === prospectID ? { ...prospect, ...updates } : prospect
    ));
  };

  const addCampaign = (campaignData: Omit<Campaign, 'campaignID' | 'createdAt' | 'sentCount' | 'openedCount' | 'repliedCount'>) => {
    const newCampaign: Campaign = {
      ...campaignData,
      campaignID: `campaign-${Date.now()}`,
      createdAt: new Date(),
      sentCount: 0,
      openedCount: 0,
      repliedCount: 0,
    };
    setCampaigns(prev => [...prev, newCampaign]);
  };

  const updateCampaign = (campaignID: string, updates: Partial<Campaign>) => {
    setCampaigns(prev => prev.map(campaign => 
      campaign.campaignID === campaignID ? { ...campaign, ...updates } : campaign
    ));
  };

  const addMessage = (messageData: Omit<CampaignMessage, 'messageID'>) => {
    const newMessage: CampaignMessage = {
      ...messageData,
      messageID: `msg-${Date.now()}`,
    };
    setMessages(prev => [...prev, newMessage]);
  };

  const updateMessage = (messageID: string, updates: Partial<CampaignMessage>) => {
    setMessages(prev => prev.map(message => 
      message.messageID === messageID ? { ...message, ...updates } : message
    ));
  };

  const value: AppContextType = {
    activeTab,
    setActiveTab,
    user,
    setUser,
    icps,
    addICP,
    updateICP,
    prospects,
    addProspect,
    updateProspect,
    campaigns,
    addCampaign,
    updateCampaign,
    messages,
    addMessage,
    updateMessage,
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
}