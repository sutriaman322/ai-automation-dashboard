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

export default function Sidebar({ currentView }) {
  const settingsActive = currentView === 'settings'
  return (
    <aside
      className="hidden sm:flex flex-col w-[240px] shrink-0 bg-canvas border-r border-hairline sticky top-0 h-screen"
      aria-label="Primary navigation"
    >
      <div className="h-16 px-md flex items-center border-b border-hairline shrink-0">
        <a
          href="#overview"
          className="flex items-center gap-xs text-body-md font-semibold text-ink"
        >
          <span className="inline-flex items-center justify-center w-7 h-7 rounded-sm bg-ink text-on-primary">
            <Bot size={16} strokeWidth={2} />
          </span>
          <span>Autoflow</span>
        </a>
      </div>

      <nav className="flex-1 px-sm py-md space-y-xxs overflow-y-auto">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon
          const active = currentView === item.id
          return (
            <a
              key={item.id}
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
                  className="absolute left-0 top-1/2 -translate-y-1/2 h-5 w-[2px] rounded-full bg-ink"
                  aria-hidden="true"
                />
              )}
              <Icon size={16} className="shrink-0" />
              <span>{item.label}</span>
            </a>
          )
        })}
      </nav>

      <div className="px-sm py-md border-t border-hairline shrink-0">
        <a
          href="#settings"
          aria-current={settingsActive ? 'page' : undefined}
          className={`relative w-full flex items-center gap-sm px-sm h-10 rounded-sm text-body-sm font-medium text-left transition-colors ${
            settingsActive
              ? 'bg-canvas-soft-2 text-ink'
              : 'text-body hover:bg-canvas-soft-2 hover:text-ink'
          }`}
        >
          {settingsActive && (
            <span
              className="absolute left-0 top-1/2 -translate-y-1/2 h-5 w-[2px] rounded-full bg-ink"
              aria-hidden="true"
            />
          )}
          <Settings size={16} className="shrink-0" />
          <span>Settings</span>
        </a>
      </div>
    </aside>
  )
}
