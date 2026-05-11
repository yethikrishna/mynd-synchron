import { Link } from 'react-router-dom'
import { Home, AlertTriangle } from 'lucide-react'

export function NotFound() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="text-center">
        <div className="w-20 h-20 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <AlertTriangle className="w-10 h-10 text-yellow-600" />
        </div>
        <h1 className="text-6xl font-bold text-gray-900">404</h1>
        <h2 className="text-2xl font-semibold text-gray-700 mt-2">Page Not Found</h2>
        <p className="text-gray-500 mt-4 max-w-md mx-auto">
          The page you're looking for doesn't exist or has been moved. 
          Check the URL or navigate back to the dashboard.
        </p>
        <div className="mt-8 flex items-center justify-center space-x-4">
          <Link to="/" className="btn-primary flex items-center space-x-2">
            <Home className="w-4 h-4" />
            <span>Go to Dashboard</span>
          </Link>
          <button onClick={() => window.history.back()} className="btn-secondary">
            Go Back
          </button>
        </div>
      </div>
    </div>
  )
}
