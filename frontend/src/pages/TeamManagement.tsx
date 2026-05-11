import { useState } from 'react'
import { Users, Plus, Mail, Shield, Trash2 } from 'lucide-react'

interface TeamMember {
  id: string
  name: string
  email: string
  role: 'owner' | 'admin' | 'member'
  avatar?: string
  status: 'active' | 'pending'
}

const mockMembers: TeamMember[] = [
  { id: '1', name: 'John Doe', email: 'john@example.com', role: 'owner', status: 'active' },
  { id: '2', name: 'Jane Smith', email: 'jane@example.com', role: 'admin', status: 'active' },
  { id: '3', name: 'Bob Wilson', email: 'bob@example.com', role: 'member', status: 'active' },
  { id: '4', name: 'Alice Brown', email: 'alice@example.com', role: 'member', status: 'pending' },
]

export default function TeamManagement() {
  const [members, setMembers] = useState<TeamMember[]>(mockMembers)
  const [showInvite, setShowInvite] = useState(false)
  const [inviteEmail, setInviteEmail] = useState('')
  const [inviteRole, setInviteRole] = useState<'admin' | 'member'>('member')

  const handleInvite = () => {
    setMembers([
      ...members,
      {
        id: Date.now().toString(),
        name: inviteEmail.split('@')[0],
        email: inviteEmail,
        role: inviteRole,
        status: 'pending',
      },
    ])
    setShowInvite(false)
    setInviteEmail('')
  }

  const roleColors = {
    owner: 'bg-primary-100 text-primary-700',
    admin: 'bg-warning-100 text-warning-700',
    member: 'bg-secondary-100 text-secondary-700',
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-secondary-900">Team Management</h1>
          <p className="text-secondary-500">Manage your team members and their permissions</p>
        </div>
        <button onClick={() => setShowInvite(true)} className="btn-primary">
          <Plus className="w-4 h-4 mr-2" />
          Invite Member
        </button>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="card p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary-50 rounded-lg">
              <Users className="w-5 h-5 text-primary-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-secondary-900">{members.length}</p>
              <p className="text-sm text-secondary-500">Total Members</p>
            </div>
          </div>
        </div>
        <div className="card p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-success-50 rounded-lg">
              <Shield className="w-5 h-5 text-success-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-secondary-900">
                {members.filter((m) => m.status === 'active').length}
              </p>
              <p className="text-sm text-secondary-500">Active Members</p>
            </div>
          </div>
        </div>
        <div className="card p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-warning-50 rounded-lg">
              <Mail className="w-5 h-5 text-warning-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-secondary-900">
                {members.filter((m) => m.status === 'pending').length}
              </p>
              <p className="text-sm text-secondary-500">Pending Invites</p>
            </div>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-body">
          <table className="w-full">
            <thead>
              <tr className="text-left text-sm text-secondary-500">
                <th className="pb-3 font-medium">Member</th>
                <th className="pb-3 font-medium">Role</th>
                <th className="pb-3 font-medium">Status</th>
                <th className="pb-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-secondary-100">
              {members.map((member) => (
                <tr key={member.id}>
                  <td className="py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                        <span className="text-primary-700 font-medium">
                          {member.name.charAt(0).toUpperCase()}
                        </span>
                      </div>
                      <div>
                        <p className="font-medium text-secondary-900">{member.name}</p>
                        <p className="text-sm text-secondary-500">{member.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${roleColors[member.role]}`}>
                      {member.role}
                    </span>
                  </td>
                  <td className="py-4">
                    <span className={`inline-flex items-center gap-1 text-sm ${
                      member.status === 'active' ? 'text-success-600' : 'text-warning-600'
                    }`}>
                      <span className={`w-2 h-2 rounded-full ${
                        member.status === 'active' ? 'bg-success-500' : 'bg-warning-500'
                      }`}></span>
                      {member.status}
                    </span>
                  </td>
                  <td className="py-4 text-right">
                    <button className="p-2 hover:bg-secondary-100 rounded-lg transition-colors">
                      <Trash2 className="w-4 h-4 text-danger-500" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Invite Modal */}
      {showInvite && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-md">
            <h2 className="text-xl font-bold text-secondary-900 mb-4">Invite Team Member</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-secondary-700 mb-1">Email</label>
                <input
                  type="email"
                  value={inviteEmail}
                  onChange={(e) => setInviteEmail(e.target.value)}
                  className="input"
                  placeholder="colleague@example.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-secondary-700 mb-1">Role</label>
                <select
                  value={inviteRole}
                  onChange={(e) => setInviteRole(e.target.value as any)}
                  className="input"
                >
                  <option value="member">Member</option>
                  <option value="admin">Admin</option>
                </select>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-end gap-3">
              <button onClick={() => setShowInvite(false)} className="btn-secondary">
                Cancel
              </button>
              <button onClick={handleInvite} className="btn-primary">
                Send Invite
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
