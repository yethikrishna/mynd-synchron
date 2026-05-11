import { useEffect, useState } from 'react'
import { useSyncStore } from '../stores/syncStore'
import ConflictDiffViewer from '../components/ConflictDiffViewer'
import { AlertTriangle, CheckCircle, Filter } from 'lucide-react'

export default function ConflictResolution() {
  const { conflicts, fetchConflicts, resolveConflict } = useSyncStore()
  const [filter, setFilter] = useState<'all' | 'pending' | 'resolved'>('all')

  useEffect(() => {
    fetchConflicts()
  }, [fetchConflicts])

  const filteredConflicts = conflicts.filter((c) => {
    if (filter === 'all') return true
    return c.status === filter
  })

  const pendingCount = conflicts.filter((c) => c.status === 'pending').length

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-secondary-900">Conflict Resolution</h1>
          <p className="text-secondary-500">Resolve context conflicts across your sync channels</p>
        </div>
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-secondary-500" />
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value as any)}
            className="input w-auto"
          >
            <option value="all">All Conflicts</option>
            <option value="pending">Pending</option>
            <option value="resolved">Resolved</option>
          </select>
        </div>
      </div>

      {pendingCount > 0 && (
        <div className="p-4 bg-warning-50 border border-warning-200 rounded-lg flex items-center gap-3">
          <AlertTriangle className="w-5 h-5 text-warning-600" />
          <div>
            <p className="font-medium text-warning-900">{pendingCount} pending conflicts need attention</p>
            <p className="text-sm text-warning-700">Resolve them to ensure consistent context across agents</p>
          </div>
        </div>
      )}

      <div className="space-y-4">
        {filteredConflicts.length === 0 ? (
          <div className="card p-12 text-center">
            <CheckCircle className="w-12 h-12 text-success-500 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-secondary-900 mb-2">No conflicts found</h3>
            <p className="text-secondary-500">All context is synchronized successfully</p>
          </div>
        ) : (
          filteredConflicts.map((conflict) => (
            <ConflictDiffViewer
              key={conflict.id}
              conflict={conflict}
              onResolve={(resolution) => resolveConflict(conflict.id, resolution)}
            />
          ))
        )}
      </div>
    </div>
  )
}
