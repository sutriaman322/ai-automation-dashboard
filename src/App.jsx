import { useCallback, useEffect, useState } from 'react'
import { API_BASE } from './config'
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

const VIEW_IDS = ['overview', 'automations', 'runs', 'integrations', 'settings']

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
  const [automations, setAutomations] = useState(initialAutomations)
  const integrations = initialIntegrations
  const [integrationState, setIntegrationState] = useState({})
  const [integrationsLoading, setIntegrationsLoading] = useState(true)
  const [settings, setSettings] = useState(INITIAL_SETTINGS)

  const [n8nConnected, setN8nConnected] = useState(false)
  const [n8nLoading, setN8nLoading] = useState(true)
  const [n8nError, setN8nError] = useState('')

  const refreshWorkflows = useCallback(async () => {
    setN8nLoading(true)
    setN8nError('')

    try {
      const response = await fetch(`${API_BASE}/api/workflows`)
      if (!response.ok) {
        throw new Error(`Backend HTTP ${response.status}`)
      }

      const result = await response.json()
      if (!Array.isArray(result.data)) {
        throw new Error('Format respons workflow tidak dikenali')
      }

      const liveWorkflows = result.data.map((workflow) => ({
        id: workflow.id,
        name: workflow.name || 'Untitled workflow',
        description: 'Workflow dari n8n',
        trigger: 'n8n workflow',
        status: workflow.active ? 'active' : 'paused',
        icon: Workflow,
      }))

      setAutomations(liveWorkflows)
      setN8nConnected(true)
    } catch (error) {
      setN8nConnected(false)
      setN8nError(error.message || 'Gagal mengambil workflow dari n8n')
    } finally {
      setN8nLoading(false)
    }
  }, [])

  useEffect(() => {
    refreshWorkflows()
  }, [refreshWorkflows])

  // Status integrasi selalu dibaca ulang dari backend — browser tidak pernah
  // menyimpan sendiri status "connected" atau kredensial.
  const refreshIntegrations = useCallback(async () => {
    setIntegrationsLoading(true)
    try {
      const response = await fetch(`${API_BASE}/api/integrations`)
      if (!response.ok) throw new Error(`Backend HTTP ${response.status}`)
      const result = await response.json()
      const map = {}
      for (const entry of result.data || []) map[entry.id] = entry
      setIntegrationState(map)
    } catch {
      setIntegrationState({})
    } finally {
      setIntegrationsLoading(false)
    }
  }, [])

  useEffect(() => {
    refreshIntegrations()
  }, [refreshIntegrations])

  useEffect(() => {
    if (view === 'integrations') refreshIntegrations()
  }, [view, refreshIntegrations])

  const callIntegration = useCallback(async (id, action, body) => {
    const url = action
      ? `${API_BASE}/api/integrations/${id}/${action}`
      : `${API_BASE}/api/integrations/${id}`
    const response = await fetch(url, {
      method: action ? 'POST' : 'DELETE',
      headers: body ? { 'Content-Type': 'application/json' } : undefined,
      body: body ? JSON.stringify(body) : undefined,
    })
    const result = await response.json().catch(() => ({}))
    if (!response.ok) throw new Error(result.error || `Backend HTTP ${response.status}`)
    setIntegrationState((prev) => ({ ...prev, [id]: result.data }))
    return result.data
  }, [])

  const connectIntegration = useCallback(
    async (id, values) => {
      const data = await callIntegration(id, 'connect', values)
      return { message: `${data.detail || 'Tersambung'} — ${id} siap dipakai.` }
    },
    [callIntegration],
  )

  const testIntegration = useCallback(
    async (id) => {
      const data = await callIntegration(id, 'test')
      return {
        message: data.status === 'connected'
          ? `OK: ${data.detail}`
          : `Gagal: ${data.lastError || 'tidak diketahui'}`,
      }
    },
    [callIntegration],
  )

  const disconnectIntegration = useCallback(
    async (id) => {
      await callIntegration(id, '')
      return { message: `${id}: kredensial dihapus dari server.` }
    },
    [callIntegration],
  )

  useEffect(() => {
    const onHash = () => {
      setView(getViewFromHash())
      setNewAutoOpen(false)
      setQuery('')
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle('dark', theme === 'dark')
    try {
      window.localStorage.setItem(THEME_KEY, theme)
    } catch {}
    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) {
      meta.setAttribute('content', theme === 'dark' ? '#120F1F' : '#FAF5FF')
    }
  }, [theme])

  useEffect(() => {
    const onStorage = (e) => {
      if (e.key === THEME_KEY) {
        setTheme(e.newValue === 'dark' ? 'dark' : 'light')
      }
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

  const handleCreateAutomation = (data) => {
    setAutomations((prev) => [
      {
        id: `auto_${Date.now().toString(36)}`,
        name: data.name,
        description: data.description || 'No description yet.',
        trigger: data.trigger.charAt(0).toUpperCase() + data.trigger.slice(1),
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
          query={query}
          loading={n8nLoading}
          connected={n8nConnected}
          error={n8nError}
          onRefresh={refreshWorkflows}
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
          state={integrationState}
          onConnect={connectIntegration}
          onTest={testIntegration}
          onDisconnect={disconnectIntegration}
          loading={integrationsLoading}
          query={query}
        />
      )
      break
    case 'settings':
      content = <Settings settings={settings} onChange={setSettings} />
      break
    case 'overview':
    default:
      content = (
        <Overview
          items={automations}
          query={query}
          loading={n8nLoading}
          connected={n8nConnected}
          error={n8nError}
          onRefresh={refreshWorkflows}
        />
      )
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
