import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useSyncStore } from '../stores/syncStore'
import { useAgentStore } from '../stores/agentStore'
import SyncStatusWidget from '../components/SyncStatusWidget'
import ActivityFeed from '../components/ActivityFeed'
import { ArrowRight, RefreshCw, Bot, AlertTriangle } from 'lucide-react'

export default function Dashboard() {
  const { channels, fetchChannels } = useSyncStore()
  const { agents, fetchAgents } = useAgentStore()

  useEffect(() => {
    fetchChannels()
    fetchAgents()
  }, [fetchChannels, fetchAgents])

  const recentChannels = channels.slice(0, 3)
  const recentAgents = agents.slice(0, 3)
  const pendingConflicts = useSyncStore.getState().conflicts.filter(c => c.status === 'pending').length

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-secondary-900">Dashboard</h1>
          <p className="text-secondary-500">Welcome back! Here's what's happening with your sync channels.</p>
        </div>
        <Link to="/sync-channels" className="btn-primary">
          <RefreshCw className="w-4 h-4 mr-2" />
          New Sync Channel
        </Link>
      </div>

      <SyncStatusWidget />

      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2 space-y-6">
          {/* Recent Sync Channels */}
          <div className="card">
            <div className="card-header flex items-center justify-between">
              <h3 className="font-semibold text-secondary-900">Recent Sync Channels</h3>
              <Link to="/sync-channels" className="text-sm text-primary-600 hover:text-primary-700 flex items-center gap-1">
                View all <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="card-body">
              <div className="space-y-3">
                {recentChannels.map((channel) => (
                  <div key={channel.id} className="flex items-center justify-between p-3 bg-secondary-50 rounded-lg">
                    <div>
                      <p className="font-medium text-secondary-900">{channel.name}</p>
                      <p className="text-sm text-secondary-500">{channel.syncCount} syncs</p>
                    </div>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      channel.status === 'active' ? 'bg-success-50 text-success-700' :
                      channel.status === 'paused' ? 'bg-warning-50 text-warning-700' :
                      'bg-danger-50 text-danger-700'
                    }`}>
                      {channel.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Recent Agents */}
          <div className="card">
            <div className="card-header flex items-center justify-between">
              <h3 className="font-semibold text-secondary-900">Connected Agents</h3>
              <Link to="/agent-connections" className="text-sm text-primary-600 hover:text-primary-700 flex items-center gap-1">
                View all <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="card-body">
              <div className="grid grid-cols-3 gap-3">
                {recentAgents.map((agent) => (
                  <div key={agent.id} className="p-3 bg-secondary-50 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <Bot className="w-4 h-4 text-primary-600" />
                      <span className="font-medium text-secondary-900 text-sm">{agent.name}</span>
                    </div>
                    <span className={`inline-block w-2 h-2 rounded-full ${
                      agent.status === 'connected' ? 'bg-success-500' :
                      agent.status === 'syncing' ? 'bg-primary-500 animate-pulse' :
                      'bg-secondary-400'
                    }`}></span>
                    <span className="text-xs text-secondary-500 ml-1">{agent.status}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          {/* Pending Conflicts Alert */}
          {pendingConflicts > 0 && (
            <Link to="/conflicts" className="block">
              <div className="card p-4 bg-warning-50 border-warning-200 hover:bg-warning-100 transition-colors">
                <div className="flex items-center gap-3">
                  <AlertTriangle className="w-6 h-6 text-warning-600" />
                  <div>
                    <p className="font-semibold text-warning-900">{pendingConflicts} Pending Conflicts</p>
                    <p className="text-sm text-warning-700">Click to resolve</p>
                  </div>
                </div>
              </div>
            </Link>
          )}

          <ActivityFeed />
        </div>
      </div>
    </div>
  )
}
