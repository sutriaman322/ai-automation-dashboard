import {
  LayoutDashboard,
  Workflow,
  Play,
  Plug,
  Settings,
  Bot,
} from 'lucide-react'

const NAV_ITEMS = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'automations', label: 'Automations', icon: Workflow },
  { id: 'runs', label: 'Runs', icon: Play },
  { id: 'integrations', label: 'Integrations', icon: Plug },
]

const SETTINGS_ITEM = { id: 'settings', label: 'Settings', icon: Settings }

function NavRow({ item, active }) {
  const Icon = item.icon
  return (
    <a
      href={`#${item.id}`}
      aria-current={active ? 'page' : undefined}
      className={`relative w-full flex items-center gap-sm px-sm h-10 rounded-sm text-body-sm font-medium text-left transition-colors ${
        active
          ? 'bg-canvas-soft-2 text-ink'
          : 'text-body hover:bg-canvas-soft-2 hover:text-ink'
      }`}
    >
      {active && (
        <span
          className="absolute left-0 top-1/2 -translate-y-1/2 h-5 w-[2px] rounded-full bg-primary"
          aria-hidden="true"
        />
      )}
      <Icon size={16} className="shrink-0" aria-hidden="true" />
      <span>{item.label}</span>
    </a>
  )
}

export default function Sidebar({ currentView }) {
  return (
    /* h-dvh, not h-screen: on iOS Safari and landscape tablets 100vh is the
       LARGEST viewport, so a sticky sidebar sized to it would push the Account
       section below the visible area while the URL bar is showing. */
    <aside
      className="hidden sm:flex flex-col w-[240px] shrink-0 bg-canvas border-r border-hairline sticky top-0 h-dvh"
      aria-label="Sidebar"
    >
      <div className="h-16 px-md flex items-center border-b border-hairline shrink-0">
        <a
          href="#overview"
          className="flex items-center gap-xs text-body-md font-display font-semibold text-ink"
        >
          <span
            className="inline-flex items-center justify-center w-7 h-7 rounded-sm bg-primary text-on-primary"
            aria-hidden="true"
          >
            <Bot size={16} strokeWidth={2} />
          </span>
          <span>Autoflow</span>
        </a>
      </div>

      <nav
        className="flex-1 px-sm py-md space-y-xxs overflow-y-auto"
        aria-label="Primary"
      >
        {NAV_ITEMS.map((item) => (
          <NavRow key={item.id} item={item} active={currentView === item.id} />
        ))}
      </nav>

      <nav
        className="px-sm py-md border-t border-hairline shrink-0"
        aria-label="Account"
      >
        <NavRow item={SETTINGS_ITEM} active={currentView === 'settings'} />
      </nav>
    </aside>
  )
}
