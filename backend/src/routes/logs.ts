import type { FastifyInstance, FastifyRequest, FastifyReply } from 'fastify'
import { z } from 'zod'

const mockLogs = [
  { id: 'log_1', type: 'sync', app: 'Notion', message: 'Synchronized 156 items', timestamp: '2026-05-11T14:32:00Z', level: 'info' },
  { id: 'log_2', type: 'connection', app: 'Obsidian', message: 'Connection established', timestamp: '2026-05-11T14:31:00Z', level: 'info' },
  { id: 'log_3', type: 'conflict', app: 'Gmail', message: 'Conflict resolved automatically', timestamp: '2026-05-11T14:30:00Z', level: 'warn' },
  { id: 'log_4', type: 'error', app: 'Discord', message: 'Rate limit reached - retrying', timestamp: '2026-05-11T14:25:00Z', level: 'error' },
  { id: 'log_5', type: 'sync', app: 'GitHub', message: 'Synchronized 23 issues', timestamp: '2026-05-11T14:20:00Z', level: 'info' },
]

export async function logsRoutes(fastify: FastifyInstance) {
  fastify.addHook('onRequest', fastify.authenticate)

  fastify.get('/', async (request: FastifyRequest<{ 
    Querystring: { limit?: string; offset?: string; level?: string; type?: string }
  }>) => {
    const limit = parseInt(request.query.limit || '50')
    const offset = parseInt(request.query.offset || '0')
    
    let filteredLogs = [...mockLogs]
    
    if (request.query.level) {
      filteredLogs = filteredLogs.filter(l => l.level === request.query.level)
    }
    
    if (request.query.type) {
      filteredLogs = filteredLogs.filter(l => l.type === request.query.type)
    }

    return {
      logs: filteredLogs.slice(offset, offset + limit),
      total: filteredLogs.length,
      limit,
      offset,
    }
  })

  fastify.get('/:id', async (request: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
    const log = mockLogs.find(l => l.id === request.params.id)
    
    if (!log) {
      return reply.code(404).send({
        error: 'Not Found',
        message: 'Log entry not found',
        statusCode: 404,
      })
    }

    return log
  })

  fastify.get('/stats/summary', async (request: FastifyRequest) => {
    const byLevel = {
      info: mockLogs.filter(l => l.level === 'info').length,
      warn: mockLogs.filter(l => l.level === 'warn').length,
      error: mockLogs.filter(l => l.level === 'error').length,
    }

    const byType = {
      sync: mockLogs.filter(l => l.type === 'sync').length,
      connection: mockLogs.filter(l => l.type === 'connection').length,
      conflict: mockLogs.filter(l => l.type === 'conflict').length,
      error: mockLogs.filter(l => l.type === 'error').length,
    }

    return {
      byLevel,
      byType,
      total: mockLogs.length,
      lastHour: mockLogs.length,
      errorRate: (byLevel.error / mockLogs.length * 100).toFixed(2) + '%',
    }
  })

  fastify.post('/export', async (request: FastifyRequest) => {
    return {
      downloadUrl: '/api/logs/export/download',
      format: 'json',
      expiresAt: new Date(Date.now() + 3600000).toISOString(),
      recordCount: mockLogs.length,
    }
  })
}
