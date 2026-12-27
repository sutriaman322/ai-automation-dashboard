import { useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import EmptyState from '../components/ui/EmptyState.jsx'
import FilterPills from '../components/ui/FilterPills.jsx'
import IconTile from '../components/ui/IconTile.jsx'
import PageHeader from '../components/ui/PageHeader.jsx'
import StatusChip from '../components/ui/StatusChip.jsx'
import { BUTTON_SECONDARY_SM, CARD } from '../components/ui/styles.js'
import { runs } from '../data/runs.js'

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'active', label: 'Active' },
  { id: 'paused', label: 'Paused' },
]

// runs is newest-first, so the first match for an automation is its latest.
const lastRunFor = (id) =>
  runs.find((r) => r.automationId === id)?.started ?? 'Never'

// Extracted so the render filter and the focus-restore effect cannot drift.
const matches = (item, filter, q) => {
  if (filter !== 'all' && item.status !== filter) return false
  if (q && !`${item.name} ${item.description}`.toLowerCase().includes(q)) {
    return false
  }
  return true
}

export default function Automations({ items = [], onToggle, query = '' }) {
  const [filter, setFilter] = useState('all')
  const [toggledId, setToggledId] = useState(null)
  const filtersRef = useRef(null)
  const q = query.trim().toLowerCase()

  const visible = items.filter((i) => matches(i, filter, q))

  // Pausing under the Active filter removes the card, taking the focused
  // button with it. Put focus back on the filter control rather than letting
  // it fall to <body>. Depends on primitives and the stable `items` array —
  // not on `visible`, which is rebuilt every render.
  useEffect(() => {
    if (!toggledId) return
    const toggled = items.find((i) => i.id === toggledId)
    const stillVisible = toggled ? matches(toggled, filter, q) : false
    setToggledId(null)
    if (!stillVisible) {
      filtersRef.current
        ?.querySelector('button[aria-pressed="true"]')
        ?.focus()
    }
  }, [toggledId, items, filter, q])

  const handleToggle = (id) => {
    setToggledId(id)
    onToggle(id)
  }

  let emptyMessage = 'No automations yet.'
  if (q) emptyMessage = `No automations match "${query.trim()}".`
  else if (filter !== 'all') emptyMessage = 'No automations match this filter.'

  return (
    <div className="space-y-lg">
      <PageHeader
        eyebrow="Workflows"
        title="Automations."
        description="Everything that runs on a trigger in this workspace."
      />

      <div ref={filtersRef}>
        <FilterPills
          options={FILTERS}
          value={filter}
          onChange={setFilter}
          label="Filter automations by status"
          resultCount={visible.length}
          resultNoun="automations"
        />
      </div>

      {visible.length === 0 ? (
        <EmptyState>{emptyMessage}</EmptyState>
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
                        {/* Clipped names are unrecoverable otherwise — the
                            full string exists only in the DOM. */}
                        <h2
                          className="text-body-md font-semibold text-ink truncate"
                          title={a.name}
                        >
                          {a.name}
                        </h2>
                        {/* Capped so a long description cannot grow the card
                            and make the list ragged. */}
                        <p className="mt-xxs text-body-sm text-body line-clamp-2">
                          {a.description}
                        </p>
                      </div>
                      <StatusChip tone={active ? 'success' : 'neutral'}>
                        {active ? 'Active' : 'Paused'}
                      </StatusChip>
                    </div>

                    <div className="mt-md flex items-center justify-between gap-sm">
                      <span className="text-caption text-body truncate">
                        {a.trigger} · {lastRunFor(a.id)}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleToggle(a.id)}
                        aria-label={`${active ? 'Pause' : 'Resume'} ${a.name}`}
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
