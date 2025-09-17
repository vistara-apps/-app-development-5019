import { useState } from 'react';
import { Plus, TrendingUp, AlertCircle, Clock, Globe } from 'lucide-react';
import SiteCard from './SiteCard';
import MetricChart from './MetricChart';
import AddWebsiteForm from './AddWebsiteForm';

const Dashboard = () => {
  const [showAddForm, setShowAddForm] = useState(false);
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

  const overallStats = {
    totalSites: websites.length,
    activeSites: websites.filter(site => site.status === 'up').length,
    averageUptime: '99.5%',
    averageResponse: '534ms'
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-semibold">Dashboard</h1>
          <p className="text-text-secondary mt-1">Monitor your web presence in real-time</p>
        </div>
        <button
          onClick={() => setShowAddForm(true)}
          className="flex items-center px-4 py-2 bg-primary text-white rounded-md hover:bg-opacity-90 transition-colors"
        >
          <Plus size={20} className="mr-2" />
          Add Website
        </button>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm">Total Websites</p>
              <p className="text-2xl font-bold">{overallStats.totalSites}</p>
            </div>
            <Globe className="text-primary" size={24} />
          </div>
        </div>
        
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm">Active Sites</p>
              <p className="text-2xl font-bold text-success">{overallStats.activeSites}</p>
            </div>
            <TrendingUp className="text-success" size={24} />
          </div>
        </div>
        
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm">Avg. Uptime</p>
              <p className="text-2xl font-bold">{overallStats.averageUptime}</p>
            </div>
            <AlertCircle className="text-accent" size={24} />
          </div>
        </div>
        
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm">Avg. Response</p>
              <p className="text-2xl font-bold">{overallStats.averageResponse}</p>
            </div>
            <Clock className="text-warning" size={24} />
          </div>
        </div>
      </div>

      {/* Performance Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="text-lg font-semibold mb-4">Performance Overview</h3>
          <MetricChart type="line" />
        </div>
        
        <div className="card">
          <h3 className="text-lg font-semibold mb-4">Uptime Distribution</h3>
          <MetricChart type="bar" />
        </div>
      </div>

      {/* Website Cards */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold">Monitored Websites</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {websites.map((website) => (
            <SiteCard key={website.id} website={website} variant="overview" />
          ))}
        </div>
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

export default Dashboard;