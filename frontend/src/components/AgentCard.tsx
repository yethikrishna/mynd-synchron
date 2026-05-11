import { Bot, Power, PowerOff, Settings } from 'lucide-react'
import { Agent } from '../stores/agentStore'

interface AgentCardProps {
  agent: Agent
  onToggle: () => void
  onSettings: () => void
}

export default function AgentCard({ agent, onToggle, onSettings }: AgentCardProps) {
  const statusColors = {
    connected: 'bg-success-500',
    disconnected: 'bg-secondary-400',
    syncing: 'bg-primary-500 animate-pulse',
  }

  const statusLabels = {
    connected: 'Connected',
    disconnected: 'Disconnected',
    syncing: 'Syncing...',
  }

  return (
    <div className="card p-4 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-primary-50 rounded-xl">
            <Bot className="w-6 h-6 text-primary-600" />
          </div>
          <div>
            <h3 className="font-semibold text-secondary-900">{agent.name}</h3>
            <p className="text-sm text-secondary-500">{agent.platform} • {agent.type}</p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <span className={`w-2 h-2 rounded-full ${statusColors[agent.status]}`}></span>
          <span className="text-xs text-secondary-500">{statusLabels[agent.status]}</span>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-secondary-100">
        <div className="flex items-center justify-between">
          <span className="text-xs text-secondary-500">
            Last active: {new Date(agent.lastActive).toLocaleString()}
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={onToggle}
              className="p-2 hover:bg-secondary-100 rounded-lg transition-colors"
              title={agent.status === 'connected' ? 'Disconnect' : 'Connect'}
            >
              {agent.status === 'connected' ? (
                <PowerOff className="w-4 h-4 text-secondary-500" />
              ) : (
                <Power className="w-4 h-4 text-success-600" />
              )}
            </button>
            <button
              onClick={onSettings}
              className="p-2 hover:bg-secondary-100 rounded-lg transition-colors"
            >
              <Settings className="w-4 h-4 text-secondary-500" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
