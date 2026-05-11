import { useState } from 'react'
import { HelpCircle, Search, Book, MessageSquare, Video, FileText, ChevronDown, ChevronUp, ExternalLink } from 'lucide-react'

const faqs = [
  {
    question: 'How do I connect a new application?',
    answer: 'Go to the Connections page, click "Add Connection", select your application from the dropdown, enter the required API credentials, and click "Connect". The application will be available for synchronization immediately.'
  },
  {
    question: 'What is context mapping?',
    answer: 'Context mapping defines how data fields from one application correspond to fields in another application. This allows MYND Synchron to intelligently translate and synchronize data between different systems while maintaining semantic meaning.'
  },
  {
    question: 'How are conflicts resolved?',
    answer: 'MYND Synchron uses an advanced conflict resolution algorithm that can be configured in Settings. Options include: automatic resolution (latest change wins), manual review, or source priority. You can also define custom resolution rules for specific field types.'
  },
  {
    question: 'Is my data secure?',
    answer: 'Yes. All data is encrypted in transit using TLS 1.3 and at rest using AES-256. API keys are stored securely using hashicorp vault. We never store your actual application data - only the metadata needed for synchronization.'
  },
  {
    question: 'Can I run MYND Synchron locally?',
    answer: 'Yes! MYND Synchron is fully open-source and can be self-hosted. See the installation guide for Docker deployment instructions. You can also build from source if you prefer.'
  },
  {
    question: 'What applications are supported?',
    answer: 'MYND Synchron currently supports Notion, Obsidian, Slack, Discord, Gmail, GitHub, Linear, Figma, Miro, Todoist, Roam Research, and Airtable. We are continuously adding new integrations based on community feedback.'
  }
]

const resources = [
  { icon: Book, title: 'Documentation', description: 'Complete API and user guides', link: '#' },
  { icon: Video, title: 'Video Tutorials', description: 'Step-by-step video walkthroughs', link: '#' },
  { icon: MessageSquare, title: 'Community Forum', description: 'Get help from other users', link: '#' },
  { icon: FileText, title: 'API Reference', description: 'Developer documentation', link: '#' },
]

export function Help() {
  const [searchTerm, setSearchTerm] = useState('')
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null)

  const filteredFaqs = faqs.filter(faq => 
    faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
    faq.answer.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Help & Documentation</h1>
        <p className="text-gray-500 mt-1">Find answers and learn how to use MYND Synchron</p>
      </div>

      {/* Search */}
      <div className="card">
        <div className="relative">
          <Search className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 transform -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search help articles..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input pl-12 py-3 text-lg"
          />
        </div>
      </div>

      {/* Resources */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {resources.map((resource, idx) => {
          const Icon = resource.icon
          return (
            <div key={idx} className="card hover:shadow-md transition-shadow cursor-pointer">
              <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4">
                <Icon className="w-6 h-6 text-primary-600" />
              </div>
              <h3 className="font-semibold text-gray-900">{resource.title}</h3>
              <p className="text-sm text-gray-500 mt-1">{resource.description}</p>
              <div className="mt-4 flex items-center text-sm text-primary-600 font-medium">
                <span>Learn more</span>
                <ExternalLink className="w-4 h-4 ml-1" />
              </div>
            </div>
          )
        })}
      </div>

      {/* FAQ Section */}
      <div className="card">
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
            <HelpCircle className="w-5 h-5 text-primary-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900">Frequently Asked Questions</h3>
        </div>

        <div className="space-y-3">
          {filteredFaqs.map((faq, idx) => (
            <div key={idx} className="border border-gray-200 rounded-lg overflow-hidden">
              <button
                onClick={() => setExpandedFaq(expandedFaq === idx ? null : idx)}
                className="w-full px-4 py-3 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
              >
                <span className="font-medium text-gray-900">{faq.question}</span>
                {expandedFaq === idx ? (
                  <ChevronUp className="w-5 h-5 text-gray-400" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-gray-400" />
                )}
              </button>
              {expandedFaq === idx && (
                <div className="px-4 pb-4">
                  <p className="text-gray-600">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Contact Support */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-semibold">Still need help?</h3>
            <p className="text-primary-100 mt-1">Our support team is here to assist you</p>
          </div>
          <button className="bg-white text-primary-600 px-6 py-2 rounded-lg font-medium hover:bg-primary-50 transition-colors">
            Contact Support
          </button>
        </div>
      </div>
    </div>
  )
}
