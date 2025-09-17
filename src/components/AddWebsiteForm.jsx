import { useState } from 'react';
import { X, Globe, Clock, Bell } from 'lucide-react';

const AddWebsiteForm = ({ onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    name: '',
    url: '',
    monitoringEnabled: true,
    frequency: '5',
    alertChannels: ['email']
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-surface border border-border rounded-lg p-6 w-full max-w-md mx-4">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold">Add New Website</h2>
          <button
            onClick={onCancel}
            className="text-text-secondary hover:text-text-primary"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">
              <Globe size={16} className="inline mr-2" />
              Website Name
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              className="w-full px-3 py-2 bg-bg border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="My Website"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">URL</label>
            <input
              type="url"
              name="url"
              value={formData.url}
              onChange={handleInputChange}
              className="w-full px-3 py-2 bg-bg border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="https://example.com"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              <Clock size={16} className="inline mr-2" />
              Check Frequency
            </label>
            <select
              name="frequency"
              value={formData.frequency}
              onChange={handleInputChange}
              className="w-full px-3 py-2 bg-bg border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="1">Every 1 minute</option>
              <option value="5">Every 5 minutes</option>
              <option value="15">Every 15 minutes</option>
              <option value="60">Every hour</option>
            </select>
          </div>

          <div>
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                name="monitoringEnabled"
                checked={formData.monitoringEnabled}
                onChange={handleInputChange}
                className="rounded border-border"
              />
              <span className="text-sm">Enable monitoring</span>
            </label>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              <Bell size={16} className="inline mr-2" />
              Alert Channels
            </label>
            <div className="space-y-2">
              <label className="flex items-center space-x-2">
                <input type="checkbox" defaultChecked className="rounded border-border" />
                <span className="text-sm">Email notifications</span>
              </label>
              <label className="flex items-center space-x-2">
                <input type="checkbox" className="rounded border-border" />
                <span className="text-sm">Slack notifications</span>
              </label>
            </div>
          </div>

          <div className="flex space-x-3 pt-4">
            <button
              type="button"
              onClick={onCancel}
              className="flex-1 px-4 py-2 border border-border rounded-md hover:bg-surface-light transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-primary text-white rounded-md hover:bg-opacity-90 transition-colors"
            >
              Add Website
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddWebsiteForm;