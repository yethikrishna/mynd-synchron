import { useState } from 'react'
import { FileCode, Copy, Check, Terminal, Lock } from 'lucide-react'

const endpoints = [
  { method: 'GET', path: '/api/channels', description: 'List all sync channels', auth: true },
  { method: 'POST', path: '/api/channels', description: 'Create a new sync channel', auth: true },
  { method: 'GET', path: '/api/channels/:id', description: 'Get channel details', auth: true },
  { method: 'PUT', path: '/api/channels/:id', description: 'Update channel configuration', auth: true },
  { method: 'DELETE', path: '/api/channels/:id', description: 'Delete a sync channel', auth: true },
  { method: 'GET', path: '/api/agents', description: 'List all connected agents', auth: true },
  { method: 'POST', path: '/api/agents', description: 'Connect a new agent', auth: true },
  { method: 'GET', path: '/api/conflicts', description: 'List sync conflicts', auth: true },
  { method: 'POST', path: '/api/conflicts/:id/resolve', description: 'Resolve a conflict', auth: true },
  { method: 'POST', path: '/api/auth/login', description: 'Authenticate user', auth: false },
  { method: 'POST', path: '/api/auth/register', description: 'Create new account', auth: false },
]

const methodColors: Record<string, string> = {
  GET: 'bg-success-50 text-success-700',
  POST: 'bg-primary-50 text-primary-700',
  PUT: 'bg-warning-50 text-warning-700',
  DELETE: 'bg-danger-50 text-danger-700',
}

export default function ApiDocs() {
  const [copied, setCopied] = useState<string | null>(null)

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard?.writeText(text)
    setCopied(id)
    setTimeout(() => setCopied(null), 2000)
  }

  const exampleCode = `// Initialize MYND SYNCHRON client
import { MyndSynchron } from '@mynd/synchron';

const client = new MyndSynchron({
  apiKey: 'your-api-key',
  baseUrl: 'https://api.mynd-synchron.com'
});

// Create a sync channel
const channel = await client.channels.create({
  name: 'Production Sync',
  applications: ['OpenAI', 'Claude', 'Notion']
});

// Connect an agent
await client.agents.connect({
  name: 'GPT-4',
  platform: 'OpenAI',
  apiKey: 'sk-...'
});`

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-secondary-900">API Documentation</h1>
        <p className="text-secondary-500">Integrate MYND SYNCHRON into your applications</p>
      </div>

      {/* Introduction */}
      <div className="card">
        <div className="card-header flex items-center gap-2">
          <FileCode className="w-5 h-5 text-primary-600" />
          <h3 className="font-semibold text-secondary-900">Getting Started</h3>
        </div>
        <div className="card-body">
          <p className="text-secondary-600 mb-4">
            The MYND SYNCHRON API provides REST endpoints for managing sync channels, agent connections, and conflict resolution.
            All requests require authentication via API key except for auth endpoints.
          </p>
          
          <div className="bg-secondary-900 rounded-lg p-4 relative">
            <button
              onClick={() => copyToClipboard(exampleCode, 'example')}
              className="absolute top-3 right-3 p-2 hover:bg-secondary-700 rounded transition-colors"
            >
              {copied === 'example' ? (
                <Check className="w-4 h-4 text-success-500" />
              ) : (
                <Copy className="w-4 h-4 text-secondary-400" />
              )}
            </button>
            <pre className="text-sm text-secondary-100 overflow-x-auto">
              <code>{exampleCode}</code>
            </pre>
          </div>
        </div>
      </div>

      {/* Base URL */}
      <div className="card p-4 bg-secondary-50">
        <div className="flex items-center gap-3">
          <Terminal className="w-5 h-5 text-secondary-600" />
          <div>
            <p className="text-sm text-secondary-500">Base URL</p>
            <code className="text-primary-600 font-mono">https://api.mynd-synchron.com</code>
          </div>
        </div>
      </div>

      {/* Authentication */}
      <div className="card">
        <div className="card-header flex items-center gap-2">
          <Lock className="w-5 h-5 text-primary-600" />
          <h3 className="font-semibold text-secondary-900">Authentication</h3>
        </div>
        <div className="card-body">
          <p className="text-secondary-600 mb-4">
            Include your API key in the Authorization header with each request:
          </p>
          <div className="bg-secondary-900 rounded-lg p-4">
            <code className="text-sm text-secondary-100">
              Authorization: Bearer YOUR_API_KEY
            </code>
          </div>
        </div>
      </div>

      {/* API Endpoints */}
      <div className="card">
        <div className="card-header">
          <h3 className="font-semibold text-secondary-900">API Endpoints</h3>
        </div>
        <div className="card-body">
          <div className="space-y-2">
            {endpoints.map((endpoint, i) => (
              <div key={i} className="flex items-center gap-4 p-3 hover:bg-secondary-50 rounded-lg transition-colors">
                <span className={`px-2 py-1 rounded text-xs font-bold w-16 text-center ${methodColors[endpoint.method]}`}>
                  {endpoint.method}
                </span>
                <code className="font-mono text-sm text-secondary-700 flex-1">{endpoint.path}</code>
                <span className="text-sm text-secondary-500">{endpoint.description}</span>
                {endpoint.auth && (
                  <Lock className="w-4 h-4 text-secondary-400" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
