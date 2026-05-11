import type { FastifyInstance, FastifyRequest, FastifyReply } from 'fastify'
import { z } from 'zod'
import bcrypt from 'bcryptjs'

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
})

const registerSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6),
})

export async function authRoutes(fastify: FastifyInstance) {
  fastify.post('/login', async (request: FastifyRequest, reply: FastifyReply) => {
    const body = loginSchema.parse(request.body)
    
    // In production, validate against database
    const mockUser = {
      id: 'user_123',
      email: body.email,
      name: 'Yethi Krishna',
    }

    const token = fastify.jwt.sign({
      userId: mockUser.id,
      email: mockUser.email,
      name: mockUser.name,
    }, { expiresIn: '7d' })

    return {
      user: mockUser,
      token,
      expiresIn: '7d',
    }
  })

  fastify.post('/register', async (request: FastifyRequest, reply: FastifyReply) => {
    const body = registerSchema.parse(request.body)
    
    const hashedPassword = await bcrypt.hash(body.password, 10)
    
    // In production, save to database
    const mockUser = {
      id: 'user_' + Date.now(),
      name: body.name,
      email: body.email,
      createdAt: new Date().toISOString(),
    }

    const token = fastify.jwt.sign({
      userId: mockUser.id,
      email: mockUser.email,
      name: mockUser.name,
    }, { expiresIn: '7d' })

    reply.code(201)
    return {
      user: mockUser,
      token,
      expiresIn: '7d',
    }
  })

  fastify.get('/me', { onRequest: [fastify.authenticate] }, async (request: FastifyRequest) => {
    return {
      user: request.user,
    }
  })

  fastify.post('/logout', async (request: FastifyRequest, reply: FastifyReply) => {
    return {
      message: 'Logged out successfully',
    }
  })
}
