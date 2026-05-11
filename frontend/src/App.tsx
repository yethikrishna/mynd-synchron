import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuthStore } from './stores/authStore'

// Pages
import Landing from './pages/Landing'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import SyncChannels from './pages/SyncChannels'
import AgentConnections from './pages/AgentConnections'
import ConflictResolution from './pages/ConflictResolution'
import TeamManagement from './pages/TeamManagement'
import Settings from './pages/Settings'
import Billing from './pages/Billing'
import ApiDocs from './pages/ApiDocs'
import Onboarding from './pages/Onboarding'

// Components
import Layout from './components/Layout'

function PrivateRoute({ children }: { children: React.ReactNode }) {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated)
  return isAuthenticated ? <>{children}</> : <Navigate to="/login" />
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/onboarding" element={<Onboarding />} />
      
      <Route
        path="/dashboard"
        element={
          <PrivateRoute>
            <Layout>
              <Dashboard />
            </Layout>
          </PrivateRoute>
        }
      />
      <Route
        path="/sync-channels"
        element={
          <PrivateRoute>
            <Layout>
              <SyncChannels />
            </Layout>
          </PrivateRoute>
        }
      />
      <Route
        path="/agent-connections"
        element={
          <PrivateRoute>
            <Layout>
              <AgentConnections />
            </Layout>
          </PrivateRoute>
        }
      />
      <Route
        path="/conflicts"
        element={
          <PrivateRoute>
            <Layout>
              <ConflictResolution />
            </Layout>
          </PrivateRoute>
        }
      />
      <Route
        path="/team"
        element={
          <PrivateRoute>
            <Layout>
              <TeamManagement />
            </Layout>
          </PrivateRoute>
        }
      />
      <Route
        path="/settings"
        element={
          <PrivateRoute>
            <Layout>
              <Settings />
            </Layout>
          </PrivateRoute>
        }
      />
      <Route
        path="/billing"
        element={
          <PrivateRoute>
            <Layout>
              <Billing />
            </Layout>
          </PrivateRoute>
        }
      />
      <Route
        path="/api-docs"
        element={
          <PrivateRoute>
            <Layout>
              <ApiDocs />
            </Layout>
          </PrivateRoute>
        }
      />
    </Routes>
  )
}

export default App
