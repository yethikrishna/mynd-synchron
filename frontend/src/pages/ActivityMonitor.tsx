import { useState, useEffect } from 'react'
import { Activity, Wifi, WifiOff, Clock, CheckCircle, AlertTriangle, ArrowUpRight } from 'lucide-react'

const initialActivities = [
  { id: 1, type: 'sync', app: 'Notion', message: 'Synchronized 156 items', time: 'Just now', status: 'success' },
  { id: 2, type: 'connection', app: 'Obsidian', message: 'Connection established', time: '1 min ago', status: 'success' },
  { id: 3, type: 'conflict', app: 'Gmail', message: 'Conflict resolved automatically', time: '2 min ago', status: 'warning' },
  { id: 4, type: 'sync', app: 'Slack', message: 'Synchronized 42 messages', time: '5 min ago', status: 'success' },
  { id: 5, type: 'error', app: 'Discord', message: 'Rate limit reached - retrying', time: '8 min ago', status: 'error' },
  { id: 6, type: 'sync', app: 'GitHub', message: 'Synchronized 23 issues', time: '12 min ago', status: 'success' },
  { id: 7, type: 'mapping', app: 'Context Engine', message: 'Field mapping updated', time: '15 min ago', status: 'success' },
  { id: 8, type: 'sync', app: 'Notion', message: 'Synchronized 89 items', time: '18 min ago', status: 'success' },
  { id: 9, type: 'auth', app: 'System', message: 'User authenticated', time: '25 min ago', status: 'success' },
  { id: 10, type: 'conflict', app: 'Linear', message: 'Manual resolution required', time: '30 min ago', status: 'warning' },
]

export function ActivityMonitor() {
  const [activities, setActivities] = useState(initialActivities)
  const [isConnected, setIsConnected] = useState(true)
  const [liveStats, setLiveStats] = useState({
    eventsPerSecond: 12.5,
    activeSyncs: 3,
    queueSize: 156,
    avgLatency: 42
  })

  useEffect(() => {
    const interval = setInterval(() => {
      setLiveStats(prev => ({
        eventsPerSecond: Math.round((Math.random() * 20 + 5) * 10) / 10,
        activeSyncs: Math.floor(Math.random() * 5) + 1,
        queueSize: Math.floor(Math.random() * 200) + 50,
        avgLatency: Math.floor(Math.random() * 50) + 20
      }))
    }, 2000)

    return () => clearInterval(interval)
  }, [])

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'success': return <CheckCircle className="w-4 h-4 text-green-500" />
      case 'warning': return <AlertTriangle className="w-4 h-4 text-yellow-500" />
      case 'error': return <AlertTriangle className="w-4 h-4 text-red-500" />
      default: return null
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'sync': return 'bg-blue-100 text-blue-700'
      case 'connection': return 'bg-green-100 text-green-700'
      case 'conflict': return 'bg-yellow-100 text-yellow-700'
      case 'error': return 'bg-red-100 text-red-700'
      case 'mapping': return 'bg-purple-100 text-purple-700'
      case 'auth': return 'bg-gray-100 text-gray-700'
      default: return 'bg-gray-100 text-gray-700'
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Real-time Activity Monitor</h1>
          <p className="text-gray-500 mt-1">Monitor live synchronization activity</p>
        </div>
        <div className="flex items-center space-x-2">
          {isConnected ? (
            <>
              <Wifi className="w-5 h-5 text-green-500" />
              <span className="text-sm text-green-600 font-medium">Live</span>
            </>
          ) : (
            <>
              <WifiOff className="w-5 h-5 text-red-500" />
              <span className="text-sm text-red-600 font-medium">Disconnected</span>
            </>
          )}
        </div>
      </div>

      {/* Live Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="card relative overflow-hidden">
          <div className="absolute top-0 right-0 w-20 h-20 bg-primary-50 rounded-full -mr-10 -mt-10"></div>
          <div className="relative">
            <p className="text-sm text-gray-500">Events/sec</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">{liveStats.eventsPerSecond}</p>
            <div className="mt-2 flex items-center text-sm text-green-600">
              <ArrowUpRight className="w-4 h-4 mr-1" />
              <span>Live</span>
            </div>
          </div>
        </div>

        <div className="card relative overflow-hidden">
          <div className="absolute top-0 right-0 w-20 h-20 bg-green-50 rounded-full -mr-10 -mt-10"></div>
          <div className="relative">
            <p className="text-sm text-gray-500">Active Syncs</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">{liveStats.activeSyncs}</p>
            <div className="mt-2 flex items-center">
              <span className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></span>
              <span className="text-sm text-green-600">In progress</span>
            </div>
          </div>
        </div>

        <div className="card relative overflow-hidden">
          <div className="absolute top-0 right-0 w-20 h-20 bg-yellow-50 rounded-full -mr-10 -mt-10"></div>
          <div className="relative">
            <p className="text-sm text-gray-500">Queue Size</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">{liveStats.queueSize}</p>
            <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-yellow-500 h-2 rounded-full transition-all duration-500"
                style={{ width: `${Math.min(liveStats.queueSize / 2, 100)}%` }}
              ></div>
            </div>
          </div>
        </div>

        <div className="card relative overflow-hidden">
          <div className="absolute top-0 right-0 w-20 h-20 bg-purple-50 rounded-full -mr-10 -mt-10"></div>
          <div className="relative">
            <p className="text-sm text-gray-500">Avg Latency</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">{liveStats.avgLatency}ms</p>
            <div className="mt-2 text-sm text-gray-500">
              <span className="text-green-600 font-medium">Excellent</span> performance
            </div>
          </div>
        </div>
      </div>

      {/* Activity Feed */}
      <div className="card">
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
            <Activity className="w-5 h-5 text-primary-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900">Activity Feed</h3>
        </div>

        <div className="space-y-3">
          {activities.map((activity) => (
            <div 
              key={activity.id} 
              className="flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <div className="mt-0.5">
                {getStatusIcon(activity.status)}
              </div>
              <div className="flex-1">
                <div className="flex items-center space-x-2">
                  <span className={`px-2 py-0.5 rounded text-xs font-medium ${getTypeColor(activity.type)}`}>
                    {activity.type.toUpperCase()}
                  </span>
                  <span className="font-medium text-gray-900">{activity.app}</span>
                </div>
                <p className="text-sm text-gray-600 mt-1">{activity.message}</p>
              </div>
              <div className="flex items-center text-sm text-gray-400">
                <Clock className="w-3 h-3 mr-1" />
                {activity.time}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
