import fastify from 'fastify'
import cors from '@fastify/cors'
import helmet from '@fastify/helmet'
import jwt from '@fastify/jwt'
import rateLimit from '@fastify/rate-limit'
import swagger from '@fastify/swagger'
import swaggerUi from '@fastify/swagger-ui'
import websocket from '@fastify/websocket'
import { authRoutes } from './routes/auth'
import { connectionsRoutes } from './routes/connections'
import { syncRoutes } from './routes/sync'
import { mappingsRoutes } from './routes/mappings'
import { logsRoutes } from './routes/logs'
import { apiKeysRoutes } from './routes/apiKeys'
import { authMiddleware } from './middleware/auth'
import { errorHandler } from './middleware/errorHandler'
import { loggingPlugin } from './middleware/logging'

const server = fastify({
  logger: {
    level: 'info',
    transport: {
      target: 'pino-pretty',
      options: {
        colorize: true,
        translateTime: 'HH:MM:ss Z',
        ignore: 'pid,hostname',
      },
    },
  },
})

// Register plugins
await server.register(helmet)
await server.register(cors, {
  origin: process.env.CORS_ORIGIN?.split(',') || ['http://localhost:3000'],
  credentials: true,
})

await server.register(jwt, {
  secret: process.env.JWT_SECRET || 'mynd-synchron-dev-secret-change-in-production',
})

await server.register(rateLimit, {
  max: 100,
  timeWindow: '1 minute',
})

await server.register(swagger, {
  openapi: {
    info: {
      title: 'MYND Synchron API',
      description: 'Cross-Application Context Synchronizer API',
      version: '1.0.0',
    },
    servers: [{ url: 'http://localhost:8080' }],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
      },
    },
  },
})

await server.register(swaggerUi, {
  routePrefix: '/documentation',
  uiConfig: {
    docExpansion: 'list',
    deepLinking: false,
  },
})

await server.register(websocket)
await server.register(loggingPlugin)

// Register auth middleware
server.register(authMiddleware)

// Register routes
server.register(authRoutes, { prefix: '/api/auth' })
server.register(connectionsRoutes, { prefix: '/api/connections' })
server.register(syncRoutes, { prefix: '/api/sync' })
server.register(mappingsRoutes, { prefix: '/api/mappings' })
server.register(logsRoutes, { prefix: '/api/logs' })
server.register(apiKeysRoutes, { prefix: '/api/api-keys' })

// WebSocket endpoint for real-time notifications
server.get('/ws', { websocket: true }, (connection, req) => {
  server.log.info('WebSocket client connected')

  connection.socket.on('message', (message: Buffer) => {
    server.log.info(`Received WebSocket message: ${message.toString()}`)
  })

  connection.socket.on('close', () => {
    server.log.info('WebSocket client disconnected')
  })

  // Send welcome message
  connection.socket.send(JSON.stringify({
    type: 'connection_established',
    message: 'Connected to MYND Synchron real-time notifications',
    timestamp: new Date().toISOString(),
  }))
})

// Error handler
server.setErrorHandler(errorHandler)

// Health check
server.get('/health', async (request, reply) => {
  return {
    status: 'ok',
    timestamp: new Date().toISOString(),
    service: 'mynd-synchron-api',
    version: '1.0.0',
  }
})

const start = async () => {
  try {
    const port = parseInt(process.env.PORT || '8080')
    const host = process.env.HOST || '0.0.0.0'
    
    await server.listen({ port, host })
    server.log.info(`Server running on http://${host}:${port}`)
    server.log.info(`Documentation available at http://${host}:${port}/documentation`)
  } catch (err) {
    server.log.error(err)
    process.exit(1)
  }
}

start()
