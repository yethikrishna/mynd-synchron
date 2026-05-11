import { useState } from 'react'
import { User, Bell, Shield, Key, Database } from 'lucide-react'
import { useAuthStore } from '../stores/authStore'

const sections = [
  { id: 'profile', name: 'Profile', icon: User },
  { id: 'notifications', name: 'Notifications', icon: Bell },
  { id: 'security', name: 'Security', icon: Shield },
  { id: 'api-keys', name: 'API Keys', icon: Key },
  { id: 'data', name: 'Data Management', icon: Database },
]

export default function Settings() {
  const [activeSection, setActiveSection] = useState('profile')
  const { user } = useAuthStore()

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-secondary-900">Settings</h1>
        <p className="text-secondary-500">Manage your account and application settings</p>
      </div>

      <div className="flex gap-6">
        {/* Sidebar */}
        <div className="w-56 shrink-0">
          <nav className="space-y-1">
            {sections.map((section) => {
              const Icon = section.icon
              return (
                <button
                  key={section.id}
                  onClick={() => setActiveSection(section.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    activeSection === section.id
                      ? 'bg-primary-50 text-primary-700'
                      : 'text-secondary-600 hover:bg-secondary-50 hover:text-secondary-900'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  {section.name}
                </button>
              )
            })}
          </nav>
        </div>

        {/* Content */}
        <div className="flex-1">
          <div className="card">
            <div className="card-header">
              <h3 className="font-semibold text-secondary-900">
                {sections.find((s) => s.id === activeSection)?.name}
              </h3>
            </div>
            <div className="card-body space-y-6">
              {activeSection === 'profile' && (
                <>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-secondary-700 mb-1">Full Name</label>
                      <input type="text" defaultValue={user?.name} className="input" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-secondary-700 mb-1">Email</label>
                      <input type="email" defaultValue={user?.email} className="input" />
                    </div>
                  </div>
                  <button className="btn-primary">Save Changes</button>
                </>
              )}

              {activeSection === 'notifications' && (
                <div className="space-y-4">
                  {['Email notifications', 'Push notifications', 'Sync alerts', 'Conflict alerts'].map((item) => (
                    <div key={item} className="flex items-center justify-between">
                      <span className="text-secondary-700">{item}</span>
                      <input type="checkbox" defaultChecked className="w-5 h-5 text-primary-600 rounded" />
                    </div>
                  ))}
                </div>
              )}

              {activeSection === 'security' && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-secondary-700 mb-1">Current Password</label>
                    <input type="password" className="input" placeholder="••••••••" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-secondary-700 mb-1">New Password</label>
                    <input type="password" className="input" placeholder="••••••••" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-secondary-700 mb-1">Confirm New Password</label>
                    <input type="password" className="input" placeholder="••••••••" />
                  </div>
                  <button className="btn-primary">Update Password</button>
                </div>
              )}

              {activeSection === 'api-keys' && (
                <div className="space-y-4">
                  <div className="p-4 bg-secondary-50 rounded-lg flex items-center justify-between">
                    <div>
                      <p className="font-medium text-secondary-900">Production API Key</p>
                      <p className="text-sm text-secondary-500 font-mono">sk_live_••••••••••••••••</p>
                    </div>
                    <button className="btn-secondary">Regenerate</button>
                  </div>
                  <div className="p-4 bg-secondary-50 rounded-lg flex items-center justify-between">
                    <div>
                      <p className="font-medium text-secondary-900">Test API Key</p>
                      <p className="text-sm text-secondary-500 font-mono">sk_test_••••••••••••••••</p>
                    </div>
                    <button className="btn-secondary">Regenerate</button>
                  </div>
                  <button className="btn-primary">Create New Key</button>
                </div>
              )}

              {activeSection === 'data' && (
                <div className="space-y-4">
                  <p className="text-secondary-600">Manage your data and export options.</p>
                  <div className="flex gap-3">
                    <button className="btn-secondary">Export All Data</button>
                    <button className="btn-danger">Delete Account</button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
