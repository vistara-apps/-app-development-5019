import { useState } from 'react';
import { AlertTriangle, CheckCircle, Clock, Bell } from 'lucide-react';

const AlertsCenter = () => {
  const [alerts] = useState([
    {
      id: 1,
      type: 'downtime',
      website: 'Company Blog',
      message: 'Website is down - HTTP 500 error',
      timestamp: '2 minutes ago',
      status: 'active',
      severity: 'high'
    },
    {
      id: 2,
      type: 'performance',
      website: 'E-commerce Store',
      message: 'Page load time increased to 3.2s (threshold: 2s)',
      timestamp: '15 minutes ago',
      status: 'resolved',
      severity: 'medium'
    },
    {
      id: 3,
      type: 'ssl',
      website: 'API Gateway',
      message: 'SSL certificate expires in 7 days',
      timestamp: '1 hour ago',
      status: 'acknowledged',
      severity: 'low'
    },
    {
      id: 4,
      type: 'performance',
      website: 'Landing Page',
      message: 'Response time spike detected (1.8s)',
      timestamp: '2 hours ago',
      status: 'resolved',
      severity: 'medium'
    }
  ]);

  const getAlertIcon = (type, status) => {
    if (status === 'resolved') {
      return <CheckCircle className="text-success" size={20} />;
    }
    
    switch (type) {
      case 'downtime':
        return <AlertTriangle className="text-danger" size={20} />;
      case 'performance':
        return <Clock className="text-warning" size={20} />;
      case 'ssl':
        return <Bell className="text-accent" size={20} />;
      default:
        return <AlertTriangle className="text-warning" size={20} />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'text-danger';
      case 'resolved':
        return 'text-success';
      case 'acknowledged':
        return 'text-warning';
      default:
        return 'text-text-secondary';
    }
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'high':
        return 'bg-danger';
      case 'medium':
        return 'bg-warning';
      case 'low':
        return 'bg-accent';
      default:
        return 'bg-text-secondary';
    }
  };

  const activeAlerts = alerts.filter(alert => alert.status === 'active');
  const resolvedAlerts = alerts.filter(alert => alert.status !== 'active');

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-semibold">Alerts Center</h1>
          <p className="text-text-secondary mt-1">Monitor and manage system alerts</p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="text-sm">
            <span className="text-danger font-semibold">{activeAlerts.length}</span>
            <span className="text-text-secondary ml-1">active alerts</span>
          </div>
        </div>
      </div>

      {/* Alert Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm">Active Alerts</p>
              <p className="text-2xl font-bold text-danger">{activeAlerts.length}</p>
            </div>
            <AlertTriangle className="text-danger" size={24} />
          </div>
        </div>
        
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm">Resolved Today</p>
              <p className="text-2xl font-bold text-success">12</p>
            </div>
            <CheckCircle className="text-success" size={24} />
          </div>
        </div>
        
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm">Response Time</p>
              <p className="text-2xl font-bold">2.3min</p>
            </div>
            <Clock className="text-accent" size={24} />
          </div>
        </div>
      </div>

      {/* Active Alerts */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold">Active Alerts</h2>
        {activeAlerts.length > 0 ? (
          <div className="space-y-3">
            {activeAlerts.map((alert) => (
              <div key={alert.id} className="card hover:bg-surface-light transition-colors">
                <div className="flex items-start space-x-4">
                  {getAlertIcon(alert.type, alert.status)}
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <h3 className="font-semibold">{alert.website}</h3>
                      <span className={`px-2 py-1 rounded-full text-xs ${getSeverityColor(alert.severity)} bg-opacity-20`}>
                        {alert.severity}
                      </span>
                    </div>
                    <p className="text-text-secondary text-sm mb-2">{alert.message}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-text-secondary">{alert.timestamp}</span>
                      <div className="flex space-x-2">
                        <button className="px-3 py-1 text-xs bg-warning bg-opacity-20 text-warning rounded">
                          Acknowledge
                        </button>
                        <button className="px-3 py-1 text-xs bg-success bg-opacity-20 text-success rounded">
                          Resolve
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="card text-center py-8">
            <CheckCircle className="mx-auto text-success mb-4" size={48} />
            <h3 className="text-lg font-semibold mb-2">No Active Alerts</h3>
            <p className="text-text-secondary">All your websites are running smoothly!</p>
          </div>
        )}
      </div>

      {/* Recent Activity */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold">Recent Activity</h2>
        <div className="space-y-3">
          {resolvedAlerts.map((alert) => (
            <div key={alert.id} className="card opacity-75">
              <div className="flex items-start space-x-4">
                {getAlertIcon(alert.type, alert.status)}
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <h3 className="font-semibold">{alert.website}</h3>
                    <span className={`px-2 py-1 rounded-full text-xs ${getStatusColor(alert.status)}`}>
                      {alert.status}
                    </span>
                  </div>
                  <p className="text-text-secondary text-sm mb-2">{alert.message}</p>
                  <span className="text-xs text-text-secondary">{alert.timestamp}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AlertsCenter;