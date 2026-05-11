import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface Agent {
  id: string
  name: string
  type: string
  status: 'connected' | 'disconnected' | 'syncing'
  lastActive: string
  platform: string
  apiKey?: string
  permissions: string[]
}

interface AgentState {
  agents: Agent[]
  isLoading: boolean
  fetchAgents: () => Promise<void>
  connectAgent: (agent: Omit<Agent, 'id' | 'lastActive'>) => Promise<void>
  disconnectAgent: (agentId: string) => Promise<void>
  updateAgent: (agentId: string, data: Partial<Agent>) => Promise<void>
}

export const useAgentStore = create<AgentState>()(
  persist(
    (set) => ({
      agents: [],
      isLoading: false,

      fetchAgents: async () => {
        set({ isLoading: true })
        await new Promise((r) => setTimeout(r, 500))
        set({
          agents: [
            {
              id: '1',
              name: 'OpenAI GPT-4',
              type: 'LLM',
              status: 'connected',
              lastActive: new Date().toISOString(),
              platform: 'OpenAI',
              permissions: ['read', 'write', 'sync'],
            },
            {
              id: '2',
              name: 'Anthropic Claude',
              type: 'LLM',
              status: 'connected',
              lastActive: new Date().toISOString(),
              platform: 'Anthropic',
              permissions: ['read', 'write', 'sync'],
            },
            {
              id: '3',
              name: 'GitHub Copilot',
              type: 'Code Assistant',
              status: 'syncing',
              lastActive: new Date(Date.now() - 300000).toISOString(),
              platform: 'GitHub',
              permissions: ['read', 'sync'],
            },
            {
              id: '4',
              name: 'Notion AI',
              type: 'Knowledge Base',
              status: 'disconnected',
              lastActive: new Date(Date.now() - 86400000).toISOString(),
              platform: 'Notion',
              permissions: ['read'],
            },
          ],
          isLoading: false,
        })
      },

      connectAgent: async (agent) => {
        set({ isLoading: true })
        await new Promise((r) => setTimeout(r, 500))
        set((state) => ({
          agents: [
            ...state.agents,
            {
              ...agent,
              id: Date.now().toString(),
              lastActive: new Date().toISOString(),
            },
          ],
          isLoading: false,
        }))
      },

      disconnectAgent: async (agentId: string) => {
        set((state) => ({
          agents: state.agents.map((a) =>
            a.id === agentId ? { ...a, status: 'disconnected' as const } : a
          ),
        }))
      },

      updateAgent: async (agentId: string, data: Partial<Agent>) => {
        set((state) => ({
          agents: state.agents.map((a) =>
            a.id === agentId ? { ...a, ...data } : a
          ),
        }))
      },
    }),
    {
      name: 'mynd-agent-storage',
    }
  )
)
