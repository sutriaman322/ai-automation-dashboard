import { useState } from 'react'
import AppShell from './components/AppShell.jsx'
import Overview from './pages/Overview.jsx'
import Automations from './pages/Automations.jsx'
import Runs from './pages/Runs.jsx'
import Settings from './pages/Settings.jsx'

const VIEWS = {
  overview: Overview,
  automations: Automations,
  runs: Runs,
  settings: Settings,
}

export default function App() {
  const [view, setView] = useState('overview')
  const View = VIEWS[view] ?? Overview
  return (
    <AppShell currentView={view} onNavigate={setView}>
      <View />
    </AppShell>
  )
}
