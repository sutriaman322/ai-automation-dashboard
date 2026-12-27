import Sidebar from './Sidebar.jsx'
import TopBar from './TopBar.jsx'
import BottomNav from './BottomNav.jsx'

export default function AppShell({
  currentView,
  onNewAutomation,
  query,
  onQueryChange,
  theme,
  onToggleTheme,
  children,
}) {
  return (
    <div className="min-h-dvh flex bg-canvas-soft text-ink">
      {/* The sidebar puts a brand link, four primary links and a Settings link
          ahead of the content on every page, so the first focusable element
          here is a skip link. Hidden with a transform rather than sr-only so it
          reliably becomes visible on focus.

          The click is handled in JS deliberately: `href="#main-content"` would
          fire a hashchange, and App maps any unrecognised hash to `overview` —
          so skipping from Settings would navigate away instead of skipping. */}
      <a
        href="#main-content"
        onClick={(e) => {
          e.preventDefault()
          const main = document.getElementById('main-content')
          main?.focus()
          main?.scrollIntoView()
        }}
        className="fixed left-sm top-sm z-50 inline-flex h-10 -translate-y-24 items-center rounded-sm bg-primary px-md text-body-sm font-medium text-on-primary transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>

      <Sidebar currentView={currentView} />
      <div className="flex-1 flex flex-col min-w-0">
        <TopBar
          currentView={currentView}
          onNewAutomation={onNewAutomation}
          query={query}
          onQueryChange={onQueryChange}
          theme={theme}
          onToggleTheme={onToggleTheme}
        />
        {/* tabIndex={-1} makes the element programmatically focusable, which is
            what the skip link targets. */}
        <main
          id="main-content"
          tabIndex={-1}
          className="flex-1 min-w-0 px-md sm:px-lg lg:px-xl pt-lg pb-[calc(4rem_+_env(safe-area-inset-bottom,0px)_+_1.5rem)] sm:pb-lg"
        >
          {children}
        </main>
      </div>
      <BottomNav currentView={currentView} />
    </div>
  )
}
