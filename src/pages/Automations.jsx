import { useState } from 'react'
import { Pause, Play } from 'lucide-react'
import EmptyState from '../components/ui/EmptyState.jsx'
import FilterPills from '../components/ui/FilterPills.jsx'
import IconTile from '../components/ui/IconTile.jsx'
import PageHeader from '../components/ui/PageHeader.jsx'
import StatusChip from '../components/ui/StatusChip.jsx'
import { BUTTON_SECONDARY_SM, CARD } from '../components/ui/styles.js'

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'active', label: 'Active' },
  { id: 'paused', label: 'Paused' },
]

export default function Automations({ items, onToggle, query = '' }) {
  const [filter, setFilter] = useState('all')
  const q = query.trim().toLowerCase()

  const visible = items.filter((i) => {
    if (filter !== 'all' && i.status !== filter) return false
    if (q && !`${i.name} ${i.description}`.toLowerCase().includes(q)) {
      return false
    }
    return true
  })

  return (
    <div className="space-y-lg">
      <PageHeader
        eyebrow="Workflows"
        title="Automations."
        description="Everything that runs on a trigger in this workspace."
      />

      <FilterPills
        options={FILTERS}
        value={filter}
        onChange={setFilter}
        label="Filter automations by status"
        resultCount={visible.length}
        resultNoun="automations"
      />

      {visible.length === 0 ? (
        <EmptyState>
          {q
            ? `No automations match "${query.trim()}".`
            : 'No automations match this filter.'}
        </EmptyState>
      ) : (
        <ul className="space-y-sm">
          {visible.map((a) => {
            const active = a.status === 'active'
            return (
              <li key={a.id} className={`${CARD} p-lg`}>
                <div className="flex items-start gap-md">
                  <IconTile icon={a.icon} />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-sm">
                      <div className="min-w-0">
                        <p className="text-body-md font-semibold text-ink truncate">
                          {a.name}
                        </p>
                        <p className="mt-xxs text-body-sm text-body">
                          {a.description}
                        </p>
                      </div>
                      <StatusChip tone={active ? 'success' : 'neutral'}>
                        {active ? 'Active' : 'Paused'}
                      </StatusChip>
                    </div>

                    <div className="mt-md flex items-center justify-between gap-sm">
                      <span className="text-caption font-mono text-body">
                        {a.trigger}
                      </span>
                      <button
                        type="button"
                        onClick={() => onToggle(a.id)}
                        className={`${BUTTON_SECONDARY_SM} inline-flex items-center gap-xxs`}
                      >
                        {active ? (
                          <Pause size={12} strokeWidth={2.5} aria-hidden="true" />
                        ) : (
                          <Play size={12} strokeWidth={2.5} aria-hidden="true" />
                        )}
                        {active ? 'Pause' : 'Resume'}
                      </button>
                    </div>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
