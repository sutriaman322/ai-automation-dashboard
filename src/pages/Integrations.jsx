import { useState } from 'react'
import { Check, Plus } from 'lucide-react'
import EmptyState from '../components/ui/EmptyState.jsx'
import FilterPills from '../components/ui/FilterPills.jsx'
import IconTile from '../components/ui/IconTile.jsx'
import PageHeader from '../components/ui/PageHeader.jsx'
import StatusChip from '../components/ui/StatusChip.jsx'
import {
  BUTTON_PRIMARY_SM,
  BUTTON_SECONDARY_SM,
  CARD,
} from '../components/ui/styles.js'

export default function Integrations({ items = [], onToggle, query = '' }) {
  const [filter, setFilter] = useState('all')
  const q = query.trim().toLowerCase()

  const categories = [
    'all',
    ...Array.from(new Set(items.map((i) => i.category))),
  ]
  const options = categories.map((cat) => ({
    id: cat,
    label: cat === 'all' ? 'All' : cat,
  }))

  const visible = items.filter((i) => {
    if (filter !== 'all' && i.category !== filter) return false
    if (
      q &&
      !`${i.name} ${i.description} ${i.category}`
        .toLowerCase()
        .includes(q)
    ) {
      return false
    }
    return true
  })

  let emptyMessage = 'No integrations yet.'
  if (q) emptyMessage = `No integrations match "${query.trim()}".`
  else if (filter !== 'all') {
    emptyMessage = 'No integrations in this category.'
  }

  return (
    <div className="space-y-lg">
      <PageHeader
        eyebrow="Connections"
        title="Integrations."
        description="Connect the services your automations talk to."
      />

      <FilterPills
        options={options}
        value={filter}
        onChange={setFilter}
        label="Filter integrations by category"
        resultCount={visible.length}
        resultNoun="integrations"
      />

      {visible.length === 0 ? (
        <EmptyState>{emptyMessage}</EmptyState>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-md">
          {visible.map((item) => {
            const Icon = item.icon
            return (
              <article key={item.id} className={`${CARD} p-lg flex flex-col`}>
                <div className="flex items-start justify-between gap-sm">
                  <IconTile icon={Icon} />
                  {item.connected && (
                    <StatusChip tone="success" icon={Check}>
                      Connected
                    </StatusChip>
                  )}
                </div>

                <h2 className="mt-md text-body-md font-semibold text-ink">
                  {item.name}
                </h2>
                {/* Capped so one long description cannot stretch the whole grid
                    row — matches the Automations card. `flex-1` still pushes
                    the footer to the bottom of each card. */}
                <p className="mt-xxs text-body-sm text-body flex-1 line-clamp-2">
                  {item.description}
                </p>

                <div className="mt-lg pt-md border-t border-hairline flex items-center justify-between gap-sm">
                  <span className="text-caption text-body">{item.category}</span>
                  {item.connected ? (
                    <button
                      type="button"
                      onClick={() => onToggle(item.id)}
                      aria-label={`Disconnect ${item.name}`}
                      className={`${BUTTON_SECONDARY_SM} inline-flex items-center`}
                    >
                      Disconnect
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onToggle(item.id)}
                      aria-label={`Connect ${item.name}`}
                      className={`${BUTTON_PRIMARY_SM} inline-flex items-center gap-xxs`}
                    >
                      <Plus size={12} strokeWidth={2.5} aria-hidden="true" />
                      Connect
                    </button>
                  )}
                </div>
              </article>
            )
          })}
        </div>
      )}
    </div>
  )
}
