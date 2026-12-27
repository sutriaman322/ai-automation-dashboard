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
    <div className="min-h-screen flex bg-canvas-soft text-ink">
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
        <main className="flex-1 min-w-0 px-md sm:px-lg lg:px-xl pt-lg pb-[calc(4rem_+_env(safe-area-inset-bottom,0px)_+_1.5rem)] sm:pb-lg">
          {children}
        </main>
      </div>
      <BottomNav currentView={currentView} />
    </div>
  )
}
