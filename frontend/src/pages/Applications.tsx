import { useState } from 'react'
import { AppWindow, Plus, Check, Link2, ExternalLink } from 'lucide-react'

const availableApps = [
  { id: 'notion', name: 'Notion', icon: '📝', description: 'Connect your Notion workspace', category: 'Productivity', connected: true },
  { id: 'obsidian', name: 'Obsidian', icon: '💎', description: 'Sync with your Obsidian vault', category: 'Notes', connected: true },
  { id: 'slack', name: 'Slack', icon: '💬', description: 'Integrate Slack messages', category: 'Communication', connected: true },
  { id: 'discord', name: 'Discord', icon: '🎮', description: 'Connect Discord servers', category: 'Communication', connected: true },
  { id: 'gmail', name: 'Gmail', icon: '📧', description: 'Sync emails and labels', category: 'Email', connected: true },
  { id: 'github', name: 'GitHub', icon: '🐙', description: 'Connect repositories', category: 'Development', connected: true },
  { id: 'linear', name: 'Linear', icon: '📋', description: 'Sync issues and tickets', category: 'Development', connected: false },
  { id: 'figma', name: 'Figma', icon: '🎨', description: 'Connect design files', category: 'Design', connected: false },
  { id: 'miro', name: 'Miro', icon: '🖼️', description: 'Sync whiteboard content', category: 'Collaboration', connected: false },
  { id: 'todoist', name: 'Todoist', icon: '✅', description: 'Sync tasks and projects', category: 'Productivity', connected: false },
  { id: 'notion', name: 'Roam Research', icon: '🔗', description: 'Connect Roam graphs', category: 'Notes', connected: false },
  { id: 'airtable', name: 'Airtable', icon: '📊', description: 'Sync databases', category: 'Productivity', connected: false },
]

const categories = ['All', 'Productivity', 'Notes', 'Communication', 'Development', 'Design', 'Email', 'Collaboration']

export function Applications() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [apps, setApps] = useState(availableApps)

  const filteredApps = selectedCategory === 'All' 
    ? apps 
    : apps.filter(app => app.category === selectedCategory)

  const toggleConnection = (id: string) => {
    setApps(apps.map(app => 
      app.id === id ? { ...app, connected: !app.connected } : app
    ))
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Applications Integration</h1>
        <p className="text-gray-500 mt-1">Connect and manage your application integrations</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="card">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <Check className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">
                {apps.filter(a => a.connected).length}
              </p>
              <p className="text-sm text-gray-500">Connected Apps</p>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
              <AppWindow className="w-5 h-5 text-primary-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{apps.length}</p>
              <p className="text-sm text-gray-500">Available Integrations</p>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
              <Link2 className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">
                {Math.round(apps.filter(a => a.connected).length / apps.length * 100)}%
              </p>
              <p className="text-sm text-gray-500">Integration Progress</p>
            </div>
          </div>
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              selectedCategory === category
                ? 'bg-primary-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Applications Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredApps.map((app) => (
          <div key={app.id} className="card hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between">
              <div className="flex items-center space-x-3">
                <span className="text-3xl">{app.icon}</span>
                <div>
                  <h3 className="font-semibold text-gray-900">{app.name}</h3>
                  <span className="text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded">
                    {app.category}
                  </span>
                </div>
              </div>
              {app.connected && (
                <span className="badge badge-success">Connected</span>
              )}
            </div>
            
            <p className="text-sm text-gray-600 mt-3">{app.description}</p>

            <div className="mt-4 flex items-center justify-between">
              <button 
                onClick={() => toggleConnection(app.id)}
                className={`flex items-center space-x-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  app.connected
                    ? 'bg-red-100 text-red-700 hover:bg-red-200'
                    : 'bg-primary-100 text-primary-700 hover:bg-primary-200'
                }`}
              >
                <Plus className="w-4 h-4" />
                <span>{app.connected ? 'Disconnect' : 'Connect'}</span>
              </button>
              <button className="p-2 rounded-lg hover:bg-gray-100 text-gray-500">
                <ExternalLink className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
