import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface SyncChannel {
  id: string
  name: string
  status: 'active' | 'paused' | 'error'
  lastSync: string
  syncCount: number
  applications: string[]
}

interface SyncConflict {
  id: string
  channelId: string
  type: 'data' | 'state' | 'permission'
  severity: 'low' | 'medium' | 'high' | 'critical'
  status: 'pending' | 'resolved' | 'ignored'
  sourceValue: any
  targetValue: any
  createdAt: string
  resolvedAt?: string
}

interface SyncState {
  channels: SyncChannel[]
  conflicts: SyncConflict[]
  isLoading: boolean
  syncStatus: 'idle' | 'syncing' | 'error'
  fetchChannels: () => Promise<void>
  fetchConflicts: () => Promise<void>
  createChannel: (name: string, applications: string[]) => Promise<void>
  resolveConflict: (conflictId: string, resolution: 'source' | 'target' | 'merge') => Promise<void>
  toggleChannel: (channelId: string) => Promise<void>
}

export const useSyncStore = create<SyncState>()(
  persist(
    (set) => ({
      channels: [],
      conflicts: [],
      isLoading: false,
      syncStatus: 'idle',

      fetchChannels: async () => {
        set({ isLoading: true })
        // Mock data for demonstration
        await new Promise((r) => setTimeout(r, 500))
        set({
          channels: [
            {
              id: '1',
              name: 'Production Context Sync',
              status: 'active',
              lastSync: new Date().toISOString(),
              syncCount: 1247,
              applications: ['OpenAI', 'Claude', 'Notion'],
            },
            {
              id: '2',
              name: 'Development Agent Pool',
              status: 'active',
              lastSync: new Date().toISOString(),
              syncCount: 892,
              applications: ['GitHub Copilot', 'Cursor', 'VS Code'],
            },
            {
              id: '3',
              name: 'Research Pipeline',
              status: 'paused',
              lastSync: new Date(Date.now() - 3600000).toISOString(),
              syncCount: 456,
              applications: ['Perplexity', 'ResearchRabbit', 'Zotero'],
            },
          ],
          isLoading: false,
        })
      },

      fetchConflicts: async () => {
        set({ isLoading: true })
        await new Promise((r) => setTimeout(r, 500))
        set({
          conflicts: [
            {
              id: 'c1',
              channelId: '1',
              type: 'data',
              severity: 'high',
              status: 'pending',
              sourceValue: { userContext: { role: 'admin', scope: 'global' } },
              targetValue: { userContext: { role: 'user', scope: 'project' } },
              createdAt: new Date(Date.now() - 1800000).toISOString(),
            },
            {
              id: 'c2',
              channelId: '1',
              type: 'state',
              severity: 'medium',
              status: 'pending',
              sourceValue: { conversationHistory: ['msg1', 'msg2', 'msg3'] },
              targetValue: { conversationHistory: ['msg1', 'msg2'] },
              createdAt: new Date(Date.now() - 3600000).toISOString(),
            },
          ],
          isLoading: false,
        })
      },

      createChannel: async (name: string, applications: string[]) => {
        set({ isLoading: true })
        await new Promise((r) => setTimeout(r, 500))
        set((state) => ({
          channels: [
            ...state.channels,
            {
              id: Date.now().toString(),
              name,
              status: 'active',
              lastSync: new Date().toISOString(),
              syncCount: 0,
              applications,
            },
          ],
          isLoading: false,
        }))
      },

      resolveConflict: async (conflictId: string, resolution: 'source' | 'target' | 'merge') => {
        set((state) => ({
          conflicts: state.conflicts.map((c) =>
            c.id === conflictId
              ? { ...c, status: 'resolved' as const, resolvedAt: new Date().toISOString() }
              : c
          ),
        }))
      },

      toggleChannel: async (channelId: string) => {
        set((state) => ({
          channels: state.channels.map((c) =>
            c.id === channelId
              ? { ...c, status: c.status === 'active' ? 'paused' : 'active' }
              : c
          ),
        }))
      },
    }),
    {
      name: 'mynd-sync-storage',
    }
  )
)
