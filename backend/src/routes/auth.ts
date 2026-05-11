import { FastifyInstance } from 'fastify'
import bcrypt from 'bcryptjs'
import { z } from 'zod'

export default async function authRoutes(fastify: FastifyInstance) {
  const loginSchema = z.object({
    email: z.string().email(),
    password: z.string().min(6),
  })

  const registerSchema = z.object({
    name: z.string().min(2),
    email: z.string().email(),
    password: z.string().min(8),
  })

  fastify.post('/login', async (request, reply) => {
    try {
      const { email, password } = loginSchema.parse(request.body)

      // In production, query database here
      // For demo, return mock user
      const mockUser = {
        id: 'user_1',
        email,
        name: 'Demo User',
        role: 'admin',
      }

      const token = fastify.jwt.sign({ userId: mockUser.id, email: mockUser.email })

      return {
        user: mockUser,
        token,
      }
    } catch (error) {
      reply.status(400).send({ error: 'Invalid credentials' })
    }
  })

  fastify.post('/register', async (request, reply) => {
    try {
      const { name, email, password } = registerSchema.parse(request.body)

      const passwordHash = await bcrypt.hash(password, 10)

      // In production, save to database here
      const mockUser = {
        id: 'user_' + Date.now(),
        email,
        name,
        role: 'user',
      }

      const token = fastify.jwt.sign({ userId: mockUser.id, email: mockUser.email })

      return {
        user: mockUser,
        token,
      }
    } catch (error) {
      reply.status(400).send({ error: 'Registration failed' })
    }
  })

  fastify.get('/me', { onRequest: [fastify.authenticate] }, async (request) => {
    // @ts-ignore
    const { userId } = request.user

    // In production, fetch from database
    return {
      id: userId,
      email: 'user@example.com',
      name: 'Demo User',
      role: 'admin',
    }
  })

  // OAuth routes - Google
  fastify.get('/google', async (request, reply) => {
    // In production, implement proper OAuth flow
    reply.redirect('/api/auth/google/callback')
  })

  fastify.get('/google/callback', async (request, reply) => {
    const token = fastify.jwt.sign({ userId: 'google_user', provider: 'google' })
    reply.redirect(`${process.env.FRONTEND_URL || 'http://localhost:3000'}/dashboard?token=${token}`)
  })

  // OAuth routes - GitHub
  fastify.get('/github', async (request, reply) => {
    reply.redirect('/api/auth/github/callback')
  })

  fastify.get('/github/callback', async (request, reply) => {
    const token = fastify.jwt.sign({ userId: 'github_user', provider: 'github' })
    reply.redirect(`${process.env.FRONTEND_URL || 'http://localhost:3000'}/dashboard?token=${token}`)
  })
}
