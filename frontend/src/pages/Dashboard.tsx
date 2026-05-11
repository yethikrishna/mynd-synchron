import { useState, useEffect } from 'react'
import { 
  Activity as ActivityIcon, 
  CheckCircle, 
  XCircle, 
  Clock, 
  ArrowUpRight,
  RefreshCw
} from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts'

const syncActivityData = [
  { time: '00:00', syncs: 12, conflicts: 0 },
  { time: '04:00', syncs: 8, conflicts: 1 },
  { time: '08:00', syncs: 45, conflicts: 2 },
  { time: '12:00', syncs: 78, conflicts: 0 },
  { time: '16:00', syncs: 92, conflicts: 3 },
  { time: '20:00', syncs: 56, conflicts: 1 },
  { time: 'Now', syncs: 34, conflicts: 0 },
]

const recentSyncs = [
  { id: 1, app: 'Notion → Obsidian', status: 'success', time: '2 min ago', items: 156 },
  { id: 2, app: 'Slack → Discord', status: 'success', time: '5 min ago', items: 42 },
  { id: 3, app: 'Gmail → Todoist', status: 'conflict', time: '12 min ago', items: 8 },
  { id: 4, app: 'GitHub → Linear', status: 'success', time: '18 min ago', items: 23 },
  { id: 5, app: 'Figma → Miro', status: 'success', time: '25 min ago', items: 67 },
]

export function Dashboard() {
  const [stats, setStats] = useState({
    totalSyncs: 12847,
    activeConnections: 12,
    successRate: 98.7,
    conflictsResolved: 156
  })

  const [isRefreshing, setIsRefreshing] = useState(false)

  const handleRefresh = () => {
    setIsRefreshing(true)
    setTimeout(() => setIsRefreshing(false), 1000)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-500 mt-1">Monitor your context synchronization status</p>
        </div>
        <button 
          onClick={handleRefresh}
          className="btn-primary flex items-center space-x-2"
        >
          <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
          <span>Refresh</span>
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Total Syncs</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">{stats.totalSyncs.toLocaleString()}</p>
            </div>
            <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
              <ActivityIcon className="w-6 h-6 text-primary-600" />
            </div>
          </div>
          <div className="mt-4 flex items-center text-sm text-green-600">
            <ArrowUpRight className="w-4 h-4 mr-1" />
            <span>+12.5% from last week</span>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Active Connections</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">{stats.activeConnections}</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
          </div>
          <div className="mt-4 flex items-center text-sm text-green-600">
            <span className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></span>
            <span>All systems operational</span>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Success Rate</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">{stats.successRate}%</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-blue-600" />
            </div>
          </div>
          <div className="mt-4 flex items-center text-sm text-gray-500">
            <span>Excellent performance</span>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Conflicts Resolved</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">{stats.conflictsResolved}</p>
            </div>
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <XCircle className="w-6 h-6 text-yellow-600" />
            </div>
          </div>
          <div className="mt-4 flex items-center text-sm text-green-600">
            <ArrowUpRight className="w-4 h-4 mr-1" />
            <span>Auto-resolution active</span>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Sync Activity</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={syncActivityData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="time" stroke="#94a3b8" fontSize={12} />
                <YAxis stroke="#94a3b8" fontSize={12} />
                <Tooltip />
                <Area type="monotone" dataKey="syncs" stroke="#0ea5e9" fill="#0ea5e9" fillOpacity={0.2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Conflict Resolution</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={syncActivityData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="time" stroke="#94a3b8" fontSize={12} />
                <YAxis stroke="#94a3b8" fontSize={12} />
                <Tooltip />
                <Line type="monotone" dataKey="conflicts" stroke="#f59e0b" strokeWidth={2} dot={{ fill: '#f59e0b' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Recent Syncs */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Synchronizations</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left text-sm text-gray-500 border-b border-gray-100">
                <th className="pb-3 font-medium">Application</th>
                <th className="pb-3 font-medium">Status</th>
                <th className="pb-3 font-medium">Time</th>
                <th className="pb-3 font-medium">Items Synced</th>
              </tr>
            </thead>
            <tbody>
              {recentSyncs.map((sync) => (
                <tr key={sync.id} className="border-b border-gray-50 last:border-0">
                  <td className="py-3">
                    <span className="font-medium text-gray-900">{sync.app}</span>
                  </td>
                  <td className="py-3">
                    <span className={`badge ${sync.status === 'success' ? 'badge-success' : 'badge-warning'}`}>
                      {sync.status === 'success' ? 'Success' : 'Conflict Resolved'}
                    </span>
                  </td>
                  <td className="py-3 text-gray-500 flex items-center">
                    <Clock className="w-4 h-4 mr-1" />
                    {sync.time}
                  </td>
                  <td className="py-3 text-gray-900 font-medium">{sync.items}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
