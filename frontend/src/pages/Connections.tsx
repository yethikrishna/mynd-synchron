import { useState } from 'react'
import { Plus, Trash2, Edit, Power, PowerOff, Link2 } from 'lucide-react'

const initialConnections = [
  { id: 1, name: 'Notion Workspace', app: 'Notion', status: 'active', lastSync: '2 min ago', icon: '📝' },
  { id: 2, name: 'Obsidian Vault', app: 'Obsidian', status: 'active', lastSync: '2 min ago', icon: '💎' },
  { id: 3, name: 'Slack Workspace', app: 'Slack', status: 'active', lastSync: '5 min ago', icon: '💬' },
  { id: 4, name: 'Discord Server', app: 'Discord', status: 'paused', lastSync: '1 hour ago', icon: '🎮' },
  { id: 5, name: 'Gmail Account', app: 'Gmail', status: 'active', lastSync: '8 min ago', icon: '📧' },
  { id: 6, name: 'GitHub Profile', app: 'GitHub', status: 'active', lastSync: '12 min ago', icon: '🐙' },
]

export function Connections() {
  const [connections, setConnections] = useState(initialConnections)
  const [showAddModal, setShowAddModal] = useState(false)

  const toggleConnection = (id: number) => {
    setConnections(connections.map(conn => 
      conn.id === id 
        ? { ...conn, status: conn.status === 'active' ? 'paused' : 'active' }
        : conn
    ))
  }

  const deleteConnection = (id: number) => {
    setConnections(connections.filter(conn => conn.id !== id))
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Connection Management</h1>
          <p className="text-gray-500 mt-1">Manage your application connections</p>
        </div>
        <button 
          onClick={() => setShowAddModal(true)}
          className="btn-primary flex items-center space-x-2"
        >
          <Plus className="w-4 h-4" />
          <span>Add Connection</span>
        </button>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="card">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <Power className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Active Connections</p>
              <p className="text-xl font-bold text-gray-900">
                {connections.filter(c => c.status === 'active').length}
              </p>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
              <PowerOff className="w-5 h-5 text-yellow-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Paused Connections</p>
              <p className="text-xl font-bold text-gray-900">
                {connections.filter(c => c.status === 'paused').length}
              </p>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
              <Link2 className="w-5 h-5 text-primary-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Total Connections</p>
              <p className="text-xl font-bold text-gray-900">{connections.length}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Connections Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {connections.map((connection) => (
          <div key={connection.id} className="card hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between">
              <div className="flex items-center space-x-3">
                <span className="text-3xl">{connection.icon}</span>
                <div>
                  <h3 className="font-semibold text-gray-900">{connection.name}</h3>
                  <p className="text-sm text-gray-500">{connection.app}</p>
                </div>
              </div>
              <span className={`badge ${connection.status === 'active' ? 'badge-success' : 'badge-warning'}`}>
                {connection.status === 'active' ? 'Active' : 'Paused'}
              </span>
            </div>
            
            <div className="mt-4 pt-4 border-t border-gray-100">
              <p className="text-sm text-gray-500">Last sync: {connection.lastSync}</p>
            </div>

            <div className="mt-4 flex items-center justify-end space-x-2">
              <button 
                onClick={() => toggleConnection(connection.id)}
                className={`p-2 rounded-lg transition-colors ${
                  connection.status === 'active' 
                    ? 'bg-yellow-100 text-yellow-600 hover:bg-yellow-200' 
                    : 'bg-green-100 text-green-600 hover:bg-green-200'
                }`}
                title={connection.status === 'active' ? 'Pause' : 'Activate'}
              >
                {connection.status === 'active' ? <PowerOff className="w-4 h-4" /> : <Power className="w-4 h-4" />}
              </button>
              <button className="p-2 rounded-lg bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors">
                <Edit className="w-4 h-4" />
              </button>
              <button 
                onClick={() => deleteConnection(connection.id)}
                className="p-2 rounded-lg bg-red-100 text-red-600 hover:bg-red-200 transition-colors"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add Connection Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-md">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Add New Connection</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Application</label>
                <select className="input">
                  <option>Select application...</option>
                  <option>Notion</option>
                  <option>Obsidian</option>
                  <option>Slack</option>
                  <option>Discord</option>
                  <option>Gmail</option>
                  <option>GitHub</option>
                  <option>Linear</option>
                  <option>Figma</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Connection Name</label>
                <input type="text" className="input" placeholder="My Workspace" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">API Key</label>
                <input type="password" className="input" placeholder="Enter API key" />
              </div>
            </div>
            <div className="mt-6 flex justify-end space-x-3">
              <button 
                onClick={() => setShowAddModal(false)}
                className="btn-secondary"
              >
                Cancel
              </button>
              <button className="btn-primary">Connect</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
