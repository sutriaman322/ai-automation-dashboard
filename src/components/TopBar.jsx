import { Search, Bell, Plus } from 'lucide-react'

const TITLES = {
  overview: 'Overview',
  automations: 'Automations',
  runs: 'Runs',
  integrations: 'Integrations',
  settings: 'Settings',
}

export default function TopBar({ currentView, onNewAutomation }) {
  return (
    <header className="sticky top-0 z-20 bg-canvas/90 backdrop-blur border-b border-hairline pt-[env(safe-area-inset-top,0px)]">
      <div className="h-16 px-md sm:px-lg flex items-center gap-sm">
        <h1 className="text-body-md font-semibold text-ink flex-1 min-w-0 truncate">
          {TITLES[currentView] ?? 'Overview'}
        </h1>

        <div className="hidden md:flex items-center gap-xs px-sm h-9 w-[280px] lg:w-[360px] rounded-sm border border-hairline bg-canvas text-body-sm text-mute">
          <Search size={14} className="shrink-0" />
          <input
            type="search"
            placeholder="Search automations..."
            className="flex-1 bg-transparent outline-none placeholder:text-mute text-ink min-w-0"
          />
          <kbd className="hidden lg:inline-flex items-center rounded-xs border border-hairline px-[4px] text-caption font-mono text-mute">
            ⌘K
          </kbd>
        </div>

        <button
          type="button"
          className="inline-flex items-center justify-center w-11 h-11 sm:w-9 sm:h-9 rounded-sm text-body hover:bg-canvas-soft-2 transition-colors"
          aria-label="Notifications"
        >
          <Bell size={16} />
        </button>

        <button
          type="button"
          onClick={onNewAutomation}
          className="inline-flex items-center gap-xs h-11 sm:h-9 px-sm rounded-sm bg-ink text-on-primary text-body-sm font-medium hover:opacity-90 transition-opacity"
        >
          <Plus size={14} strokeWidth={2.5} />
          <span className="hidden sm:inline">New Automation</span>
        </button>
      </div>
    </header>
  )
}
