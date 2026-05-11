import { Routes, Route } from 'react-router-dom'
import { Layout } from './components/Layout'
import { Dashboard } from './pages/Dashboard'
import { Connections } from './pages/Connections'
import { ContextMapping } from './pages/ContextMapping'
import { SyncHistory } from './pages/SyncHistory'
import { Settings } from './pages/Settings'
import { ApiKeys } from './pages/ApiKeys'
import { Profile } from './pages/Profile'
import { Applications } from './pages/Applications'
import { ActivityMonitor } from './pages/ActivityMonitor'
import { Help } from './pages/Help'
import { About } from './pages/About'
import { NotFound } from './pages/NotFound'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route path="connections" element={<Connections />} />
        <Route path="context-mapping" element={<ContextMapping />} />
        <Route path="sync-history" element={<SyncHistory />} />
        <Route path="settings" element={<Settings />} />
        <Route path="api-keys" element={<ApiKeys />} />
        <Route path="profile" element={<Profile />} />
        <Route path="applications" element={<Applications />} />
        <Route path="activity" element={<ActivityMonitor />} />
        <Route path="help" element={<Help />} />
        <Route path="about" element={<About />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default App
