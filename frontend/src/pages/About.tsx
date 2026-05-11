import { Heart, Code, Users, Shield, Github, Twitter, Globe } from 'lucide-react'

export function About() {
  const stats = [
    { label: 'Active Users', value: '10,000+' },
    { label: 'Sync Operations', value: '1M+' },
    { label: 'Applications', value: '12+' },
    { label: 'Open Source', value: 'MIT' },
  ]

  const team = [
    { name: 'Yethi Krishna', role: 'Founder & Lead Developer', avatar: 'YK' },
    { name: 'Sarah Chen', role: 'Backend Engineer', avatar: 'SC' },
    { name: 'Marcus Johnson', role: 'Frontend Developer', avatar: 'MJ' },
    { name: 'Emily Rodriguez', role: 'UX Designer', avatar: 'ER' },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">About MYND Synchron</h1>
        <p className="text-gray-500 mt-1">Learn about our mission and team</p>
      </div>

      {/* Hero */}
      <div className="card bg-gradient-to-br from-mynd-purple/5 to-mynd-cyan/5">
        <div className="text-center py-8">
          <h2 className="text-3xl font-bold bg-gradient-to-r from-mynd-purple to-mynd-cyan bg-clip-text text-transparent">
            MYND Synchron
          </h2>
          <p className="text-xl text-gray-600 mt-2">Cross-Application Context Synchronizer</p>
          <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
            MYND Synchron is an open-source, high-performance context synchronization engine 
            that seamlessly connects your favorite applications. Built with Rust for speed, 
            TypeScript for reliability, and designed for the future of work.
          </p>
          <div className="flex items-center justify-center space-x-6 mt-8">
            <span className="text-sm text-gray-500">Version 1.0.0</span>
            <span className="text-gray-300">•</span>
            <span className="text-sm text-gray-500">Built with ❤️</span>
            <span className="text-gray-300">•</span>
            <span className="text-sm text-gray-500">MIT License</span>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat, idx) => (
          <div key={idx} className="card text-center">
            <p className="text-3xl font-bold text-primary-600">{stat.value}</p>
            <p className="text-sm text-gray-500 mt-1">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Mission */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Our Mission</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center p-4">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <Code className="w-6 h-6 text-blue-600" />
            </div>
            <h4 className="font-semibold text-gray-900">Open Source</h4>
            <p className="text-sm text-gray-500 mt-2">
              Fully transparent and community-driven. Contribute, audit, or modify the code as needed.
            </p>
          </div>
          <div className="text-center p-4">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <Shield className="w-6 h-6 text-green-600" />
            </div>
            <h4 className="font-semibold text-gray-900">Privacy First</h4>
            <p className="text-sm text-gray-500 mt-2">
              Your data stays yours. End-to-end encryption and self-hosting options.
            </p>
          </div>
          <div className="text-center p-4">
            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <Users className="w-6 h-6 text-purple-600" />
            </div>
            <h4 className="font-semibold text-gray-900">Community Driven</h4>
            <p className="text-sm text-gray-500 mt-2">
              Built for the community, with feedback from thousands of active users.
            </p>
          </div>
        </div>
      </div>

      {/* Team */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Our Team</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {team.map((member, idx) => (
            <div key={idx} className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-600 rounded-full flex items-center justify-center mx-auto mb-3 text-white text-lg font-bold">
                {member.avatar}
              </div>
              <h4 className="font-semibold text-gray-900">{member.name}</h4>
              <p className="text-sm text-gray-500">{member.role}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Links */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Connect With Us</h3>
        <div className="flex items-center space-x-4">
          <a href="#" className="flex items-center space-x-2 px-4 py-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors">
            <Github className="w-5 h-5" />
            <span className="text-sm font-medium">GitHub</span>
          </a>
          <a href="#" className="flex items-center space-x-2 px-4 py-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors">
            <Twitter className="w-5 h-5" />
            <span className="text-sm font-medium">Twitter</span>
          </a>
          <a href="#" className="flex items-center space-x-2 px-4 py-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors">
            <Globe className="w-5 h-5" />
            <span className="text-sm font-medium">Website</span>
          </a>
        </div>
      </div>

      {/* Footer */}
      <div className="text-center text-sm text-gray-500 py-4">
        <p className="flex items-center justify-center">
          Made with <Heart className="w-4 h-4 mx-1 text-red-500" /> by the MYND Synchron Team
        </p>
        <p className="mt-1">© 2026 MYND Synchron. All rights reserved.</p>
      </div>
    </div>
  )
}
