import { useEffect, useState } from 'react'
import { Workflow } from 'lucide-react'
import AppShell from './components/AppShell.jsx'
import ErrorBoundary from './components/ErrorBoundary.jsx'
import NewAutomationModal from './components/NewAutomationModal.jsx'
import Overview from './pages/Overview.jsx'
import Automations from './pages/Automations.jsx'
import Runs from './pages/Runs.jsx'
import Integrations from './pages/Integrations.jsx'
import Settings from './pages/Settings.jsx'
import { integrations as initialIntegrations } from './data/integrations.js'
import { automations as initialAutomations } from './data/automations.js'

// Rendering needs to hand each view its own props, so this is a validity list
// rather than a component map.
const VIEW_IDS = [
  'overview',
  'automations',
  'runs',
  'integrations',
  'settings',
]

function getViewFromHash() {
  if (typeof window === 'undefined') return 'overview'
  const hash = window.location.hash.replace('#', '')
  return VIEW_IDS.includes(hash) ? hash : 'overview'
}

export default function App() {
  const [view, setView] = useState(getViewFromHash)
  const [newAutoOpen, setNewAutoOpen] = useState(false)
  // Both lists are lifted so state survives navigation — pages unmount on
  // every route change, which reset them to seed data before.
  const [integrations, setIntegrations] = useState(initialIntegrations)
  const [automations, setAutomations] = useState(initialAutomations)

  useEffect(() => {
    const onHash = () => {
      setView(getViewFromHash())
      setNewAutoOpen(false)
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  const navigate = (v) => {
    if (!VIEW_IDS.includes(v)) return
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

  const toggleAutomation = (id) =>
    setAutomations((prev) =>
      prev.map((a) =>
        a.id === id
          ? { ...a, status: a.status === 'active' ? 'paused' : 'active' }
          : a,
      ),
    )

  const handleCreateAutomation = (data) => {
    setAutomations((prev) => [
      {
        id: `auto_${Date.now().toString(36)}`,
        name: data.name,
        description: data.description || 'No description yet.',
        trigger:
          data.trigger.charAt(0).toUpperCase() + data.trigger.slice(1),
        status: 'active',
        icon: Workflow,
      },
      ...prev,
    ])
    setNewAutoOpen(false)
    navigate('automations')
  }

  let content
  switch (view) {
    case 'automations':
      content = (
        <Automations items={automations} onToggle={toggleAutomation} />
      )
      break
    case 'runs':
      content = <Runs />
      break
    case 'integrations':
      content = (
        <Integrations items={integrations} onToggle={toggleIntegration} />
      )
      break
    case 'settings':
      content = <Settings />
      break
    case 'overview':
    default:
      content = <Overview items={automations} />
      break
  }

  return (
    <ErrorBoundary>
      <AppShell
        currentView={view}
        onNewAutomation={() => setNewAutoOpen(true)}
      >
        {content}
      </AppShell>
      <NewAutomationModal
        open={newAutoOpen}
        onClose={() => setNewAutoOpen(false)}
        onCreate={handleCreateAutomation}
      />
    </ErrorBoundary>
  )
}
