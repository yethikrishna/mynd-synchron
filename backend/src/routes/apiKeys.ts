import type { FastifyInstance, FastifyRequest, FastifyReply } from 'fastify'
import { z } from 'zod'
import { v4 as uuidv4 } from 'uuid'

const createApiKeySchema = z.object({
  name: z.string().min(1),
  permissions: z.array(z.enum(['read', 'write', 'admin'])).optional(),
})

let mockApiKeys = [
  { id: 'key_1', name: 'Production API Key', key: 'sk_live_xxxxxxxxxxxxxxxxxxxx', created: '2026-04-15', lastUsed: '2 min ago', status: 'active', permissions: ['read', 'write', 'admin'] },
  { id: 'key_2', name: 'Development API Key', key: 'sk_test_xxxxxxxxxxxxxxxxxxxx', created: '2026-04-10', lastUsed: '1 hour ago', status: 'active', permissions: ['read', 'write'] },
  { id: 'key_3', name: 'Legacy API Key', key: 'sk_old_xxxxxxxxxxxxxxxxxxxx', created: '2026-03-20', lastUsed: 'Never', status: 'revoked', permissions: ['read'] },
]

export async function apiKeysRoutes(fastify: FastifyInstance) {
  fastify.addHook('onRequest', fastify.authenticate)

  fastify.get('/', async (request: FastifyRequest) => {
    return {
      apiKeys: mockApiKeys.map(k => ({ ...k, key: k.key.substring(0, 7) + '••••••••••••••••' })),
      total: mockApiKeys.length,
    }
  })

  fastify.get('/:id', async (request: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
    const apiKey = mockApiKeys.find(k => k.id === request.params.id)
    
    if (!apiKey) {
      return reply.code(404).send({
        error: 'Not Found',
        message: 'API key not found',
        statusCode: 404,
      })
    }

    return {
      ...apiKey,
      key: apiKey.key.substring(0, 7) + '••••••••••••••••',
    }
  })

  fastify.post('/', async (request: FastifyRequest) => {
    const body = createApiKeySchema.parse(request.body)
    
    const newKey = {
      id: 'key_' + uuidv4().slice(0, 8),
      name: body.name,
      key: 'sk_' + (body.permissions?.includes('admin') ? 'live' : 'test') + '_' + uuidv4().replace(/-/g, '').slice(0, 20),
      permissions: body.permissions || ['read'],
      status: 'active' as const,
      created: new Date().toISOString().split('T')[0],
      lastUsed: 'Never',
    }

    mockApiKeys.unshift(newKey)

    reply.code(201)
    return newKey
  })

  fastify.post('/:id/revoke', async (request: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
    const index = mockApiKeys.findIndex(k => k.id === request.params.id)
    
    if (index === -1) {
      return reply.code(404).send({
        error: 'Not Found',
        message: 'API key not found',
        statusCode: 404,
      })
    }

    mockApiKeys[index].status = 'revoked'

    return {
      success: true,
      message: 'API key revoked',
    }
  })

  fastify.post('/:id/rotate', async (request: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
    const index = mockApiKeys.findIndex(k => k.id === request.params.id)
    
    if (index === -1) {
      return reply.code(404).send({
        error: 'Not Found',
        message: 'API key not found',
        statusCode: 404,
      })
    }

    const oldKey = mockApiKeys[index]
    mockApiKeys[index] = {
      ...oldKey,
      key: 'sk_' + uuidv4().replace(/-/g, '').slice(0, 28),
      lastUsed: 'Never',
    }

    return {
      success: true,
      message: 'API key rotated',
      newKey: mockApiKeys[index].key,
    }
  })

  fastify.delete('/:id', async (request: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
    const index = mockApiKeys.findIndex(k => k.id === request.params.id)
    
    if (index === -1) {
      return reply.code(404).send({
        error: 'Not Found',
        message: 'API key not found',
        statusCode: 404,
      })
    }

    mockApiKeys.splice(index, 1)
    reply.code(204)
    return
  })
}
