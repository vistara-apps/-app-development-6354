import React, { useState } from 'react';
import { X } from 'lucide-react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { useApp } from '../../context/AppContext';

interface AddProspectModalProps {
  onClose: () => void;
}

export function AddProspectModal({ onClose }: AddProspectModalProps) {
  const { addProspect, icps, user } = useApp();
  const [formData, setFormData] = useState({
    companyName: '',
    contactName: '',
    email: '',
    phone: '',
    linkedInURL: '',
    jobTitle: '',
    industry: '',
    icpID: icps[0]?.icpID || '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    addProspect({
      ...formData,
      userID: user.userID,
      intentScore: Math.floor(Math.random() * 40) + 60, // Random score between 60-100
      lastActivityDate: new Date(),
    });

    onClose();
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-surface rounded-lg shadow-modal max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-700">
          <h2 className="text-xl font-semibold text-text-primary">Add New Prospect</h2>
          <button
            onClick={onClose}
            className="text-text-secondary hover:text-text-primary"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <Input
            label="Contact Name"
            name="contactName"
            value={formData.contactName}
            onChange={handleChange}
            required
          />

          <Input
            label="Email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <Input
            label="Company Name"
            name="companyName"
            value={formData.companyName}
            onChange={handleChange}
            required
          />

          <Input
            label="Job Title"
            name="jobTitle"
            value={formData.jobTitle}
            onChange={handleChange}
            required
          />

          <Input
            label="Industry"
            name="industry"
            value={formData.industry}
            onChange={handleChange}
            required
          />

          <Input
            label="Phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
          />

          <Input
            label="LinkedIn URL"
            name="linkedInURL"
            value={formData.linkedInURL}
            onChange={handleChange}
          />

          <div className="space-y-2">
            <label className="block text-sm font-medium text-text-primary">
              ICP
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

          <div className="flex justify-end space-x-3 pt-4">
            <Button type="button" variant="secondary" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit">
              Add Prospect
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}