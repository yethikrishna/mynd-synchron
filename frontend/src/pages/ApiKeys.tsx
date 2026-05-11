import { useState } from 'react'
import { Key, Plus, Copy, Trash2, Eye, EyeOff, RefreshCw } from 'lucide-react'

const initialKeys = [
  { id: 1, name: 'Production API Key', key: 'sk_live_xxxxxxxxxxxxxxxxxxxx', created: '2026-04-15', lastUsed: '2 min ago', status: 'active' },
  { id: 2, name: 'Development API Key', key: 'sk_test_xxxxxxxxxxxxxxxxxxxx', created: '2026-04-10', lastUsed: '1 hour ago', status: 'active' },
  { id: 3, name: 'Legacy API Key', key: 'sk_old_xxxxxxxxxxxxxxxxxxxx', created: '2026-03-20', lastUsed: 'Never', status: 'revoked' },
]

export function ApiKeys() {
  const [apiKeys, setApiKeys] = useState(initialKeys)
  const [revealedKeys, setRevealedKeys] = useState<number[]>([])
  const [showAddModal, setShowAddModal] = useState(false)
  const [copiedId, setCopiedId] = useState<number | null>(null)

  const toggleKeyVisibility = (id: number) => {
    setRevealedKeys(prev => 
      prev.includes(id) ? prev.filter(k => k !== id) : [...prev, id]
    )
  }

  const copyKey = (id: number, key: string) => {
    navigator.clipboard?.writeText(key)
    setCopiedId(id)
    setTimeout(() => setCopiedId(null), 2000)
  }

  const revokeKey = (id: number) => {
    setApiKeys(apiKeys.map(k => 
      k.id === id ? { ...k, status: 'revoked' } : k
    ))
  }

  const maskKey = (key: string) => {
    return key.substring(0, 7) + '••••••••••••••••'
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">API Keys Management</h1>
          <p className="text-gray-500 mt-1">Manage your API keys for programmatic access</p>
        </div>
        <button 
          onClick={() => setShowAddModal(true)}
          className="btn-primary flex items-center space-x-2"
        >
          <Plus className="w-4 h-4" />
          <span>Create New Key</span>
        </button>
      </div>

      {/* Warning Card */}
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <Key className="w-5 h-5 text-yellow-600 mt-0.5" />
          <div>
            <h4 className="font-medium text-yellow-900">Keep your API keys secure</h4>
            <p className="text-sm text-yellow-700 mt-1">
              Your API keys carry many privileges, so be sure to keep them secure. Do not share your secret API keys in publicly accessible areas such as GitHub, client-side code, and so forth.
            </p>
          </div>
        </div>
      </div>

      {/* API Keys List */}
      <div className="card">
        <div className="space-y-4">
          {apiKeys.map((apiKey) => (
            <div 
              key={apiKey.id} 
              className={`p-4 rounded-lg border ${
                apiKey.status === 'active' ? 'border-gray-200' : 'border-gray-100 bg-gray-50 opacity-60'
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3">
                    <h4 className="font-medium text-gray-900">{apiKey.name}</h4>
                    <span className={`badge ${apiKey.status === 'active' ? 'badge-success' : 'badge-error'}`}>
                      {apiKey.status === 'active' ? 'Active' : 'Revoked'}
                    </span>
                  </div>
                  <div className="mt-2 flex items-center space-x-2">
                    <code className="text-sm bg-gray-100 px-2 py-1 rounded font-mono">
                      {revealedKeys.includes(apiKey.id) ? apiKey.key : maskKey(apiKey.key)}
                    </code>
                    <button 
                      onClick={() => toggleKeyVisibility(apiKey.id)}
                      className="p-1.5 rounded hover:bg-gray-100 text-gray-500"
                      title={revealedKeys.includes(apiKey.id) ? 'Hide' : 'Reveal'}
                    >
                      {revealedKeys.includes(apiKey.id) ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                    <button 
                      onClick={() => copyKey(apiKey.id, apiKey.key)}
                      className="p-1.5 rounded hover:bg-gray-100 text-gray-500"
                      title="Copy"
                    >
                      {copiedId === apiKey.id ? '✓' : <Copy className="w-4 h-4" />}
                    </button>
                  </div>
                  <div className="mt-2 flex items-center space-x-4 text-sm text-gray-500">
                    <span>Created: {apiKey.created}</span>
                    <span>Last used: {apiKey.lastUsed}</span>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  {apiKey.status === 'active' && (
                    <>
                      <button className="p-2 rounded-lg bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors" title="Rotate">
                        <RefreshCw className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => revokeKey(apiKey.id)}
                        className="p-2 rounded-lg bg-red-100 text-red-600 hover:bg-red-200 transition-colors"
                        title="Revoke"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Create Key Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-md">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Create New API Key</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Key Name</label>
                <input type="text" className="input" placeholder="e.g., Production Server" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Permissions</label>
                <div className="space-y-2">
                  <label className="flex items-center space-x-2">
                    <input type="checkbox" defaultChecked className="rounded" />
                    <span className="text-sm text-gray-700">Read access</span>
                  </label>
                  <label className="flex items-center space-x-2">
                    <input type="checkbox" defaultChecked className="rounded" />
                    <span className="text-sm text-gray-700">Write access</span>
                  </label>
                  <label className="flex items-center space-x-2">
                    <input type="checkbox" className="rounded" />
                    <span className="text-sm text-gray-700">Admin access</span>
                  </label>
                </div>
              </div>
            </div>
            <div className="mt-6 flex justify-end space-x-3">
              <button 
                onClick={() => setShowAddModal(false)}
                className="btn-secondary"
              >
                Cancel
              </button>
              <button className="btn-primary">Create Key</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
