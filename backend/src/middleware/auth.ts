import fp from 'fastify-plugin'
import type { FastifyInstance, FastifyRequest, FastifyReply } from 'fastify'

export const authMiddleware = fp(async (fastify: FastifyInstance) => {
  fastify.decorate('authenticate', async (request: FastifyRequest, reply: FastifyReply) => {
    try {
      await request.jwtVerify()
    } catch (err) {
      reply.code(401).send({
        error: 'Unauthorized',
        message: 'Authentication required',
        statusCode: 401,
      })
    }
  })

  fastify.decorate('apiKeyAuth', async (request: FastifyRequest, reply: FastifyReply) => {
    const apiKey = request.headers['x-api-key'] as string
    
    if (!apiKey) {
      return reply.code(401).send({
        error: 'Unauthorized',
        message: 'API key required',
        statusCode: 401,
      })
    }

    // In production, validate against database
    const validKeys = process.env.VALID_API_KEYS?.split(',') || ['sk_test_123', 'sk_live_456']
    
    if (!validKeys.includes(apiKey)) {
      return reply.code(401).send({
        error: 'Unauthorized',
        message: 'Invalid API key',
        statusCode: 401,
      })
    }
  })
})
