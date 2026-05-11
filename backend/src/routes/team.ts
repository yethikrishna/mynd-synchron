import { FastifyInstance } from 'fastify'

export default async function teamRoutes(fastify: FastifyInstance) {
  fastify.get('/', { onRequest: [fastify.authenticate] }, async (request) => {
    // @ts-ignore
    const { userId } = request.user

    return [
      {
        id: '1',
        name: 'John Doe',
        email: 'john@example.com',
        role: 'owner',
        status: 'active',
        invitedBy: userId,
      },
      {
        id: '2',
        name: 'Jane Smith',
        email: 'jane@example.com',
        role: 'admin',
        status: 'active',
        invitedBy: userId,
      },
      {
        id: '3',
        name: 'Bob Wilson',
        email: 'bob@example.com',
        role: 'member',
        status: 'active',
        invitedBy: userId,
      },
      {
        id: '4',
        name: 'Alice Brown',
        email: 'alice@example.com',
        role: 'member',
        status: 'pending',
        invitedBy: userId,
      },
    ]
  })

  fastify.post('/invite', { onRequest: [fastify.authenticate] }, async (request, reply) => {
    const body = request.body as any
    const { email, role = 'member' } = body

    // In production, send invitation email
    reply.status(201).send({
      id: Date.now().toString(),
      email,
      role,
      status: 'pending',
      invitedAt: new Date().toISOString(),
    })
  })

  fastify.put('/:id/role', { onRequest: [fastify.authenticate] }, async (request, reply) => {
    // @ts-ignore
    const { id } = request.params
    const { role } = request.body as any

    return {
      id,
      role,
      updatedAt: new Date().toISOString(),
    }
  })

  fastify.delete('/:id', { onRequest: [fastify.authenticate] }, async (request, reply) => {
    // @ts-ignore
    const { id } = request.params
    reply.status(204).send()
  })

  fastify.post('/:id/resend', { onRequest: [fastify.authenticate] }, async (request, reply) => {
    // @ts-ignore
    const { id } = request.params

    return {
      id,
      message: 'Invitation resent',
      resentAt: new Date().toISOString(),
    }
  })
}
