import { useEffect, useState } from 'react'
import AppShell from './components/AppShell.jsx'
import ErrorBoundary from './components/ErrorBoundary.jsx'
import NewAutomationModal from './components/NewAutomationModal.jsx'
import Overview from './pages/Overview.jsx'
import Automations from './pages/Automations.jsx'
import Runs from './pages/Runs.jsx'
import Integrations from './pages/Integrations.jsx'
import Settings from './pages/Settings.jsx'
import { integrations as initialIntegrations } from './data/integrations.js'

const VIEWS = {
  overview: Overview,
  automations: Automations,
  runs: Runs,
  integrations: Integrations,
  settings: Settings,
}

function getViewFromHash() {
  if (typeof window === 'undefined') return 'overview'
  const hash = window.location.hash.replace('#', '')
  return VIEWS[hash] ? hash : 'overview'
}

export default function App() {
  const [view, setView] = useState(getViewFromHash)
  const [newAutoOpen, setNewAutoOpen] = useState(false)
  // Lifted out of Integrations so connect state survives navigation. The page
  // unmounts on every route change, which reset it to the seed data before.
  const [integrations, setIntegrations] = useState(initialIntegrations)

  useEffect(() => {
    const onHash = () => {
      setView(getViewFromHash())
      setNewAutoOpen(false)
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  const navigate = (v) => {
    if (!VIEWS[v]) return
    if (window.location.hash === `#${v}`) {
      setView(v)
    } else {
      window.location.hash = v
    }
    setNewAutoOpen(false)
  }

  const toggleIntegration = (id) =>
    setIntegrations((prev) =>
      prev.map((i) => (i.id === id ? { ...i, connected: !i.connected } : i)),
    )

  const handleCreateAutomation = (data) => {
    // Persisting to the Automations list would require lifting that state here.
    // For now we log and navigate to the Automations view.
    console.log('Created automation:', data)
    setNewAutoOpen(false)
    navigate('automations')
  }

  const View = VIEWS[view] ?? Overview

  return (
    <ErrorBoundary>
      <AppShell
        currentView={view}
        onNewAutomation={() => setNewAutoOpen(true)}
      >
        {view === 'integrations' ? (
          <Integrations items={integrations} onToggle={toggleIntegration} />
        ) : (
          <View />
        )}
      </AppShell>
      <NewAutomationModal
        open={newAutoOpen}
        onClose={() => setNewAutoOpen(false)}
        onCreate={handleCreateAutomation}
      />
    </ErrorBoundary>
  )
}
