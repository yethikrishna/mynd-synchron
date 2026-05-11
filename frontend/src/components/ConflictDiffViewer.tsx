import { Check, X, Merge } from 'lucide-react'
import { SyncConflict } from '../stores/syncStore'

interface ConflictDiffViewerProps {
  conflict: SyncConflict
  onResolve: (resolution: 'source' | 'target' | 'merge') => void
}

export default function ConflictDiffViewer({ conflict, onResolve }: ConflictDiffViewerProps) {
  const severityColors = {
    low: 'bg-secondary-100 text-secondary-700',
    medium: 'bg-warning-50 text-warning-700',
    high: 'bg-danger-50 text-danger-700',
    critical: 'bg-danger-100 text-danger-800',
  }

  return (
    <div className="card overflow-hidden">
      <div className="card-header flex items-center justify-between">
        <div>
          <h3 className="font-semibold text-secondary-900">Conflict #{conflict.id}</h3>
          <p className="text-sm text-secondary-500">Type: {conflict.type}</p>
        </div>
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${severityColors[conflict.severity]}`}>
          {conflict.severity.toUpperCase()}
        </span>
      </div>

      <div className="card-body">
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-danger-50 rounded-lg p-4 border border-danger-200">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-3 h-3 bg-danger-500 rounded-full"></div>
              <span className="text-sm font-medium text-danger-700">Source Value</span>
            </div>
            <pre className="text-xs bg-white p-3 rounded border border-danger-200 overflow-x-auto">
              {JSON.stringify(conflict.sourceValue, null, 2)}
            </pre>
          </div>

          <div className="bg-primary-50 rounded-lg p-4 border border-primary-200">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-3 h-3 bg-primary-500 rounded-full"></div>
              <span className="text-sm font-medium text-primary-700">Target Value</span>
            </div>
            <pre className="text-xs bg-white p-3 rounded border border-primary-200 overflow-x-auto">
              {JSON.stringify(conflict.targetValue, null, 2)}
            </pre>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-end gap-2">
          <button
            onClick={() => onResolve('source')}
            className="btn-danger flex items-center gap-2"
          >
            <X className="w-4 h-4" />
            Keep Source
          </button>
          <button
            onClick={() => onResolve('target')}
            className="btn-primary flex items-center gap-2"
          >
            <Check className="w-4 h-4" />
            Keep Target
          </button>
          <button
            onClick={() => onResolve('merge')}
            className="btn-secondary flex items-center gap-2"
          >
            <Merge className="w-4 h-4" />
            Merge Both
          </button>
        </div>
      </div>
    </div>
  )
}
