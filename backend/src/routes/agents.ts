import { FastifyInstance } from 'fastify'
import { z } from 'zod'

export default async function agentRoutes(fastify: FastifyInstance) {
  const connectAgentSchema = z.object({
    name: z.string().min(1),
    type: z.string(),
    platform: z.string(),
    apiKey: z.string().optional(),
    permissions: z.array(z.string()).default(['read', 'write', 'sync']),
  })

  fastify.get('/', { onRequest: [fastify.authenticate] }, async (request) => {
    // @ts-ignore
    const { userId } = request.user

    return [
      {
        id: '1',
        name: 'OpenAI GPT-4',
        type: 'LLM',
        status: 'connected',
        lastActive: new Date().toISOString(),
        platform: 'OpenAI',
        permissions: ['read', 'write', 'sync'],
        userId,
      },
      {
        id: '2',
        name: 'Anthropic Claude',
        type: 'LLM',
        status: 'connected',
        lastActive: new Date().toISOString(),
        platform: 'Anthropic',
        permissions: ['read', 'write', 'sync'],
        userId,
      },
      {
        id: '3',
        name: 'GitHub Copilot',
        type: 'Code Assistant',
        status: 'syncing',
        lastActive: new Date(Date.now() - 300000).toISOString(),
        platform: 'GitHub',
        permissions: ['read', 'sync'],
        userId,
      },
      {
        id: '4',
        name: 'Notion AI',
        type: 'Knowledge Base',
        status: 'disconnected',
        lastActive: new Date(Date.now() - 86400000).toISOString(),
        platform: 'Notion',
        permissions: ['read'],
        userId,
      },
    ]
  })

  fastify.post('/', { onRequest: [fastify.authenticate] }, async (request, reply) => {
    try {
      const data = connectAgentSchema.parse(request.body)
      // @ts-ignore
      const { userId } = request.user

      const newAgent = {
        id: Date.now().toString(),
        ...data,
        status: 'connected',
        lastActive: new Date().toISOString(),
        userId,
      }

      reply.status(201).send(newAgent)
    } catch (error) {
      reply.status(400).send({ error: 'Invalid agent data' })
    }
  })

  fastify.get('/:id', { onRequest: [fastify.authenticate] }, async (request, reply) => {
    // @ts-ignore
    const { id } = request.params

    return {
      id,
      name: 'OpenAI GPT-4',
      type: 'LLM',
      status: 'connected',
      lastActive: new Date().toISOString(),
      platform: 'OpenAI',
      permissions: ['read', 'write', 'sync'],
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

  fastify.post('/:id/disconnect', { onRequest: [fastify.authenticate] }, async (request, reply) => {
    // @ts-ignore
    const { id } = request.params

    return {
      id,
      status: 'disconnected',
    }
  })

  fastify.post('/:id/test', { onRequest: [fastify.authenticate] }, async (request, reply) => {
    // @ts-ignore
    const { id } = request.params

    return {
      agentId: id,
      status: 'success',
      latency: 127,
      message: 'Connection test successful',
    }
  })
}
