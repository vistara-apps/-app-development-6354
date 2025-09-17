export interface User {
  userID: string;
  email: string;
  subscriptionTier: 'lite' | 'pro' | 'enterprise';
  crmConnected: boolean;
  createdAt: Date;
}

export interface ICP {
  icpID: string;
  userID: string;
  name: string;
  criteria: {
    industry?: string[];
    companySize?: string;
    jobTitles?: string[];
    location?: string[];
    technologies?: string[];
  };
  createdAt: Date;
}

export interface Prospect {
  prospectID: string;
  userID: string;
  companyName: string;
  contactName: string;
  email: string;
  phone?: string;
  linkedInURL?: string;
  jobTitle: string;
  industry: string;
  icpID: string;
  intentScore: number;
  lastActivityDate: Date;
  createdAt: Date;
}

export interface Campaign {
  campaignID: string;
  userID: string;
  name: string;
  icpID: string;
  status: 'draft' | 'active' | 'paused' | 'completed';
  createdAt: Date;
  sentCount: number;
  openedCount: number;
  repliedCount: number;
}

export interface CampaignMessage {
  messageID: string;
  campaignID: string;
  prospectID: string;
  subject: string;
  body: string;
  sentAt?: Date;
  status: 'draft' | 'sent' | 'opened' | 'clicked' | 'replied';
  personalizationType: 'basic' | 'advanced' | 'ai-generated';
}

export type NavigationTab = 'dashboard' | 'prospects' | 'campaigns' | 'analytics' | 'settings';