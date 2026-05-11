import type { FastifyInstance, FastifyRequest, FastifyReply } from 'fastify'
import { z } from 'zod'

const triggerSyncSchema = z.object({
  sourceId: z.string(),
  targetId: z.string(),
  options: z.object({
    fullSync: z.boolean().optional(),
    dryRun: z.boolean().optional(),
  }).optional(),
})

let mockSyncJobs = [
  { id: 'sync_1', apps: 'Notion → Obsidian', status: 'completed', startTime: '2026-05-11T14:32:00Z', duration: 2300, items: 156, conflicts: 0 },
  { id: 'sync_2', apps: 'Slack → Discord', status: 'completed', startTime: '2026-05-11T14:28:00Z', duration: 1800, items: 42, conflicts: 0 },
  { id: 'sync_3', apps: 'Gmail → Todoist', status: 'completed', startTime: '2026-05-11T14:22:00Z', duration: 5100, items: 8, conflicts: 2 },
]

export async function syncRoutes(fastify: FastifyInstance) {
  fastify.addHook('onRequest', fastify.authenticate)

  fastify.get('/', async (request: FastifyRequest) => {
    return {
      jobs: mockSyncJobs,
      total: mockSyncJobs.length,
    }
  })

  fastify.get('/:id', async (request: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
    const job = mockSyncJobs.find(j => j.id === request.params.id)
    
    if (!job) {
      return reply.code(404).send({
        error: 'Not Found',
        message: 'Sync job not found',
        statusCode: 404,
      })
    }

    return job
  })

  fastify.post('/trigger', async (request: FastifyRequest) => {
    const body = triggerSyncSchema.parse(request.body)
    
    const newJob = {
      id: 'sync_' + Date.now(),
      sourceId: body.sourceId,
      targetId: body.targetId,
      status: 'running' as const,
      startTime: new Date().toISOString(),
      options: body.options || {},
    }

    mockSyncJobs.unshift(newJob as any)

    // Broadcast via WebSocket
    fastify.websocketServer.clients.forEach((client: any) => {
      if (client.readyState === 1) {
        client.send(JSON.stringify({
          type: 'sync_started',
          jobId: newJob.id,
          timestamp: new Date().toISOString(),
        }))
      }
    })

    reply.code(202)
    return newJob
  })

  fastify.post('/:id/cancel', async (request: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
    const job = mockSyncJobs.find(j => j.id === request.params.id)
    
    if (!job) {
      return reply.code(404).send({
        error: 'Not Found',
        message: 'Sync job not found',
        statusCode: 404,
      })
    }

    ;(job as any).status = 'cancelled'

    return {
      success: true,
      message: 'Sync job cancelled',
      jobId: request.params.id,
    }
  })

  fastify.get('/status/overview', async (request: FastifyRequest) => {
    return {
      activeSyncs: 1,
      queued: 5,
      completedToday: 42,
      successRate: 98.7,
      avgDuration: '2.3s',
    }
  })
}
