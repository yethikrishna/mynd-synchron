import { useState } from 'react'
import { History, Download, Filter, Search, Eye, CheckCircle, AlertTriangle, XCircle } from 'lucide-react'

const syncHistoryData = [
  { id: 1, apps: 'Notion → Obsidian', status: 'success', startTime: '2026-05-11 14:32:00', duration: '2.3s', items: 156, conflicts: 0 },
  { id: 2, apps: 'Slack → Discord', status: 'success', startTime: '2026-05-11 14:28:00', duration: '1.8s', items: 42, conflicts: 0 },
  { id: 3, apps: 'Gmail → Todoist', status: 'conflict', startTime: '2026-05-11 14:22:00', duration: '5.1s', items: 8, conflicts: 2 },
  { id: 4, apps: 'GitHub → Linear', status: 'success', startTime: '2026-05-11 14:15:00', duration: '3.2s', items: 23, conflicts: 0 },
  { id: 5, apps: 'Figma → Miro', status: 'success', startTime: '2026-05-11 14:08:00', duration: '4.5s', items: 67, conflicts: 0 },
  { id: 6, apps: 'Notion → Obsidian', status: 'failed', startTime: '2026-05-11 13:55:00', duration: '0.8s', items: 0, conflicts: 0 },
  { id: 7, apps: 'Slack → Discord', status: 'success', startTime: '2026-05-11 13:45:00', duration: '2.1s', items: 38, conflicts: 0 },
  { id: 8, apps: 'Gmail → Todoist', status: 'success', startTime: '2026-05-11 13:30:00', duration: '1.9s', items: 15, conflicts: 0 },
  { id: 9, apps: 'GitHub → Linear', status: 'conflict', startTime: '2026-05-11 13:15:00', duration: '6.2s', items: 12, conflicts: 1 },
  { id: 10, apps: 'Notion → Obsidian', status: 'success', startTime: '2026-05-11 13:00:00', duration: '2.8s', items: 89, conflicts: 0 },
]

export function SyncHistory() {
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')

  const filteredHistory = syncHistoryData.filter(item => {
    const matchesSearch = item.apps.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || item.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'success': return <CheckCircle className="w-5 h-5 text-green-500" />
      case 'conflict': return <AlertTriangle className="w-5 h-5 text-yellow-500" />
      case 'failed': return <XCircle className="w-5 h-5 text-red-500" />
      default: return null
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'success': return 'badge-success'
      case 'conflict': return 'badge-warning'
      case 'failed': return 'badge-error'
      default: return 'badge-info'
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Sync History & Logs</h1>
          <p className="text-gray-500 mt-1">View detailed synchronization history and logs</p>
        </div>
        <button className="btn-secondary flex items-center space-x-2">
          <Download className="w-4 h-4" />
          <span>Export Logs</span>
        </button>
      </div>

      {/* Filters */}
      <div className="card">
        <div className="flex flex-col md:flex-row md:items-center space-y-4 md:space-y-0 md:space-x-4">
          <div className="flex-1 relative">
            <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search sync history..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input pl-10"
            />
          </div>
          <div className="flex items-center space-x-2">
            <Filter className="w-5 h-5 text-gray-400" />
            <select 
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="input w-40"
            >
              <option value="all">All Status</option>
              <option value="success">Success</option>
              <option value="conflict">Conflict</option>
              <option value="failed">Failed</option>
            </select>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="card">
          <div className="flex items-center space-x-3">
            <History className="w-8 h-8 text-primary-600" />
            <div>
              <p className="text-2xl font-bold text-gray-900">{syncHistoryData.length}</p>
              <p className="text-sm text-gray-500">Total Syncs</p>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="flex items-center space-x-3">
            <CheckCircle className="w-8 h-8 text-green-600" />
            <div>
              <p className="text-2xl font-bold text-gray-900">
                {syncHistoryData.filter(s => s.status === 'success').length}
              </p>
              <p className="text-sm text-gray-500">Successful</p>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="flex items-center space-x-3">
            <AlertTriangle className="w-8 h-8 text-yellow-600" />
            <div>
              <p className="text-2xl font-bold text-gray-900">
                {syncHistoryData.filter(s => s.status === 'conflict').length}
              </p>
              <p className="text-sm text-gray-500">Conflicts</p>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="flex items-center space-x-3">
            <XCircle className="w-8 h-8 text-red-600" />
            <div>
              <p className="text-2xl font-bold text-gray-900">
                {syncHistoryData.filter(s => s.status === 'failed').length}
              </p>
              <p className="text-sm text-gray-500">Failed</p>
            </div>
          </div>
        </div>
      </div>

      {/* History Table */}
      <div className="card">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left text-sm text-gray-500 border-b border-gray-100">
                <th className="pb-3 font-medium">Status</th>
                <th className="pb-3 font-medium">Applications</th>
                <th className="pb-3 font-medium">Start Time</th>
                <th className="pb-3 font-medium">Duration</th>
                <th className="pb-3 font-medium">Items</th>
                <th className="pb-3 font-medium">Conflicts</th>
                <th className="pb-3 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredHistory.map((sync) => (
                <tr key={sync.id} className="border-b border-gray-50 last:border-0">
                  <td className="py-3">
                    <div className="flex items-center space-x-2">
                      {getStatusIcon(sync.status)}
                      <span className={`badge ${getStatusBadge(sync.status)}`}>
                        {sync.status.charAt(0).toUpperCase() + sync.status.slice(1)}
                      </span>
                    </div>
                  </td>
                  <td className="py-3 font-medium text-gray-900">{sync.apps}</td>
                  <td className="py-3 text-gray-600">{sync.startTime}</td>
                  <td className="py-3 text-gray-600">{sync.duration}</td>
                  <td className="py-3 text-gray-900 font-medium">{sync.items}</td>
                  <td className="py-3">
                    <span className={sync.conflicts > 0 ? 'text-yellow-600 font-medium' : 'text-gray-600'}>
                      {sync.conflicts}
                    </span>
                  </td>
                  <td className="py-3">
                    <button className="p-2 rounded-lg bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors">
                      <Eye className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
