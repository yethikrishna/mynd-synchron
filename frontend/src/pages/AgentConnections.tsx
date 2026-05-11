import { useEffect, useState } from 'react'
import { useAgentStore } from '../stores/agentStore'
import AgentCard from '../components/AgentCard'
import { Plus } from 'lucide-react'

export default function AgentConnections() {
  const { agents, fetchAgents, connectAgent, disconnectAgent } = useAgentStore()
  const [showModal, setShowModal] = useState(false)
  const [newAgent, setNewAgent] = useState({ name: '', type: '', platform: '', apiKey: '' })

  useEffect(() => {
    fetchAgents()
  }, [fetchAgents])

  const handleConnect = async () => {
    await connectAgent({
      ...newAgent,
      status: 'connected',
      permissions: ['read', 'write', 'sync'],
    })
    setShowModal(false)
    setNewAgent({ name: '', type: '', platform: '', apiKey: '' })
  }

  const agentTypes = ['LLM', 'Code Assistant', 'Knowledge Base', 'Search Agent']
  const platforms = ['OpenAI', 'Anthropic', 'GitHub', 'Notion', 'Perplexity']

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-secondary-900">Agent Connections</h1>
          <p className="text-secondary-500">Connect and manage your AI agents</p>
        </div>
        <button onClick={() => setShowModal(true)} className="btn-primary">
          <Plus className="w-4 h-4 mr-2" />
          Connect Agent
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {agents.map((agent) => (
          <AgentCard
            key={agent.id}
            agent={agent}
            onToggle={() => agent.status === 'connected' ? disconnectAgent(agent.id) : {}}
            onSettings={() => {}}
          />
        ))}
      </div>

      {/* Connect Agent Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-md">
            <h2 className="text-xl font-bold text-secondary-900 mb-4">Connect New Agent</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-secondary-700 mb-1">Agent Name</label>
                <input
                  type="text"
                  value={newAgent.name}
                  onChange={(e) => setNewAgent({ ...newAgent, name: e.target.value })}
                  className="input"
                  placeholder="My AI Agent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-secondary-700 mb-1">Agent Type</label>
                <select
                  value={newAgent.type}
                  onChange={(e) => setNewAgent({ ...newAgent, type: e.target.value })}
                  className="input"
                >
                  <option value="">Select type...</option>
                  {agentTypes.map((type) => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-secondary-700 mb-1">Platform</label>
                <select
                  value={newAgent.platform}
                  onChange={(e) => setNewAgent({ ...newAgent, platform: e.target.value })}
                  className="input"
                >
                  <option value="">Select platform...</option>
                  {platforms.map((platform) => (
                    <option key={platform} value={platform}>{platform}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-secondary-700 mb-1">API Key</label>
                <input
                  type="password"
                  value={newAgent.apiKey}
                  onChange={(e) => setNewAgent({ ...newAgent, apiKey: e.target.value })}
                  className="input"
                  placeholder="sk-..."
                />
              </div>
            </div>

            <div className="mt-6 flex items-center justify-end gap-3">
              <button onClick={() => setShowModal(false)} className="btn-secondary">
                Cancel
              </button>
              <button onClick={handleConnect} className="btn-primary">
                Connect Agent
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
