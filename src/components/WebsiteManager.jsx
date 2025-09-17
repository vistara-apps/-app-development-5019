import { useState } from 'react';
import { Plus, Search, Filter } from 'lucide-react';
import SiteCard from './SiteCard';
import AddWebsiteForm from './AddWebsiteForm';

const WebsiteManager = () => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [websites, setWebsites] = useState([
    {
      id: 1,
      name: 'E-commerce Store',
      url: 'https://store.example.com',
      status: 'up',
      uptime: '99.9%',
      responseTime: '245ms',
      lastCheck: '2 min ago'
    },
    {
      id: 2,
      name: 'Company Blog',
      url: 'https://blog.company.com',
      status: 'warning',
      uptime: '98.5%',
      responseTime: '1.2s',
      lastCheck: '1 min ago'
    },
    {
      id: 3,
      name: 'API Gateway',
      url: 'https://api.service.com',
      status: 'up',
      uptime: '100%',
      responseTime: '156ms',
      lastCheck: '30s ago'
    },
    {
      id: 4,
      name: 'Landing Page',
      url: 'https://landing.startup.com',
      status: 'up',
      uptime: '99.2%',
      responseTime: '312ms',
      lastCheck: '1 min ago'
    }
  ]);

  const addWebsite = (websiteData) => {
    const newWebsite = {
      id: websites.length + 1,
      ...websiteData,
      status: 'up',
      uptime: '100%',
      responseTime: '200ms',
      lastCheck: 'Just now'
    };
    setWebsites([...websites, newWebsite]);
    setShowAddForm(false);
  };

  const filteredWebsites = websites.filter(website =>
    website.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    website.url.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-semibold">Website Management</h1>
          <p className="text-text-secondary mt-1">Configure and monitor your websites</p>
        </div>
        <button
          onClick={() => setShowAddForm(true)}
          className="flex items-center px-4 py-2 bg-primary text-white rounded-md hover:bg-opacity-90 transition-colors"
        >
          <Plus size={20} className="mr-2" />
          Add Website
        </button>
      </div>

      {/* Search and Filter */}
      <div className="flex space-x-4">
        <div className="flex-1 relative">
          <Search size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary" />
          <input
            type="text"
            placeholder="Search websites..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-surface border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
        <button className="flex items-center px-4 py-2 border border-border rounded-md hover:bg-surface-light transition-colors">
          <Filter size={20} className="mr-2" />
          Filter
        </button>
      </div>

      {/* Website Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredWebsites.map((website) => (
          <SiteCard key={website.id} website={website} variant="detailed" />
        ))}
      </div>

      {/* Add Website Modal */}
      {showAddForm && (
        <AddWebsiteForm
          onSubmit={addWebsite}
          onCancel={() => setShowAddForm(false)}
        />
      )}
    </div>
  );
};

export default WebsiteManager;