import React, { useState } from 'react';
import { X, Wand2 } from 'lucide-react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { useApp } from '../../context/AppContext';

interface CreateCampaignModalProps {
  onClose: () => void;
}

export function CreateCampaignModal({ onClose }: CreateCampaignModalProps) {
  const { addCampaign, icps, user } = useApp();
  const [formData, setFormData] = useState({
    name: '',
    icpID: icps[0]?.icpID || '',
    subject: '',
    body: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    addCampaign({
      userID: user.userID,
      name: formData.name,
      icpID: formData.icpID,
      status: 'draft',
    });

    onClose();
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const generateAIMessage = () => {
    const selectedICP = icps.find(icp => icp.icpID === formData.icpID);
    if (!selectedICP) return;

    // Simulate AI-generated content
    const aiSubject = `Transform Your ${selectedICP.criteria.industry?.[0] || 'Business'} Operations`;
    const aiBody = `Hi {{firstName}},

I noticed {{companyName}} is in the ${selectedICP.criteria.industry?.[0] || 'technology'} space, and I thought you might be interested in how companies like yours are improving their efficiency by 40%.

As a ${selectedICP.criteria.jobTitles?.[0] || 'decision maker'}, you're likely focused on:
• Streamlining operations
• Reducing costs
• Scaling effectively

Would you be open to a brief 15-minute conversation about how we've helped similar companies achieve these goals?

Best regards,
Your Name`;

    setFormData(prev => ({
      ...prev,
      subject: aiSubject,
      body: aiBody,
    }));
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-surface rounded-lg shadow-modal max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-700">
          <h2 className="text-xl font-semibold text-text-primary">Create New Campaign</h2>
          <button
            onClick={onClose}
            className="text-text-secondary hover:text-text-primary"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Campaign Name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Q1 Outreach Campaign"
              required
            />

            <div className="space-y-2">
              <label className="block text-sm font-medium text-text-primary">
                Target ICP
              </label>
              <select
                name="icpID"
                value={formData.icpID}
                onChange={handleChange}
                className="input w-full"
                required
              >
                {icps.map((icp) => (
                  <option key={icp.icpID} value={icp.icpID}>
                    {icp.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-medium text-text-primary">Email Template</h3>
              <Button
                type="button"
                variant="outline"
                onClick={generateAIMessage}
                className="flex items-center space-x-2"
              >
                <Wand2 className="h-4 w-4" />
                <span>Generate with AI</span>
              </Button>
            </div>

            <Input
              label="Subject Line"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              placeholder="Transform Your Business Operations"
            />

            <div className="space-y-2">
              <label className="block text-sm font-medium text-text-primary">
                Email Body
              </label>
              <textarea
                name="body"
                value={formData.body}
                onChange={handleChange}
                rows={12}
                className="input w-full resize-none"
                placeholder="Hi {{firstName}},

I noticed {{companyName}} is doing great work in the industry...

Best regards,
Your Name"
              />
              <p className="text-xs text-text-secondary">
                Use placeholders like {'{{firstName}}'}, {'{{companyName}}'}, {'{{jobTitle}}'} for personalization
              </p>
            </div>
          </div>

          <div className="flex justify-end space-x-3 pt-4">
            <Button type="button" variant="secondary" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit">
              Create Campaign
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}