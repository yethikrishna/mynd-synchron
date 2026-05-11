import fastify from 'fastify'
import cors from '@fastify/cors'
import jwt from '@fastify/jwt'
import websocket from '@fastify/websocket'
import dotenv from 'dotenv'

dotenv.config()

const server = fastify({
  logger: true,
})

// Register plugins
await server.register(cors, {
  origin: process.env.CORS_ORIGIN?.split(',') || ['http://localhost:3000'],
  credentials: true,
})

await server.register(jwt, {
  secret: process.env.JWT_SECRET || 'mynd-synchron-secret-key',
})

await server.register(websocket)

// Auth decorator
server.decorate('authenticate', async (request: any, reply: any) => {
  try {
    await request.jwtVerify()
  } catch (err) {
    reply.send(err)
  }
})

// Register routes
await server.register(import('./routes/auth'), { prefix: '/api/auth' })
await server.register(import('./routes/channels'), { prefix: '/api/channels' })
await server.register(import('./routes/agents'), { prefix: '/api/agents' })
await server.register(import('./routes/conflicts'), { prefix: '/api/conflicts' })
await server.register(import('./routes/team'), { prefix: '/api/team' })

// WebSocket connection
server.get('/ws', { websocket: true }, (connection, req) => {
  server.log.info('Client connected to WebSocket')

  connection.socket.on('message', (message: any) => {
    try {
      const data = JSON.parse(message.toString())
      server.log.info('Received message:', data)

      // Broadcast to all connected clients
      server.websocketServer.clients.forEach((client: any) => {
        if (client.readyState === 1) {
          client.send(JSON.stringify({ type: 'broadcast', data }))
        }
      })
    } catch (err) {
      server.log.error('Error parsing message:', err)
    }
  })

  connection.socket.on('close', () => {
    server.log.info('Client disconnected from WebSocket')
  })
})

// Health check
server.get('/health', async () => {
  return { status: 'ok', timestamp: new Date().toISOString() }
})

const start = async () => {
  try {
    const port = parseInt(process.env.PORT || '8080')
    await server.listen({ port, host: '0.0.0.0' })
    console.log(`🚀 Server running on http://localhost:${port}`)
  } catch (err) {
    server.log.error(err)
    process.exit(1)
  }
}

start()
