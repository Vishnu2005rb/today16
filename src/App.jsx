import React, { useState, useEffect } from 'react';
import {
  Activity,
  Cpu,
  HardDrive,
  Users,
  Bell,
  Search,
  Menu,
  Settings,
  ChevronUp,
  ChevronDown,
  RefreshCw,
  Server,
  Zap
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  Cell
} from 'recharts';

const data = [
  { time: '00:00', cpu: 45, mem: 32, network: 12 },
  { time: '04:00', cpu: 52, mem: 35, network: 18 },
  { time: '08:00', cpu: 85, mem: 65, network: 45 },
  { time: '12:00', cpu: 78, mem: 70, network: 52 },
  { time: '16:00', cpu: 92, mem: 82, network: 60 },
  { time: '20:00', cpu: 65, mem: 55, network: 32 },
  { time: '23:59', cpu: 48, mem: 38, network: 20 },
];

const alerts = [
  { id: 1, type: 'critical', message: 'CPU usage exceeded 90% on Server-04', time: '2 mins ago' },
  { id: 2, type: 'warning', message: 'Memory usage high on Server-01', time: '15 mins ago' },
  { id: 3, type: 'info', message: 'System update completed successfully', time: '1 hour ago' },
  { id: 4, type: 'warning', message: 'Slow response time on API-Gateway', time: '3 hours ago' },
];

