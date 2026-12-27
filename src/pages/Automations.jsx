import { useState } from 'react'
import { RefreshCw, Workflow } from 'lucide-react'
import EmptyState from '../components/ui/EmptyState.jsx'
import FilterPills from '../components/ui/FilterPills.jsx'
import IconTile from '../components/ui/IconTile.jsx'
import PageHeader from '../components/ui/PageHeader.jsx'
import StatusChip from '../components/ui/StatusChip.jsx'
import { CARD } from '../components/ui/styles.js'

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'active', label: 'Active' },
  { id: 'paused', label: 'Inactive' },
]

const matches = (item, filter, q) => {
  if (filter !== 'all' && item.status !== filter) return false
  if (q && !`${item.name} ${item.description}`.toLowerCase().includes(q)) {
    return false
  }
  return true
}

export default function Automations({
  items = [],
  query = '',
  loading = false,
  connected = false,
  error = '',
  onRefresh,
}) {
  const [filter, setFilter] = useState('all')
  const q = query.trim().toLowerCase()
  const visible = items.filter((item) => matches(item, filter, q))

  let emptyMessage = 'No workflows found in n8n.'
  if (q) emptyMessage = `No workflows match "${query.trim()}".`
  else if (filter !== 'all') emptyMessage = 'No workflows match this filter.'

  return (
    <div className="space-y-lg">
      <PageHeader
        eyebrow="n8n Workflows"
        title="Automations."
        description="Live workflow data from your n8n instance."
      />

      <div className="flex flex-wrap items-center justify-between gap-sm">
        <div className="flex items-center gap-xs text-body-sm">
          <span
            className={`h-2 w-2 rounded-full ${
              connected ? 'bg-emerald-500' : 'bg-amber-500'
            }`}
          />
          <span className="text-body">
            {loading ? 'Connecting to n8n...' : connected ? 'Connected to n8n' : 'Disconnected'}
          </span>
        </div>

        <button
          type="button"
          onClick={onRefresh}
          disabled={loading}
          className="inline-flex items-center gap-2 rounded-lg border border-hairline px-3 py-2 text-body-sm font-medium text-ink hover:bg-canvas-soft-2 disabled:opacity-50"
        >
          <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
          {loading ? 'Refreshing...' : 'Refresh'}
        </button>
      </div>

      {error && (
        <div
          role="alert"
          className="rounded-lg border border-amber-500/30 bg-amber-500/10 p-3 text-body-sm text-body"
        >
          Could not load live workflows: {error}
          <p className="mt-1">Showing the last available data, if any.</p>
        </div>
      )}

      <FilterPills
        options={FILTERS}
        value={filter}
        onChange={setFilter}
        label="Filter workflows by status"
        resultCount={visible.length}
        resultNoun="workflows"
      />

      {visible.length === 0 ? (
        <EmptyState>
          {loading ? 'Loading workflows...' : emptyMessage}
        </EmptyState>
      ) : (
        <ul className="space-y-sm">
          {visible.map((item) => {
            const active = item.status === 'active'

            return (
              <li key={item.id} className={`${CARD} p-lg`}>
                <div className="flex items-start gap-md">
                  <IconTile icon={item.icon || Workflow} />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-sm">
                      <div className="min-w-0">
                        <h2
                          className="truncate text-body-md font-semibold text-ink"
                          title={item.name}
                        >
                          {item.name}
                        </h2>
                        <p className="mt-xxs line-clamp-2 text-body-sm text-body">
                          {item.description || 'Workflow from n8n'}
                        </p>
                      </div>

                      <StatusChip tone={active ? 'success' : 'neutral'}>
                        {active ? 'Active' : 'Inactive'}
                      </StatusChip>
                    </div>

                    <div className="mt-md flex items-center justify-between gap-sm">
                      <span className="truncate text-caption text-body">
                        {item.trigger || 'n8n workflow'} · ID: {item.id}
                      </span>
                      <span className="shrink-0 text-caption text-body">
                        Read only
                      </span>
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
