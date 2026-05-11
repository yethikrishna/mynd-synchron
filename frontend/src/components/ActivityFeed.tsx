import { RefreshCw, Bot, User, AlertTriangle, Users } from 'lucide-react'
import { formatDistanceToNow } from 'date-fns'

interface Activity {
  id: string
  type: 'sync' | 'agent' | 'user' | 'conflict' | 'team'
  message: string
  timestamp: string
  user?: string
}

const mockActivities: Activity[] = [
  { id: '1', type: 'sync', message: 'Production Context Sync completed successfully', timestamp: new Date(Date.now() - 300000).toISOString() },
  { id: '2', type: 'agent', message: 'OpenAI GPT-4 connected to sync channel', timestamp: new Date(Date.now() - 600000).toISOString() },
  { id: '3', type: 'conflict', message: 'New data conflict detected in Research Pipeline', timestamp: new Date(Date.now() - 1800000).toISOString() },
  { id: '4', type: 'user', message: 'John joined the workspace', timestamp: new Date(Date.now() - 3600000).toISOString(), user: 'John' },
  { id: '5', type: 'team', message: 'New team member permissions updated', timestamp: new Date(Date.now() - 7200000).toISOString() },
]

const activityIcons = {
  sync: RefreshCw,
  agent: Bot,
  user: User,
  conflict: AlertTriangle,
  team: Users,
}

const activityColors = {
  sync: 'text-success-600 bg-success-50',
  agent: 'text-primary-600 bg-primary-50',
  user: 'text-secondary-600 bg-secondary-50',
  conflict: 'text-danger-600 bg-danger-50',
  team: 'text-warning-600 bg-warning-50',
}

export default function ActivityFeed() {
  return (
    <div className="card">
      <div className="card-header">
        <h3 className="font-semibold text-secondary-900">Recent Activity</h3>
      </div>
      <div className="card-body">
        <div className="space-y-4">
          {mockActivities.map((activity) => {
            const Icon = activityIcons[activity.type]
            return (
              <div key={activity.id} className="flex items-start gap-3">
                <div className={`p-2 rounded-lg ${activityColors[activity.type]}`}>
                  <Icon className="w-4 h-4" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-secondary-700">{activity.message}</p>
                  <p className="text-xs text-secondary-500 mt-1">
                    {formatDistanceToNow(new Date(activity.timestamp), { addSuffix: true })}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