const StatCard = ({ title, value, change, icon: Icon, trend }) => (
  <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 shadow-lg">
    <div className="flex items-center justify-between mb-4">
      <div className="p-2 bg-blue-500/10 rounded-lg">
        <Icon className="w-6 h-6 text-blue-400" />
      </div>
      <span className={`flex items-center text-sm ${trend === 'up' ? 'text-green-400' : 'text-red-400'}`}>
        {trend === 'up' ? <ChevronUp className="w-4 h-4 mr-1" /> : <ChevronDown className="w-4 h-4 mr-1" />}
        {change}
      </span>
    </div>
    <h3 className="text-gray-400 text-sm font-medium">{title}</h3>
    <p className="text-2xl font-bold mt-1">{value}</p>
  </div>
);

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 flex">
      {/* Sidebar */}
      <aside className={`bg-gray-800 border-r border-gray-700 transition-all duration-300 ${sidebarOpen ? 'w-64' : 'w-20'} hidden md:flex flex-col`}>
        <div className="p-6 flex items-center gap-3">
          <div className="bg-blue-600 p-2 rounded-lg">
            <Activity className="w-6 h-6 text-white" />
          </div>
          {sidebarOpen && <span className="font-bold text-xl tracking-tight">MonitorX</span>}
        </div>

        <nav className="flex-1 px-4 mt-4 space-y-2">
          {[
            { icon: Server, label: 'Overview', active: true },
            { icon: Activity, label: 'Performance' },
            { icon: Bell, label: 'Alerts' },
            { icon: Settings, label: 'Settings' },
          ].map((item, idx) => (
            <button key={idx} className={`w-full flex items-center gap-4 p-3 rounded-lg transition-colors ${item.active ? 'bg-blue-600/10 text-blue-400' : 'text-gray-400 hover:bg-gray-700 hover:text-gray-200'}`}>
              <item.icon className="w-5 h-5" />
              {sidebarOpen && <span className="font-medium">{item.label}</span>}
            </button>
          ))}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        {/* Header */}
        <header className="bg-gray-800/50 backdrop-blur-md border-b border-gray-700 sticky top-0 z-10">
          <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2 hover:bg-gray-700 rounded-lg">
                <Menu className="w-5 h-5" />
              </button>
              <h1 className="text-xl font-semibold hidden sm:block">System Overview</h1>
            </div>

            <div className="flex items-center gap-4">
              <div className="relative hidden md:block">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search servers..."
                  className="bg-gray-900 border border-gray-700 rounded-full py-2 pl-10 pr-4 text-sm focus:outline-none focus:border-blue-500 w-64"
                />
              </div>
              <button className="relative p-2 hover:bg-gray-700 rounded-lg">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full border-2 border-gray-800"></span>
              </button>
              <div className="h-8 w-8 bg-blue-600 rounded-full flex items-center justify-center font-bold">
                JD
              </div>
            </div>
          </div>
        </header>

        <div className="max-w-7xl mx-auto p-4 md:p-8 space-y-8">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            <StatCard title="CPU Load" value="42.5%" change="12.5%" icon={Cpu} trend="up" />
            <StatCard title="Memory Usage" value="8.4 GB" change="2.1%" icon={HardDrive} trend="down" />
            <StatCard title="Active Users" value="1,284" change="4.3%" icon={Users} trend="up" />
            <StatCard title="Avg Latency" value="24ms" change="0.8%" icon={Zap} trend="down" />
          </div>

          {/* Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-gray-800 p-6 rounded-xl border border-gray-700 shadow-lg">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-bold text-lg flex items-center gap-2">
                  <Activity className="w-5 h-5 text-blue-400" />
                  System Performance
                </h3>
                <div className="flex gap-2">
                  <button className="px-3 py-1 bg-gray-700 rounded text-xs">24h</button>
                  <button className="px-3 py-1 bg-blue-600 rounded text-xs text-white">7d</button>
                </div>
              </div>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={data}>
                    <defs>
                      <linearGradient id="colorCpu" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" vertical={false} />
                    <XAxis dataKey="time" stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
                    <Tooltip
                      contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151', borderRadius: '8px' }}
                      itemStyle={{ color: '#fff' }}
                    />
                    <Area
                      type="monotone"
                      dataKey="cpu"
                      stroke="#3b82f6"
                      fillOpacity={1}
                      fill="url(#colorCpu)"
                      strokeWidth={3}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 shadow-lg flex flex-col">
              <h3 className="font-bold text-lg mb-6 flex items-center gap-2">
                <Bell className="w-5 h-5 text-yellow-400" />
                Live Alerts
              </h3>
              <div className="flex-1 space-y-4">
                {alerts.map((alert) => (
                  <div key={alert.id} className="flex gap-4 p-3 rounded-lg bg-gray-900/50 border border-gray-700">
                    <div className={`w-1 h-full rounded-full ${
                      alert.type === 'critical' ? 'bg-red-500' :
                      alert.type === 'warning' ? 'bg-yellow-500' : 'bg-blue-500'
                    }`} />
                    <div className="flex-1">
                      <p className="text-sm font-medium">{alert.message}</p>
                      <p className="text-xs text-gray-500 mt-1">{alert.time}</p>
                    </div>
                  </div>
                ))}
              </div>
              <button className="w-full mt-4 py-2 text-sm text-blue-400 font-medium hover:bg-blue-600/10 rounded-lg transition-colors">
                View All Alerts
              </button>
            </div>
          </div>

          {/* Bottom Table */}
          <div className="bg-gray-800 rounded-xl border border-gray-700 shadow-lg overflow-hidden">
            <div className="p-6 border-b border-gray-700 flex items-center justify-between">
              <h3 className="font-bold text-lg">Server Status</h3>
              <button className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors">
                <RefreshCw className="w-4 h-4" />
                Refresh Data
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-gray-900/50">
                  <tr>
                    <th className="px-6 py-4 text-sm font-medium text-gray-400">Server Name</th>
                    <th className="px-6 py-4 text-sm font-medium text-gray-400">Status</th>
                    <th className="px-6 py-4 text-sm font-medium text-gray-400">Uptime</th>
                    <th className="px-6 py-4 text-sm font-medium text-gray-400">Load</th>
                    <th className="px-6 py-4 text-sm font-medium text-gray-400">Location</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-700">
                  {[
                    { name: 'Server-US-01', status: 'Online', uptime: '12d 4h', load: '12%', loc: 'N. Virginia' },
                    { name: 'Server-EU-01', status: 'Online', uptime: '45d 1h', load: '45%', loc: 'Frankfurt' },
                    { name: 'Server-AS-01', status: 'Warning', uptime: '2d 18h', load: '89%', loc: 'Singapore' },
                    { name: 'Backup-DB-01', status: 'Online', uptime: '128d 10h', load: '5%', loc: 'N. Virginia' },
                  ].map((server, idx) => (
                    <tr key={idx} className="hover:bg-gray-700/30 transition-colors">
                      <td className="px-6 py-4 font-medium">{server.name}</td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          server.status === 'Online' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                        }`}>
                          {server.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-gray-400">{server.uptime}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <div className="w-16 bg-gray-700 rounded-full h-1.5">
                            <div className={`h-1.5 rounded-full ${parseInt(server.load) > 80 ? 'bg-red-500' : 'bg-blue-500'}`} style={{ width: server.load }}></div>
                          </div>
                          <span className="text-sm">{server.load}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-gray-400">{server.loc}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
