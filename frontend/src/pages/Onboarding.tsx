import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Check, ArrowRight, RefreshCw, Bot, Users, Zap } from 'lucide-react'

const steps = [
  { id: 1, title: 'Welcome', icon: Zap },
  { id: 2, title: 'Connect Agents', icon: Bot },
  { id: 3, title: 'Create Sync Channel', icon: RefreshCw },
  { id: 4, title: 'Invite Team', icon: Users },
]

export default function Onboarding() {
  const [currentStep, setCurrentStep] = useState(1)
  const [selectedAgents, setSelectedAgents] = useState<string[]>([])
  const [channelName, setChannelName] = useState('')
  const [teamEmails, setTeamEmails] = useState('')
  const navigate = useNavigate()

  const agentOptions = ['OpenAI GPT-4', 'Anthropic Claude', 'GitHub Copilot', 'Notion AI', 'Perplexity']

  const handleNext = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1)
    } else {
      navigate('/dashboard')
    }
  }

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  return (
    <div className="min-h-screen bg-secondary-50 flex items-center justify-center p-6">
      <div className="w-full max-w-2xl">
        {/* Progress */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            {steps.map((step) => {
              const Icon = step.icon
              const isCompleted = currentStep > step.id
              const isCurrent = currentStep === step.id
              return (
                <div key={step.id} className="flex flex-col items-center">
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors ${
                      isCompleted
                        ? 'bg-success-500 text-white'
                        : isCurrent
                        ? 'bg-primary-600 text-white'
                        : 'bg-secondary-200 text-secondary-500'
                    }`}
                  >
                    {isCompleted ? <Check className="w-5 h-5" /> : <Icon className="w-5 h-5" />}
                  </div>
                  <span className={`mt-2 text-sm font-medium ${
                    isCurrent ? 'text-primary-600' : 'text-secondary-500'
                  }`}>
                    {step.title}
                  </span>
                </div>
              )
            })}
          </div>
          <div className="h-2 bg-secondary-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-primary-600 transition-all duration-300"
              style={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* Content */}
        <div className="card p-8">
          {/* Step 1: Welcome */}
          {currentStep === 1 && (
            <div className="text-center py-8">
              <div className="w-20 h-20 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Zap className="w-10 h-10 text-primary-600" />
              </div>
              <h2 className="text-2xl font-bold text-secondary-900 mb-4">
                Welcome to MYND SYNCHRON!
              </h2>
              <p className="text-secondary-600 mb-8 max-w-md mx-auto">
                Let's get you set up with your cross-application context synchronizer.
                This will only take a few minutes.
              </p>
              <div className="space-y-3 text-left max-w-sm mx-auto">
                {['Connect your AI agents', 'Create sync channels', 'Invite your team'].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-success-600" />
                    <span className="text-secondary-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Step 2: Connect Agents */}
          {currentStep === 2 && (
            <div>
              <h2 className="text-xl font-bold text-secondary-900 mb-2">Connect your agents</h2>
              <p className="text-secondary-600 mb-6">Select the AI agents you want to synchronize</p>
              
              <div className="grid grid-cols-2 gap-3 mb-6">
                {agentOptions.map((agent) => (
                  <button
                    key={agent}
                    onClick={() => setSelectedAgents(prev =>
                      prev.includes(agent)
                        ? prev.filter(a => a !== agent)
                        : [...prev, agent]
                    )}
                    className={`p-4 rounded-lg border-2 text-left transition-colors ${
                      selectedAgents.includes(agent)
                        ? 'border-primary-500 bg-primary-50'
                        : 'border-secondary-200 hover:border-secondary-300'
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <Bot className="w-4 h-4 text-primary-600" />
                      <span className="font-medium text-secondary-900">{agent}</span>
                    </div>
                    {selectedAgents.includes(agent) && (
                      <Check className="w-4 h-4 text-success-600 ml-auto" />
                    )}
                  </button>
                ))}
              </div>
              
              <p className="text-sm text-secondary-500">
                Selected: {selectedAgents.length} agent{selectedAgents.length !== 1 ? 's' : ''}
              </p>
            </div>
          )}

          {/* Step 3: Create Sync Channel */}
          {currentStep === 3 && (
            <div>
              <h2 className="text-xl font-bold text-secondary-900 mb-2">Create your first sync channel</h2>
              <p className="text-secondary-600 mb-6">Channels keep your agents in sync</p>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-secondary-700 mb-1">
                    Channel Name
                  </label>
                  <input
                    type="text"
                    value={channelName}
                    onChange={(e) => setChannelName(e.target.value)}
                    className="input"
                    placeholder="Production Context Sync"
                  />
                </div>
                
                {selectedAgents.length > 0 && (
                  <div>
                    <label className="block text-sm font-medium text-secondary-700 mb-2">
                      Agents in this channel
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {selectedAgents.map((agent) => (
                        <span
                          key={agent}
                          className="px-3 py-1 bg-primary-50 text-primary-700 rounded-full text-sm"
                        >
                          {agent}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Step 4: Invite Team */}
          {currentStep === 4 && (
            <div>
              <h2 className="text-xl font-bold text-secondary-900 mb-2">Invite your team</h2>
              <p className="text-secondary-600 mb-6">Collaborate with your team members</p>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-secondary-700 mb-1">
                    Email addresses (comma separated)
                  </label>
                  <textarea
                    value={teamEmails}
                    onChange={(e) => setTeamEmails(e.target.value)}
                    className="input min-h-[100px]"
                    placeholder="colleague1@example.com, colleague2@example.com"
                  />
                </div>
                
                <div className="p-4 bg-secondary-50 rounded-lg">
                  <p className="text-sm text-secondary-600">
                    <Users className="w-4 h-4 inline mr-2" />
                    You can always invite more team members later from the Team Management page.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Navigation */}
          <div className="mt-8 flex items-center justify-between">
            <button
              onClick={handleBack}
              className={`btn-secondary ${currentStep === 1 ? 'invisible' : ''}`}
            >
              Back
            </button>
            <button onClick={handleNext} className="btn-primary">
              {currentStep === 4 ? 'Go to Dashboard' : 'Continue'}
              <ArrowRight className="w-4 h-4 ml-2" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
