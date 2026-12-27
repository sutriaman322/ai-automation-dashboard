import { useEffect, useRef, useState } from 'react'
import {
  Search,
  Bell,
  Plus,
  X,
  Zap,
  AlertCircle,
  GitBranch,
} from 'lucide-react'
import NotificationsMenu from './NotificationsMenu.jsx'
import ThemeToggle from './ThemeToggle.jsx'
import { GLASS } from './ui/styles.js'

const TITLES = {
  overview: 'Overview',
  automations: 'Automations',
  runs: 'Runs',
  integrations: 'Integrations',
  settings: 'Settings',
}

// Stable identities so a caller that omits these props does not get a fresh
// function on every render.
const noop = () => {}

const INITIAL_NOTIFICATIONS = [
  {
    id: 'n1',
    kind: 'success',
    icon: Zap,
    title: 'Automation deployed',
    body: 'Inbound ticket triage was published to production.',
    time: '2m ago',
    read: false,
  },
  {
    id: 'n2',
    kind: 'warning',
    icon: AlertCircle,
    title: 'Run failed',
    body: 'Refund detector — run_5d8f1e exited with code 1.',
    time: '26m ago',
    read: false,
  },
  {
    id: 'n3',
    kind: 'info',
    icon: GitBranch,
    title: 'New integration available',
    body: 'PostgreSQL is now supported in Integrations.',
    time: '1h ago',
    read: true,
  },
]

