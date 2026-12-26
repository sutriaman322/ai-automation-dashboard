import { Check, Plus } from 'lucide-react'
import { integrations } from '../data/integrations.js'

export default function Integrations() {
  return (
    <div className="space-y-lg">
      <header>
        <p className="text-caption font-mono text-mute uppercase tracking-[0.08em]">
          Connections
        </p>
        <h2 className="mt-xxs text-display-lg font-semibold text-ink">
          Integrations.
        </h2>
        <p className="mt-xs text-body-md text-body max-w-[560px]">
          Connect the services your automations talk to.
        </p>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-md">
        {integrations.map((item) => {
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
                <span className="text-caption text-mute font-mono">
                  {item.category}
                </span>
                {item.connected ? (
                  <button
                    type="button"
                    className="inline-flex items-center h-8 px-sm rounded-sm text-body-sm font-medium text-ink bg-canvas border border-hairline hover:bg-canvas-soft-2 transition-colors"
                  >
                    Manage
                  </button>
                ) : (
                  <button
                    type="button"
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
    </div>
  )
}
