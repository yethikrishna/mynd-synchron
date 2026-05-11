import { FastifyInstance } from 'fastify'

export default async function conflictRoutes(fastify: FastifyInstance) {
  fastify.get('/', { onRequest: [fastify.authenticate] }, async (request) => {
    // @ts-ignore
    const { userId } = request.user

    return [
      {
        id: 'c1',
        channelId: '1',
        type: 'data',
        severity: 'high',
        status: 'pending',
        sourceValue: { userContext: { role: 'admin', scope: 'global' } },
        targetValue: { userContext: { role: 'user', scope: 'project' } },
        createdAt: new Date(Date.now() - 1800000).toISOString(),
        userId,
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
        userId,
      },
      {
        id: 'c3',
        channelId: '2',
        type: 'permission',
        severity: 'low',
        status: 'resolved',
        sourceValue: { permissions: ['read', 'write'] },
        targetValue: { permissions: ['read'] },
        createdAt: new Date(Date.now() - 86400000).toISOString(),
        resolvedAt: new Date(Date.now() - 43200000).toISOString(),
        userId,
      },
    ]
  })

  fastify.get('/:id', { onRequest: [fastify.authenticate] }, async (request, reply) => {
    // @ts-ignore
    const { id } = request.params

    return {
      id,
      channelId: '1',
      type: 'data',
      severity: 'high',
      status: 'pending',
      sourceValue: { userContext: { role: 'admin', scope: 'global' } },
      targetValue: { userContext: { role: 'user', scope: 'project' } },
      createdAt: new Date().toISOString(),
    }
  })

  fastify.post('/:id/resolve', { onRequest: [fastify.authenticate] }, async (request, reply) => {
    // @ts-ignore
    const { id } = request.params
    const { resolution } = request.body as any

    // Would call conflict resolution engine
    return {
      id,
      status: 'resolved',
      resolution,
      resolvedAt: new Date().toISOString(),
      message: `Conflict resolved with strategy: ${resolution}`,
    }
  })

  fastify.post('/:id/ignore', { onRequest: [fastify.authenticate] }, async (request, reply) => {
    // @ts-ignore
    const { id } = request.params

    return {
      id,
      status: 'ignored',
      resolvedAt: new Date().toISOString(),
    }
  })

  fastify.get('/stats', { onRequest: [fastify.authenticate] }, async () => {
    return {
      total: 5,
      pending: 2,
      resolved: 3,
      bySeverity: {
        critical: 0,
        high: 1,
        medium: 2,
        low: 2,
      },
    }
  })
}