export default function TopBar({
  currentView,
  onNewAutomation,
  query = '',
  onQueryChange = noop,
  theme = 'light',
  onToggleTheme = noop,
}) {
  const [notifOpen, setNotifOpen] = useState(false)
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS)
  const unreadCount = notifications.filter((n) => !n.read).length
  const searchRef = useRef(null)
  const notifWrapRef = useRef(null)
  const bellRef = useRef(null)
  const notifWasOpenRef = useRef(false)

  // Settings has no filterable list, so the field is not rendered there.
  const showSearch = currentView !== 'settings'

  // Cmd/Ctrl+K focuses the search input.
  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        if (!searchRef.current) return
        e.preventDefault()
        searchRef.current.focus()
        searchRef.current.select?.()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])

  // Close the notifications panel on outside click or Escape.
  useEffect(() => {
    if (!notifOpen) return
    const onClick = (e) => {
      if (!notifWrapRef.current?.contains(e.target)) setNotifOpen(false)
    }
    const onKey = (e) => {
      if (e.key === 'Escape') setNotifOpen(false)
    }
    document.addEventListener('mousedown', onClick)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onClick)
      document.removeEventListener('keydown', onKey)
    }
  }, [notifOpen])

  // The panel unmounts when it closes, so whatever was focused inside it — a
  // row, "Mark all read", or "Close" — no longer exists and the browser drops
  // focus to <body>. Return it to the bell.
  //
  // Skipped when focus has already moved to something meaningful (an outside
  // click on a focusable element), so a deliberate click elsewhere is not
  // hijacked. `notifWasOpenRef` distinguishes the opening flip from the
  // closing one, so this never fires on initial mount.
  useEffect(() => {
    if (notifWasOpenRef.current && !notifOpen) {
      const active = document.activeElement
      if (!active || active === document.body) {
        bellRef.current?.focus()
      }
    }
    notifWasOpenRef.current = notifOpen
  }, [notifOpen])

  const markRead = (id) =>
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n)),
    )
  const markAllRead = () =>
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))

  return (
    /* Full-width sticky bar with page content scrolling beneath it — the
       canonical case for the GLASS tier. */
    <header
      className={`${GLASS} sticky top-0 z-20 border-b border-hairline pt-[env(safe-area-inset-top,0px)]`}
    >
      {/* Positioned wrapper spans both rows, so the notifications panel drops
          below the mobile search row instead of overlapping it. */}
      <div className="relative">
        <div className="h-16 px-md sm:px-lg flex items-center gap-sm">
          {/* The page's real title is the <h1> in PageHeader. This is the
              nav-bar label, so it must not be a heading. */}
          <p className="text-body-md font-display font-semibold text-ink flex-1 min-w-0 truncate">
            {TITLES[currentView] ?? 'Overview'}
          </p>

          {showSearch && (
            <div className="hidden md:flex items-center gap-xs px-sm h-9 w-[280px] lg:w-[360px] rounded-sm border border-hairline bg-canvas text-body-sm text-mute transition-colors focus-within:border-primary">
              <Search size={14} className="shrink-0" aria-hidden="true" />
              <input
                ref={searchRef}
                type="search"
                aria-label="Search"
                placeholder="Search..."
                value={query}
                onChange={(e) => onQueryChange(e.target.value)}
                className="flex-1 bg-transparent outline-none placeholder:text-mute text-ink min-w-0"
              />
              {query ? (
                <button
                  type="button"
                  onClick={() => onQueryChange('')}
                  aria-label="Clear search"
                  className="inline-flex items-center justify-center w-6 h-6 -mr-[2px] rounded-xs text-body hover:text-ink transition-colors"
                >
                  <X size={14} aria-hidden="true" />
                </button>
              ) : (
                <kbd className="hidden lg:inline-flex items-center rounded-xs border border-hairline px-[4px] text-caption font-mono text-mute">
                  ⌘K
                </kbd>
              )}
            </div>
          )}

          <ThemeToggle theme={theme} onToggle={onToggleTheme} />

          <div ref={notifWrapRef}>
            <button
              ref={bellRef}
              type="button"
              onClick={() => setNotifOpen((v) => !v)}
              aria-expanded={notifOpen}
              aria-controls={notifOpen ? 'notifications-panel' : undefined}
              aria-label={
                unreadCount > 0
                  ? `Notifications, ${unreadCount} unread`
                  : 'Notifications'
              }
              className="relative inline-flex items-center justify-center w-11 h-11 sm:w-9 sm:h-9 rounded-sm text-body hover:bg-canvas-soft-2 transition-colors"
            >
              <Bell size={16} aria-hidden="true" />
              {unreadCount > 0 && (
                /* Primary, not Error. Unread is a brand state, not a failure —
                   `--error` is reserved for destructive and failed states, and
                   using it here put an alarm red in a violet/cyan system. */
                <span
                  className="absolute top-2 right-2 sm:top-1.5 sm:right-1.5 w-[6px] h-[6px] rounded-full bg-primary"
                  aria-hidden="true"
                />
              )}
            </button>

            {notifOpen && (
              <NotificationsMenu
                items={notifications}
                onMarkRead={markRead}
                onMarkAllRead={markAllRead}
                onClose={() => setNotifOpen(false)}
              />
            )}
          </div>

          {/* Accent/CTA fill with black label text — white on accent fails
              4.5:1. See BUTTON_CTA in ui/styles.js. */}
          <button
            type="button"
            onClick={onNewAutomation}
            aria-label="New automation"
            className="inline-flex items-center gap-xs h-11 sm:h-9 px-sm rounded-sm bg-accent text-on-accent text-body-sm font-semibold hover:opacity-90 transition-opacity"
          >
            <Plus size={14} strokeWidth={2.5} aria-hidden="true" />
            <span className="hidden sm:inline">New Automation</span>
          </button>
        </div>

        {/* Full-width search below md — the compact bar has no room for it. */}
        {showSearch && (
          <div className="md:hidden px-md sm:px-lg pb-sm">
            <div className="flex items-center gap-xs px-sm h-10 rounded-sm border border-hairline bg-canvas text-body-sm text-mute transition-colors focus-within:border-primary">
              <Search size={14} className="shrink-0" aria-hidden="true" />
              <input
                type="search"
                aria-label="Search"
                placeholder="Search..."
                value={query}
                onChange={(e) => onQueryChange(e.target.value)}
                className="flex-1 bg-transparent outline-none placeholder:text-mute text-ink min-w-0"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => onQueryChange('')}
                  aria-label="Clear search"
                  className="inline-flex items-center justify-center w-8 h-8 -mr-xs rounded-xs text-body hover:text-ink transition-colors"
                >
                  <X size={14} aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
