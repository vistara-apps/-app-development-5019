import { ExternalLink, TrendingUp, AlertTriangle, CheckCircle } from 'lucide-react';

const SiteCard = ({ website, variant = 'overview' }) => {
  const getStatusIcon = (status) => {
    switch (status) {
      case 'up':
        return <CheckCircle className="text-success" size={20} />;
      case 'down':
        return <AlertTriangle className="text-danger" size={20} />;
      case 'warning':
        return <AlertTriangle className="text-warning" size={20} />;
      default:
        return <AlertTriangle className="text-text-secondary" size={20} />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'up':
        return 'text-success';
      case 'down':
        return 'text-danger';
      case 'warning':
        return 'text-warning';
      default:
        return 'text-text-secondary';
    }
  };

  return (
    <div className="card hover:bg-surface-light transition-colors">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-1">
            {getStatusIcon(website.status)}
            <h3 className="font-semibold">{website.name}</h3>
          </div>
          <div className="flex items-center space-x-2 text-text-secondary text-sm">
            <span>{website.url}</span>
            <ExternalLink size={14} />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <p className="text-text-secondary text-xs">Uptime</p>
          <p className={`font-semibold ${getStatusColor(website.status)}`}>
            {website.uptime}
          </p>
        </div>
        <div>
          <p className="text-text-secondary text-xs">Response Time</p>
          <p className="font-semibold">{website.responseTime}</p>
        </div>
      </div>

      <div className="flex items-center justify-between text-sm">
        <span className="text-text-secondary">Last check: {website.lastCheck}</span>
        <div className="flex items-center space-x-1">
          <span className={`status-indicator status-${website.status}`}></span>
          <span className={`capitalize ${getStatusColor(website.status)}`}>
            {website.status}
          </span>
        </div>
      </div>

      {variant === 'detailed' && (
        <div className="mt-4 pt-4 border-t border-border">
          <div className="flex items-center space-x-2 text-accent">
            <TrendingUp size={16} />
            <span className="text-sm">View Performance Details</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default SiteCard;