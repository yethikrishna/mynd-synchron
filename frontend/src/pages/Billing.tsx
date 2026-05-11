import { CreditCard, Check, Calendar, Download } from 'lucide-react'

const plans = [
  { id: 'starter', name: 'Starter', price: 0, features: ['3 Sync Channels', '5 Agent Connections', 'Basic Conflict Resolution', 'Community Support'], current: false },
  { id: 'professional', name: 'Professional', price: 49, features: ['Unlimited Sync Channels', 'Unlimited Agents', 'Advanced Conflict Resolution', 'Priority Support', 'Team Management'], current: true },
  { id: 'enterprise', name: 'Enterprise', price: null, features: ['Everything in Pro', 'Dedicated Infrastructure', 'SLA Guarantee', '24/7 Support', 'Custom Integrations'], current: false },
]

const invoices = [
  { id: 'INV-001', date: '2026-05-01', amount: 49, status: 'Paid' },
  { id: 'INV-002', date: '2026-04-01', amount: 49, status: 'Paid' },
  { id: 'INV-003', date: '2026-03-01', amount: 49, status: 'Paid' },
]

export default function Billing() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-secondary-900">Billing</h1>
        <p className="text-secondary-500">Manage your subscription and payment methods</p>
      </div>

      {/* Current Plan */}
      <div className="card p-6 bg-gradient-to-r from-primary-50 to-primary-100 border-primary-200">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-primary-700 font-medium">Current Plan</p>
            <h3 className="text-2xl font-bold text-primary-900">Professional</h3>
            <p className="text-primary-700">$49/month • Renews on May 15, 2026</p>
          </div>
          <button className="btn-primary bg-white text-primary-700 hover:bg-primary-50">
            Upgrade Plan
          </button>
        </div>
      </div>

      {/* Plans */}
      <div className="grid grid-cols-3 gap-6">
        {plans.map((plan) => (
          <div key={plan.id} className={`card p-6 ${plan.current ? 'border-primary-500 border-2' : ''}`}>
            {plan.current && (
              <span className="inline-block px-2 py-1 bg-primary-100 text-primary-700 text-xs font-medium rounded-full mb-4">
                Current Plan
              </span>
            )}
            <h3 className="text-xl font-semibold text-secondary-900 mb-2">{plan.name}</h3>
            <p className="text-3xl font-bold text-secondary-900 mb-6">
              {plan.price !== null ? `$${plan.price}` : 'Custom'}
              {plan.price !== null && <span className="text-base font-normal text-secondary-500">/mo</span>}
            </p>
            <ul className="space-y-3 mb-6">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-center gap-2 text-secondary-600">
                  <Check className="w-4 h-4 text-success-600" />
                  {feature}
                </li>
              ))}
            </ul>
            <button className={plan.current ? 'btn-secondary w-full' : 'btn-primary w-full'}>
              {plan.current ? 'Current Plan' : plan.price === null ? 'Contact Sales' : 'Switch Plan'}
            </button>
          </div>
        ))}
      </div>

      {/* Payment Method */}
      <div className="card">
        <div className="card-header flex items-center justify-between">
          <h3 className="font-semibold text-secondary-900">Payment Method</h3>
          <button className="btn-secondary text-sm">Update</button>
        </div>
        <div className="card-body">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-secondary-100 rounded-lg">
              <CreditCard className="w-6 h-6 text-secondary-600" />
            </div>
            <div>
              <p className="font-medium text-secondary-900">Visa •••• 4242</p>
              <p className="text-sm text-secondary-500">Expires 12/28</p>
            </div>
          </div>
        </div>
      </div>

      {/* Billing History */}
      <div className="card">
        <div className="card-header">
          <h3 className="font-semibold text-secondary-900">Billing History</h3>
        </div>
        <div className="card-body">
          <table className="w-full">
            <thead>
              <tr className="text-left text-sm text-secondary-500">
                <th className="pb-3 font-medium">Invoice</th>
                <th className="pb-3 font-medium">Date</th>
                <th className="pb-3 font-medium">Amount</th>
                <th className="pb-3 font-medium">Status</th>
                <th className="pb-3 font-medium text-right">Download</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-secondary-100">
              {invoices.map((invoice) => (
                <tr key={invoice.id}>
                  <td className="py-3 font-medium text-secondary-900">{invoice.id}</td>
                  <td className="py-3 text-secondary-600 flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    {invoice.date}
                  </td>
                  <td className="py-3 font-medium text-secondary-900">${invoice.amount}</td>
                  <td className="py-3">
                    <span className="px-2 py-1 bg-success-50 text-success-700 text-xs font-medium rounded-full">
                      {invoice.status}
                    </span>
                  </td>
                  <td className="py-3 text-right">
                    <button className="p-2 hover:bg-secondary-100 rounded-lg transition-colors">
                      <Download className="w-4 h-4 text-secondary-500" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
