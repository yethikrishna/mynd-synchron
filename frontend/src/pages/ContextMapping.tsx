import { useState } from 'react'
import { GitBranch, Plus, ArrowRightLeft, Save, Trash2 } from 'lucide-react'

const initialMappings = [
  { id: 1, source: 'Notion', sourceField: 'Tasks', target: 'Obsidian', targetField: 'Todo Notes', direction: 'bidirectional' },
  { id: 2, source: 'Slack', sourceField: 'Messages', target: 'Discord', targetField: 'Channel Posts', direction: 'source_to_target' },
  { id: 3, source: 'Gmail', sourceField: 'Labels', target: 'Todoist', targetField: 'Projects', direction: 'source_to_target' },
  { id: 4, source: 'GitHub', sourceField: 'Issues', target: 'Linear', targetField: 'Tickets', direction: 'bidirectional' },
]

const availableFields = {
  Notion: ['Pages', 'Databases', 'Tasks', 'Comments', 'Properties'],
  Obsidian: ['Notes', 'Tags', 'Links', 'Metadata', 'Todo Notes'],
  Slack: ['Messages', 'Channels', 'Users', 'Reactions', 'Threads'],
  Discord: ['Messages', 'Channels', 'Users', 'Roles', 'Channel Posts'],
  Gmail: ['Emails', 'Labels', 'Threads', 'Attachments'],
  Todoist: ['Tasks', 'Projects', 'Labels', 'Comments', 'Due Dates'],
  GitHub: ['Issues', 'PRs', 'Commits', 'Discussions', 'Projects'],
  Linear: ['Tickets', 'Projects', 'States', 'Assignees', 'Cycles'],
}

export function ContextMapping() {
  const [mappings, setMappings] = useState(initialMappings)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [showAddModal, setShowAddModal] = useState(false)

  const deleteMapping = (id: number) => {
    setMappings(mappings.filter(m => m.id !== id))
  }

  const getDirectionLabel = (direction: string) => {
    switch (direction) {
      case 'bidirectional': return '↔ Both Ways'
      case 'source_to_target': return '→ Source → Target'
      case 'target_to_source': return '← Target → Source'
      default: return direction
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Context Mapping</h1>
          <p className="text-gray-500 mt-1">Define how data fields map between applications</p>
        </div>
        <button 
          onClick={() => setShowAddModal(true)}
          className="btn-primary flex items-center space-x-2"
        >
          <Plus className="w-4 h-4" />
          <span>Add Mapping</span>
        </button>
      </div>

      {/* Info Card */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <GitBranch className="w-5 h-5 text-blue-600 mt-0.5" />
          <div>
            <h4 className="font-medium text-blue-900">About Context Mapping</h4>
            <p className="text-sm text-blue-700 mt-1">
              Context mappings define how data flows between your connected applications. 
              You can configure bidirectional sync or one-way data flow for each field mapping.
            </p>
          </div>
        </div>
      </div>

      {/* Mappings List */}
      <div className="card">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left text-sm text-gray-500 border-b border-gray-100">
                <th className="pb-3 font-medium">Source</th>
                <th className="pb-3 font-medium"></th>
                <th className="pb-3 font-medium">Target</th>
                <th className="pb-3 font-medium">Sync Direction</th>
                <th className="pb-3 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {mappings.map((mapping) => (
                <tr key={mapping.id} className="border-b border-gray-50 last:border-0">
                  <td className="py-4">
                    <div>
                      <span className="font-medium text-gray-900">{mapping.source}</span>
                      <span className="text-gray-400 mx-2">•</span>
                      <span className="text-gray-600">{mapping.sourceField}</span>
                    </div>
                  </td>
                  <td className="py-4">
                    <div className="flex items-center justify-center">
                      <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                        <ArrowRightLeft className="w-4 h-4 text-gray-500" />
                      </div>
                    </div>
                  </td>
                  <td className="py-4">
                    <div>
                      <span className="font-medium text-gray-900">{mapping.target}</span>
                      <span className="text-gray-400 mx-2">•</span>
                      <span className="text-gray-600">{mapping.targetField}</span>
                    </div>
                  </td>
                  <td className="py-4">
                    <span className="badge badge-info">
                      {getDirectionLabel(mapping.direction)}
                    </span>
                  </td>
                  <td className="py-4">
                    <div className="flex items-center space-x-2">
                      <button 
                        onClick={() => setEditingId(mapping.id)}
                        className="p-2 rounded-lg bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors"
                      >
                        <Save className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => deleteMapping(mapping.id)}
                        className="p-2 rounded-lg bg-red-100 text-red-600 hover:bg-red-200 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mapping Visualization */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Mapping Visualization</h3>
        <div className="flex items-center justify-center py-8">
          <div className="flex items-center space-x-8">
            {['Notion', 'Slack', 'Gmail', 'GitHub'].map((app, idx) => (
              <div key={app} className="flex items-center">
                <div className="w-20 h-20 bg-gradient-to-br from-primary-100 to-primary-200 rounded-xl flex items-center justify-center">
                  <span className="text-sm font-semibold text-primary-700">{app}</span>
                </div>
                {idx < 3 && (
                  <div className="mx-4 text-primary-400">
                    <GitBranch className="w-6 h-6" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
        <p className="text-center text-sm text-gray-500">
          {mappings.length} active mappings connecting {Object.keys(availableFields).length} applications
        </p>
      </div>
    </div>
  )
}
