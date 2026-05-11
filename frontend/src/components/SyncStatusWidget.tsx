import { RefreshCw, CheckCircle, AlertTriangle, PauseCircle } from 'lucide-react'
import { useSyncStore } from '../stores/syncStore'
import { useEffect } from 'react'

export default function SyncStatusWidget() {
  const { channels, fetchChannels } = useSyncStore()

  useEffect(() => {
    fetchChannels()
  }, [fetchChannels])

  const stats = {
    active: channels.filter((c) => c.status === 'active').length,
    paused: channels.filter((c) => c.status === 'paused').length,
    error: channels.filter((c) => c.status === 'error').length,
    totalSyncs: channels.reduce((acc, c) => acc + c.syncCount, 0),
  }

  return (
    <div className="grid grid-cols-4 gap-4">
      <div className="card p-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-success-50 rounded-lg">
            <CheckCircle className="w-5 h-5 text-success-600" />
          </div>
          <div>
            <p className="text-2xl font-bold text-secondary-900">{stats.active}</p>
            <p className="text-sm text-secondary-500">Active Channels</p>
          </div>
        </div>
      </div>

      <div className="card p-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-warning-50 rounded-lg">
            <PauseCircle className="w-5 h-5 text-warning-600" />
          </div>
          <div>
            <p className="text-2xl font-bold text-secondary-900">{stats.paused}</p>
            <p className="text-sm text-secondary-500">Paused</p>
          </div>
        </div>
      </div>

      <div className="card p-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-danger-50 rounded-lg">
            <AlertTriangle className="w-5 h-5 text-danger-600" />
          </div>
          <div>
            <p className="text-2xl font-bold text-secondary-900">{stats.error}</p>
            <p className="text-sm text-secondary-500">With Errors</p>
          </div>
        </div>
      </div>

      <div className="card p-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary-50 rounded-lg">
            <RefreshCw className="w-5 h-5 text-primary-600" />
          </div>
          <div>
            <p className="text-2xl font-bold text-secondary-900">{stats.totalSyncs.toLocaleString()}</p>
            <p className="text-sm text-secondary-500">Total Syncs</p>
          </div>
        </div>
      </div>
    </div>
  )
}
