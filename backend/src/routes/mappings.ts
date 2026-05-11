import type { FastifyInstance, FastifyRequest, FastifyReply } from 'fastify'
import { z } from 'zod'

const createMappingSchema = z.object({
  source: z.string(),
  sourceField: z.string(),
  target: z.string(),
  targetField: z.string(),
  direction: z.enum(['bidirectional', 'source_to_target', 'target_to_source']),
  transformation: z.object({}).optional(),
})

let mockMappings = [
  { id: 'map_1', source: 'Notion', sourceField: 'Tasks', target: 'Obsidian', targetField: 'Todo Notes', direction: 'bidirectional' },
  { id: 'map_2', source: 'Slack', sourceField: 'Messages', target: 'Discord', targetField: 'Channel Posts', direction: 'source_to_target' },
  { id: 'map_3', source: 'Gmail', sourceField: 'Labels', target: 'Todoist', targetField: 'Projects', direction: 'source_to_target' },
]

export async function mappingsRoutes(fastify: FastifyInstance) {
  fastify.addHook('onRequest', fastify.authenticate)

  fastify.get('/', async (request: FastifyRequest) => {
    return {
      mappings: mockMappings,
      total: mockMappings.length,
    }
  })

  fastify.get('/:id', async (request: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
    const mapping = mockMappings.find(m => m.id === request.params.id)
    
    if (!mapping) {
      return reply.code(404).send({
        error: 'Not Found',
        message: 'Mapping not found',
        statusCode: 404,
      })
    }

    return mapping
  })

  fastify.post('/', async (request: FastifyRequest) => {
    const body = createMappingSchema.parse(request.body)
    
    const newMapping = {
      id: 'map_' + Date.now(),
      ...body,
      createdAt: new Date().toISOString(),
    }

    mockMappings.push(newMapping)

    reply.code(201)
    return newMapping
  })

  fastify.put('/:id', async (request: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
    const body = createMappingSchema.parse(request.body)
    const index = mockMappings.findIndex(m => m.id === request.params.id)
    
    if (index === -1) {
      return reply.code(404).send({
        error: 'Not Found',
        message: 'Mapping not found',
        statusCode: 404,
      })
    }

    mockMappings[index] = { ...mockMappings[index], ...body }
    return mockMappings[index]
  })

  fastify.delete('/:id', async (request: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
    const index = mockMappings.findIndex(m => m.id === request.params.id)
    
    if (index === -1) {
      return reply.code(404).send({
        error: 'Not Found',
        message: 'Mapping not found',
        statusCode: 404,
      })
    }

    mockMappings.splice(index, 1)
    reply.code(204)
    return
  })

  fastify.post('/validate', async (request: FastifyRequest) => {
    return {
      valid: true,
      conflicts: [],
      suggestions: [
        'Consider adding a transformation rule for date fields',
        'Field types are compatible for automatic mapping',
      ],
    }
  })
}
