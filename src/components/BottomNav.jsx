import {
  LayoutDashboard,
  Workflow,
  Play,
  Plug,
  Settings,
} from 'lucide-react'

const NAV_ITEMS = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'automations', label: 'Automations', icon: Workflow },
  { id: 'runs', label: 'Runs', icon: Play },
  { id: 'integrations', label: 'Integrations', icon: Plug },
  { id: 'settings', label: 'Settings', icon: Settings },
]

export default function BottomNav({ currentView }) {
  return (
    <nav
      className="sm:hidden fixed bottom-0 inset-x-0 z-30 bg-canvas border-t border-hairline"
      style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
      aria-label="Primary navigation"
    >
      <ul className="grid grid-cols-5 h-16">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon
          const active = currentView === item.id
          return (
            <li key={item.id}>
              {/* ring-inset: the first and last cells sit flush against the
                  viewport edge, so an outset ring would be clipped there.
                  text-primary-text, not text-primary: #7C3AED on the dark
                  canvas is 2.92:1. */}
              <a
                href={`#${item.id}`}
                aria-current={active ? 'page' : undefined}
                className={`relative w-full h-full flex flex-col items-center justify-center gap-[2px] text-caption font-medium transition-colors focus-visible:ring-inset ${
                  active ? 'text-primary-text' : 'text-body'
                }`}
              >
                {active && (
                  <span
                    className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-[2px] rounded-full bg-primary"
                    aria-hidden="true"
                  />
                )}
                <Icon
                  size={20}
                  strokeWidth={active ? 2.2 : 1.8}
                  aria-hidden="true"
                />
                <span className="truncate max-w-full px-1">{item.label}</span>
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
