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

const INITIAL_SETTINGS = {
  profile: { name: 'Alex Rivera', email: 'alex@autoflow.io' },
  prefs: { runFailures: true, weeklyDigest: false, productUpdates: true },
  twoFactor: false,
}

const THEME_KEY = 'autoflow-theme'

function getViewFromHash() {
  if (typeof window === 'undefined') return 'overview'
  const hash = window.location.hash.replace('#', '')
  return VIEW_IDS.includes(hash) ? hash : 'overview'
}

// Light is the documented default; only an explicit stored choice opts in to
// dark. The same key is read by the inline script in index.html so the class
// is applied before first paint.
function getInitialTheme() {
  if (typeof window === 'undefined') return 'light'
  try {
    return window.localStorage.getItem(THEME_KEY) === 'dark' ? 'dark' : 'light'
  } catch {
    return 'light'
  }
}

export default function App() {
  const [view, setView] = useState(getViewFromHash)
  const [newAutoOpen, setNewAutoOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [theme, setTheme] = useState(getInitialTheme)
  // Lists and settings are lifted so state survives navigation — pages
  // unmount on every route change, which reset them to seed data before.
  const [integrations, setIntegrations] = useState(initialIntegrations)
  const [automations, setAutomations] = useState(initialAutomations)
  const [settings, setSettings] = useState(INITIAL_SETTINGS)

  useEffect(() => {
    const onHash = () => {
      setView(getViewFromHash())
      setNewAutoOpen(false)
      setQuery('')
      // No element in the document has an id matching a view name, so the
      // browser does not scroll on hash change and the previous page's
      // offset is kept. Reset it explicitly. Instant, not smooth, so it is
      // unaffected by prefers-reduced-motion.
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  // Mirror the theme onto <html> for the CSS custom properties, persist it,
  // and keep the browser chrome in step.
  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle('dark', theme === 'dark')
    try {
      window.localStorage.setItem(THEME_KEY, theme)
    } catch {
      // Private browsing / storage disabled — the toggle still works for
      // this session, it just will not be remembered.
    }
    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) {
      meta.setAttribute('content', theme === 'dark' ? '#120F1F' : '#FAF5FF')
    }
  }, [theme])

  // The theme lives in localStorage, so two open tabs could otherwise disagree
  // until one of them reloaded. `storage` fires only in the tabs that did NOT
  // make the write, which is exactly the set that needs to catch up.
  useEffect(() => {
    const onStorage = (e) => {
      if (e.key !== THEME_KEY) return
      setTheme(e.newValue === 'dark' ? 'dark' : 'light')
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  const navigate = (v) => {
    if (!VIEW_IDS.includes(v)) return
    if (window.location.hash === `#${v}`) {
      setView(v)
    } else {
      window.location.hash = v
    }
    setNewAutoOpen(false)
    setQuery('')
  }

  const toggleTheme = () =>
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))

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
        <Automations
          items={automations}
          onToggle={toggleAutomation}
          query={query}
        />
      )
      break
    case 'runs':
      content = <Runs query={query} />
      break
    case 'integrations':
      content = (
        <Integrations
          items={integrations}
          onToggle={toggleIntegration}
          query={query}
        />
      )
      break
    case 'settings':
      content = <Settings settings={settings} onChange={setSettings} />
      break
    case 'overview':
    default:
      content = <Overview items={automations} query={query} />
      break
  }

  return (
    <ErrorBoundary>
      <AppShell
        currentView={view}
        onNewAutomation={() => setNewAutoOpen(true)}
        query={query}
        onQueryChange={setQuery}
        theme={theme}
        onToggleTheme={toggleTheme}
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
