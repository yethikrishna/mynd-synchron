import { Link } from 'react-router-dom'
import { RefreshCw, Bot, Shield, Zap, ArrowRight, Check } from 'lucide-react'

export default function Landing() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-sm border-b border-secondary-200 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">M</span>
            </div>
            <span className="font-bold text-secondary-900">MYND SYNCHRON</span>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/login" className="text-sm font-medium text-secondary-600 hover:text-secondary-900">
              Login
            </Link>
            <Link to="/register" className="btn-primary">
              Get Started
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-50 rounded-full mb-6">
            <Zap className="w-4 h-4 text-primary-600" />
            <span className="text-sm font-medium text-primary-700">Layer 6 Enterprise Platform</span>
          </div>
          <h1 className="text-5xl font-bold text-secondary-900 mb-6 leading-tight">
            Cross-Application Context<br />
            <span className="text-primary-600">Synchronizer</span> for Autonomous Agents
          </h1>
          <p className="text-xl text-secondary-600 max-w-2xl mx-auto mb-8">
            Seamlessly sync context, state, and data across all your AI agents and applications.
            Eliminate silos, resolve conflicts automatically, and maintain consistent context.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link to="/register" className="btn-primary text-lg px-8 py-3">
              Start Free Trial
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
            <Link to="/login" className="btn-secondary text-lg px-8 py-3">
              View Demo
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-6 bg-secondary-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-secondary-900 mb-4">Enterprise-Grade Synchronization</h2>
            <p className="text-secondary-600 max-w-2xl mx-auto">
              Built for the MYND Layer 6 platform, providing robust context synchronization for autonomous agent ecosystems.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="card p-8">
              <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mb-6">
                <RefreshCw className="w-6 h-6 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-secondary-900 mb-3">Real-Time Sync</h3>
              <p className="text-secondary-600">
                WebSocket-powered real-time synchronization across all connected agents and applications.
              </p>
            </div>

            <div className="card p-8">
              <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mb-6">
                <Bot className="w-6 h-6 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-secondary-900 mb-3">Agent Orchestration</h3>
              <p className="text-secondary-600">
                Connect and manage multiple AI agents with unified context and permission controls.
              </p>
            </div>

            <div className="card p-8">
              <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mb-6">
                <Shield className="w-6 h-6 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-secondary-900 mb-3">Conflict Resolution</h3>
              <p className="text-secondary-600">
                Advanced conflict detection and resolution engine with AI-powered merge strategies.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-secondary-900 mb-4">Simple, Transparent Pricing</h2>
            <p className="text-secondary-600">Start free, scale as you grow.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="card p-8">
              <h3 className="text-xl font-semibold text-secondary-900 mb-2">Starter</h3>
              <p className="text-4xl font-bold text-secondary-900 mb-6">$0<span className="text-lg font-normal text-secondary-500">/mo</span></p>
              <ul className="space-y-3 mb-8">
                {['3 Sync Channels', '5 Agent Connections', 'Basic Conflict Resolution', 'Community Support'].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-secondary-600">
                    <Check className="w-5 h-5 text-success-600" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link to="/register" className="btn-secondary w-full">Get Started</Link>
            </div>

            <div className="card p-8 border-primary-500 border-2 relative">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-primary-600 text-white text-xs font-medium rounded-full">
                Popular
              </div>
              <h3 className="text-xl font-semibold text-secondary-900 mb-2">Professional</h3>
              <p className="text-4xl font-bold text-secondary-900 mb-6">$49<span className="text-lg font-normal text-secondary-500">/mo</span></p>
              <ul className="space-y-3 mb-8">
                {['Unlimited Sync Channels', 'Unlimited Agents', 'Advanced Conflict Resolution', 'Priority Support', 'Team Management'].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-secondary-600">
                    <Check className="w-5 h-5 text-success-600" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link to="/register" className="btn-primary w-full">Start Free Trial</Link>
            </div>

            <div className="card p-8">
              <h3 className="text-xl font-semibold text-secondary-900 mb-2">Enterprise</h3>
              <p className="text-4xl font-bold text-secondary-900 mb-6">Custom</p>
              <ul className="space-y-3 mb-8">
                {['Everything in Pro', 'Dedicated Infrastructure', 'SLA Guarantee', '24/7 Support', 'Custom Integrations'].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-secondary-600">
                    <Check className="w-5 h-5 text-success-600" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link to="/register" className="btn-secondary w-full">Contact Sales</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 bg-secondary-900 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">M</span>
              </div>
              <span className="font-bold">MYND SYNCHRON</span>
            </div>
            <p className="text-secondary-400 text-sm">© 2026 MYND Foundation. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
