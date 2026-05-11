import { FastifyInstance } from 'fastify'
import { z } from 'zod'

export default async function channelRoutes(fastify: FastifyInstance) {
  const createChannelSchema = z.object({
    name: z.string().min(1),
    applications: z.array(z.string()),
  })

  fastify.get('/', { onRequest: [fastify.authenticate] }, async (request) => {
    // @ts-ignore
    const { userId } = request.user

    // Mock data - in production, fetch from database
    return [
      {
        id: '1',
        name: 'Production Context Sync',
        status: 'active',
        lastSync: new Date().toISOString(),
        syncCount: 1247,
        applications: ['OpenAI', 'Claude', 'Notion'],
        userId,
      },
      {
        id: '2',
        name: 'Development Agent Pool',
        status: 'active',
        lastSync: new Date().toISOString(),
        syncCount: 892,
        applications: ['GitHub Copilot', 'Cursor', 'VS Code'],
        userId,
      },
      {
        id: '3',
        name: 'Research Pipeline',
        status: 'paused',
        lastSync: new Date(Date.now() - 3600000).toISOString(),
        syncCount: 456,
        applications: ['Perplexity', 'ResearchRabbit', 'Zotero'],
        userId,
      },
    ]
  })

  fastify.post('/', { onRequest: [fastify.authenticate] }, async (request, reply) => {
    try {
      const { name, applications } = createChannelSchema.parse(request.body)
      // @ts-ignore
      const { userId } = request.user

      // Mock creation - in production, save to database
      const newChannel = {
        id: Date.now().toString(),
        name,
        status: 'active',
        lastSync: new Date().toISOString(),
        syncCount: 0,
        applications,
        userId,
      }

      reply.status(201).send(newChannel)
    } catch (error) {
      reply.status(400).send({ error: 'Invalid channel data' })
    }
  })

  fastify.get('/:id', { onRequest: [fastify.authenticate] }, async (request, reply) => {
    // @ts-ignore
    const { id } = request.params

    // Mock fetch
    return {
      id,
      name: 'Production Context Sync',
      status: 'active',
      lastSync: new Date().toISOString(),
      syncCount: 1247,
      applications: ['OpenAI', 'Claude', 'Notion'],
    }
  })

  fastify.put('/:id', { onRequest: [fastify.authenticate] }, async (request, reply) => {
    // @ts-ignore
    const { id } = request.params
    const body = request.body as any

    return {
      id,
      ...body,
    }
  })

  fastify.delete('/:id', { onRequest: [fastify.authenticate] }, async (request, reply) => {
    reply.status(204).send()
  })

  fastify.post('/:id/toggle', { onRequest: [fastify.authenticate] }, async (request, reply) => {
    // @ts-ignore
    const { id } = request.params

    return {
      id,
      status: 'toggled',
    }
  })

  fastify.post('/:id/sync', { onRequest: [fastify.authenticate] }, async (request, reply) => {
    // @ts-ignore
    const { id } = request.params

    // Trigger sync - would call sync engine
    return {
      channelId: id,
      status: 'syncing',
      message: 'Sync initiated',
    }
  })
}
