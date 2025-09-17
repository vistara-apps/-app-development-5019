import { 
  LayoutDashboard, 
  Globe, 
  AlertTriangle, 
  BarChart3, 
  Settings, 
  User,
  Bell
} from 'lucide-react';

const Sidebar = ({ activeView, setActiveView }) => {
  const menuItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { id: 'websites', icon: Globe, label: 'Websites' },
    { id: 'alerts', icon: AlertTriangle, label: 'Alerts' },
    { id: 'analytics', icon: BarChart3, label: 'Analytics' },
    { id: 'settings', icon: Settings, label: 'Settings' },
  ];

  return (
    <div className="w-64 bg-surface border-r border-border flex flex-col">
      {/* Header */}
      <div className="p-6 border-b border-border">
        <h1 className="text-xl font-bold text-primary">StreamSecure Pro</h1>
        <p className="text-sm text-text-secondary mt-1">Performance Monitoring</p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {menuItems.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => setActiveView(item.id)}
                className={`w-full flex items-center px-3 py-2 rounded-md text-left transition-colors ${
                  activeView === item.id
                    ? 'bg-primary text-white'
                    : 'text-text-secondary hover:text-text-primary hover:bg-surface-light'
                }`}
              >
                <item.icon size={20} className="mr-3" />
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {/* User Section */}
      <div className="p-4 border-t border-border">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
            <User size={16} />
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium">John Doe</p>
            <p className="text-xs text-text-secondary">Pro Plan</p>
          </div>
          <Bell size={16} className="text-text-secondary" />
        </div>
      </div>
    </div>
  );
};

export default Sidebar;