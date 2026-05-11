import { io, Socket } from 'socket.io-client'
import { useAuthStore } from '../stores/authStore'

class WebSocketClient {
  private socket: Socket | null = null
  private reconnectAttempts = 0
  private maxReconnectAttempts = 5

  connect() {
    const token = useAuthStore.getState().token
    if (!token) return

    this.socket = io(import.meta.env.VITE_WS_URL || 'ws://localhost:8080', {
      auth: { token },
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionDelayMax: 5000,
    })

    this.socket.on('connect', () => {
      console.log('WebSocket connected')
      this.reconnectAttempts = 0
    })

    this.socket.on('disconnect', () => {
      console.log('WebSocket disconnected')
    })

    this.socket.on('connect_error', () => {
      this.reconnectAttempts++
      if (this.reconnectAttempts >= this.maxReconnectAttempts) {
        console.log('Max reconnection attempts reached')
        this.socket?.disconnect()
      }
    })
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect()
      this.socket = null
    }
  }

  on(event: string, callback: (...args: any[]) => void) {
    this.socket?.on(event, callback)
  }

  off(event: string, callback: (...args: any[]) => void) {
    this.socket?.off(event, callback)
  }

  emit(event: string, data: any) {
    this.socket?.emit(event, data)
  }

  joinChannel(channelId: string) {
    this.emit('join-channel', { channelId })
  }

  leaveChannel(channelId: string) {
    this.emit('leave-channel', { channelId })
  }
}

export const wsClient = new WebSocketClient()
