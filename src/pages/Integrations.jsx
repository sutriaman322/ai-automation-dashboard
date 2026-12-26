import { useState } from 'react'
import { Check, Plus } from 'lucide-react'

export default function Integrations({ items, onToggle }) {
  const [filter, setFilter] = useState('all')

  const categories = [
    'all',
    ...Array.from(new Set(items.map((i) => i.category))),
  ]
  const visible =
    filter === 'all' ? items : items.filter((i) => i.category === filter)

  return (
    <div className="space-y-lg">
      <header>
        <p className="text-caption font-mono text-body uppercase tracking-[0.08em]">
          Connections
        </p>
        <h2 className="mt-xxs text-display-lg font-semibold text-ink">
          Integrations.
        </h2>
        <p className="mt-xs text-body-md text-body max-w-[560px]">
          Connect the services your automations talk to.
        </p>
      </header>

      <div
        className="flex flex-wrap items-center gap-xs"
        role="group"
        aria-label="Filter integrations by category"
      >
        {categories.map((cat) => {
          const active = filter === cat
          return (
            <button
              key={cat}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(cat)}
              className={`h-8 px-sm rounded-full text-body-sm font-medium transition-colors ${
                active
                  ? 'bg-ink text-on-primary'
                  : 'bg-canvas text-body border border-hairline hover:text-ink'
              }`}
            >
              {cat === 'all' ? 'All' : cat}
            </button>
          )
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        {visible.length} integrations shown
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-md">
        {visible.map((item) => {
          const Icon = item.icon
          return (
            <article
              key={item.id}
              className="bg-canvas rounded-md shadow-level-2 p-lg flex flex-col"
            >
              <div className="flex items-start justify-between gap-sm">
                <span
                  className="inline-flex items-center justify-center w-10 h-10 rounded-sm bg-canvas-soft-2 text-body shrink-0"
                  aria-hidden="true"
                >
                  <Icon size={18} />
                </span>
                {item.connected && (
                  <span className="inline-flex items-center gap-xxs h-6 px-xs rounded-full text-caption font-medium bg-[#e8f7f1] text-[#0a7a54]">
                    <Check size={12} strokeWidth={2.5} />
                    Connected
                  </span>
                )}
              </div>

              <h3 className="mt-md text-body-md font-semibold text-ink">
                {item.name}
              </h3>
              <p className="mt-xxs text-body-sm text-body flex-1">
                {item.description}
              </p>

              <div className="mt-lg pt-md border-t border-hairline flex items-center justify-between gap-sm">
                <span className="text-caption text-body font-mono">
                  {item.category}
                </span>
                {item.connected ? (
                  <button
                    type="button"
                    onClick={() => onToggle(item.id)}
                    className="inline-flex items-center h-8 px-sm rounded-sm text-body-sm font-medium text-ink bg-canvas border border-hairline hover:bg-canvas-soft-2 transition-colors"
                  >
                    Disconnect
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => onToggle(item.id)}
                    className="inline-flex items-center gap-xxs h-8 px-sm rounded-sm text-body-sm font-medium text-on-primary bg-ink hover:opacity-90 transition-opacity"
                  >
                    <Plus size={12} strokeWidth={2.5} />
                    Connect
                  </button>
                )}
              </div>
            </article>
          )
        })}
      </div>

      {visible.length === 0 && (
        <div className="bg-canvas rounded-md shadow-level-2 p-xl text-center text-body-sm text-body">
          No integrations in this category.
        </div>
      )}
    </div>
  )
}
