import { useEffect, useState } from 'react'
import { useSyncStore } from '../stores/syncStore'
import { Plus, Play, Pause, Trash2, RefreshCw } from 'lucide-react'

export default function SyncChannels() {
  const { channels, fetchChannels, createChannel, toggleChannel } = useSyncStore()
  const [showModal, setShowModal] = useState(false)
  const [newChannelName, setNewChannelName] = useState('')
  const [selectedApps, setSelectedApps] = useState<string[]>([])

  useEffect(() => {
    fetchChannels()
  }, [fetchChannels])

  const handleCreate = async () => {
    await createChannel(newChannelName, selectedApps)
    setShowModal(false)
    setNewChannelName('')
    setSelectedApps([])
  }

  const availableApps = ['OpenAI', 'Claude', 'Notion', 'GitHub Copilot', 'Cursor', 'VS Code', 'Perplexity']

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-secondary-900">Sync Channels</h1>
          <p className="text-secondary-500">Manage your context synchronization channels</p>
        </div>
        <button onClick={() => setShowModal(true)} className="btn-primary">
          <Plus className="w-4 h-4 mr-2" />
          New Channel
        </button>
      </div>

      <div className="card">
        <div className="card-body">
          <div className="space-y-4">
            {channels.map((channel) => (
              <div key={channel.id} className="flex items-center justify-between p-4 bg-secondary-50 rounded-lg hover:bg-secondary-100 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-primary-50 rounded-xl">
                    <RefreshCw className="w-6 h-6 text-primary-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-secondary-900">{channel.name}</h3>
                    <p className="text-sm text-secondary-500">
                      {channel.applications.join(' • ')} • {channel.syncCount} syncs
                    </p>
                    <p className="text-xs text-secondary-400">
                      Last sync: {new Date(channel.lastSync).toLocaleString()}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    channel.status === 'active' ? 'bg-success-50 text-success-700' :
                    channel.status === 'paused' ? 'bg-warning-50 text-warning-700' :
                    'bg-danger-50 text-danger-700'
                  }`}>
                    {channel.status}
                  </span>
                  <button
                    onClick={() => toggleChannel(channel.id)}
                    className="p-2 hover:bg-white rounded-lg transition-colors"
                  >
                    {channel.status === 'active' ? (
                      <Pause className="w-4 h-4 text-secondary-500" />
                    ) : (
                      <Play className="w-4 h-4 text-success-600" />
                    )}
                  </button>
                  <button className="p-2 hover:bg-white rounded-lg transition-colors">
                    <Trash2 className="w-4 h-4 text-danger-500" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Create Channel Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-md">
            <h2 className="text-xl font-bold text-secondary-900 mb-4">Create Sync Channel</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-secondary-700 mb-1">Channel Name</label>
                <input
                  type="text"
                  value={newChannelName}
                  onChange={(e) => setNewChannelName(e.target.value)}
                  className="input"
                  placeholder="Production Context Sync"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-secondary-700 mb-2">Select Applications</label>
                <div className="grid grid-cols-2 gap-2">
                  {availableApps.map((app) => (
                    <button
                      key={app}
                      onClick={() => setSelectedApps(prev => 
                        prev.includes(app) ? prev.filter(a => a !== app) : [...prev, app]
                      )}
                      className={`p-2 rounded-lg text-sm border transition-colors ${
                        selectedApps.includes(app)
                          ? 'border-primary-500 bg-primary-50 text-primary-700'
                          : 'border-secondary-200 hover:border-secondary-300'
                      }`}
                    >
                      {app}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-end gap-3">
              <button onClick={() => setShowModal(false)} className="btn-secondary">
                Cancel
              </button>
              <button onClick={handleCreate} className="btn-primary">
                Create Channel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
