import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const MetricChart = ({ type = 'line' }) => {
  const lineData = [
    { time: '00:00', responseTime: 245, uptime: 100 },
    { time: '04:00', responseTime: 267, uptime: 99.9 },
    { time: '08:00', responseTime: 301, uptime: 99.8 },
    { time: '12:00', responseTime: 189, uptime: 100 },
    { time: '16:00', responseTime: 234, uptime: 99.9 },
    { time: '20:00', responseTime: 278, uptime: 99.7 },
    { time: '24:00', responseTime: 198, uptime: 100 },
  ];

  const barData = [
    { name: 'E-commerce', uptime: 99.9 },
    { name: 'Blog', uptime: 98.5 },
    { name: 'API', uptime: 100 },
    { name: 'Landing', uptime: 99.2 },
  ];

  if (type === 'bar') {
    return (
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={barData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#2a2a2a" />
          <XAxis dataKey="name" stroke="#888" />
          <YAxis stroke="#888" />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: '#1a1a1a', 
              border: '1px solid #333',
              borderRadius: '8px',
              color: '#fff'
            }} 
          />
          <Bar dataKey="uptime" fill="#22c55e" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={200}>
      <LineChart data={lineData}>
        <CartesianGrid strokeDasharray="3 3" stroke="#2a2a2a" />
        <XAxis dataKey="time" stroke="#888" />
        <YAxis stroke="#888" />
        <Tooltip 
          contentStyle={{ 
            backgroundColor: '#1a1a1a', 
            border: '1px solid #333',
            borderRadius: '8px',
            color: '#fff'
          }} 
        />
        <Line 
          type="monotone" 
          dataKey="responseTime" 
          stroke="#3b82f6" 
          strokeWidth={2}
          dot={{ fill: '#3b82f6', strokeWidth: 2, r: 4 }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
};

export default MetricChart;