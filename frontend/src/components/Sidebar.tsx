import { NavLink, useLocation } from 'react-router-dom'
import {
  LayoutDashboard,
  RefreshCw,
  Bot,
  AlertTriangle,
  Users,
  Settings,
  CreditCard,
  FileCode,
} from 'lucide-react'

interface SidebarProps {
  isOpen: boolean
}

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Sync Channels', href: '/sync-channels', icon: RefreshCw },
  { name: 'Agent Connections', href: '/agent-connections', icon: Bot },
  { name: 'Conflict Resolution', href: '/conflicts', icon: AlertTriangle },
  { name: 'Team Management', href: '/team', icon: Users },
  { name: 'Settings', href: '/settings', icon: Settings },
  { name: 'Billing', href: '/billing', icon: CreditCard },
  { name: 'API Docs', href: '/api-docs', icon: FileCode },
]

export default function Sidebar({ isOpen }: SidebarProps) {
  const location = useLocation()

  return (
    <aside
      className={`fixed left-0 top-16 h-[calc(100vh-4rem)] w-64 bg-white border-r border-secondary-200 transition-transform duration-300 z-40 ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      }`}
    >
      <nav className="p-4 space-y-1">
        {navigation.map((item) => {
          const isActive = location.pathname === item.href
          const Icon = item.icon
          return (
            <NavLink
              key={item.name}
              to={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-primary-50 text-primary-700'
                  : 'text-secondary-600 hover:bg-secondary-50 hover:text-secondary-900'
              }`}
            >
              <Icon className="w-5 h-5" />
              {item.name}
            </NavLink>
          )
        })}
      </nav>
    </aside>
  )
}
