import type { FastifyInstance, FastifyRequest, FastifyReply } from 'fastify'
import { z } from 'zod'
import { v4 as uuidv4 } from 'uuid'

const createConnectionSchema = z.object({
  name: z.string().min(1),
  app: z.string(),
  apiKey: z.string(),
  config: z.object({}).optional(),
})

const updateConnectionSchema = z.object({
  name: z.string().min(1).optional(),
  status: z.enum(['active', 'paused']).optional(),
  config: z.object({}).optional(),
})

let mockConnections = [
  { id: 'conn_1', name: 'Notion Workspace', app: 'Notion', status: 'active', lastSync: '2 min ago', createdAt: '2026-04-15' },
  { id: 'conn_2', name: 'Obsidian Vault', app: 'Obsidian', status: 'active', lastSync: '2 min ago', createdAt: '2026-04-15' },
  { id: 'conn_3', name: 'Slack Workspace', app: 'Slack', status: 'active', lastSync: '5 min ago', createdAt: '2026-04-12' },
]

export async function connectionsRoutes(fastify: FastifyInstance) {
  fastify.addHook('onRequest', fastify.authenticate)

  fastify.get('/', async (request: FastifyRequest) => {
    return {
      connections: mockConnections,
      total: mockConnections.length,
    }
  })

  fastify.get('/:id', async (request: FastifyRequest<{ Params: { id: string } }>) => {
    const connection = mockConnections.find(c => c.id === request.params.id)
    
    if (!connection) {
      return reply.code(404).send({
        error: 'Not Found',
        message: 'Connection not found',
        statusCode: 404,
      })
    }

    return connection
  })

  fastify.post('/', async (request: FastifyRequest) => {
    const body = createConnectionSchema.parse(request.body)
    
    const newConnection = {
      id: 'conn_' + uuidv4().slice(0, 8),
      name: body.name,
      app: body.app,
      status: 'active' as const,
      lastSync: 'Never',
      createdAt: new Date().toISOString(),
    }

    mockConnections.push(newConnection)

    reply.code(201)
    return newConnection
  })

  fastify.put('/:id', async (request: FastifyRequest<{ Params: { id: string } }>) => {
    const body = updateConnectionSchema.parse(request.body)
    const index = mockConnections.findIndex(c => c.id === request.params.id)
    
    if (index === -1) {
      return reply.code(404).send({
        error: 'Not Found',
        message: 'Connection not found',
        statusCode: 404,
      })
    }

    mockConnections[index] = { ...mockConnections[index], ...body }
    return mockConnections[index]
  })

  fastify.delete('/:id', async (request: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
    const index = mockConnections.findIndex(c => c.id === request.params.id)
    
    if (index === -1) {
      return reply.code(404).send({
        error: 'Not Found',
        message: 'Connection not found',
        statusCode: 404,
      })
    }

    mockConnections.splice(index, 1)
    reply.code(204)
    return
  })

  fastify.post('/:id/test', async (request: FastifyRequest<{ Params: { id: string } }>) => {
    return {
      success: true,
      message: 'Connection test successful',
      latency: '42ms',
    }
  })
}
