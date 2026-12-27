import { RefreshCw } from 'lucide-react'
import IconTile from '../components/ui/IconTile.jsx'
import PageHeader from '../components/ui/PageHeader.jsx'
import RunStatusChip from '../components/ui/RunStatusChip.jsx'
import StatusChip from '../components/ui/StatusChip.jsx'
import { CARD, EYEBROW } from '../components/ui/styles.js'
import { runs } from '../data/runs.js'

function Kpi({ label, value, hint }) {
  return (
    <div className={`${CARD} p-lg`}>
      <dt className={EYEBROW}>{label}</dt>
      <dd className="mt-xs">
        <span className="block text-display-md font-display font-semibold text-ink">
          {value}
        </span>
        {hint && (
          <span className="mt-xxs block text-body-sm text-body">{hint}</span>
        )}
      </dd>
    </div>
  )
}

export default function Overview({
  items = [],
  query = '',
  loading = false,
  connected = false,
  error = '',
  onRefresh,
}) {
  const q = query.trim().toLowerCase()

  const visibleItems = q
    ? items.filter((a) =>
        `${a.name} ${a.description}`.toLowerCase().includes(q),
      )
    : items

  const visibleRuns = q
    ? runs.filter((r) => `${r.automation} ${r.id}`.toLowerCase().includes(q))
    : runs

  const activeCount = visibleItems.filter((a) => a.status === 'active').length
  const inactiveCount = visibleItems.length - activeCount
  const succeeded = visibleRuns.filter((r) => r.status === 'success').length
  const failed = visibleRuns.filter((r) => r.status === 'failed').length
  const running = visibleRuns.filter((r) => r.status === 'running').length
  const finished = succeeded + failed
  const successRate =
    finished === 0 ? '—' : `${Math.round((succeeded / finished) * 100)}%`

  const lastRunFor = (id) =>
    runs.find((r) => r.automationId === id)?.started ?? 'Not available'

  return (
    <div className="space-y-lg">
      <PageHeader
        eyebrow="Dashboard"
        title="Overview."
        description="Live workflow status from your n8n instance."
      />

      <div className="flex flex-wrap items-center justify-between gap-sm">
        <div className="flex items-center gap-xs text-body-sm text-body">
          <span
            className={`h-2 w-2 rounded-full ${
              connected ? 'bg-emerald-500' : 'bg-amber-500'
            }`}
          />
          {loading
            ? 'Connecting to n8n...'
            : connected
              ? 'n8n connected'
              : 'n8n disconnected'}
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
        <p role="alert" className="text-body-sm text-amber-600">
          n8n connection error: {error}
        </p>
      )}

      <dl className="grid grid-cols-2 gap-md lg:grid-cols-4">
        <Kpi
          label="Active workflows"
          value={activeCount}
          hint={`${inactiveCount} inactive`}
        />
        <Kpi
          label="Runs recorded"
          value={visibleRuns.length}
          hint={`${failed} failed · Demo data`}
        />
        <Kpi
          label="Success rate"
          value={successRate}
          hint="Demo execution history"
        />
        <Kpi
          label="Running now"
          value={running}
          hint="Demo execution history"
        />
      </dl>

      <p className="sr-only" aria-live="polite">
        {q
          ? `${visibleItems.length} workflows and ${visibleRuns.length} runs match "${query.trim()}".`
          : ''}
      </p>

      <div className="grid grid-cols-1 gap-md lg:grid-cols-2">
        <section
          className={`${CARD} overflow-hidden`}
          aria-labelledby="overview-automations"
        >
          <div className="flex items-center justify-between gap-sm border-b border-hairline px-lg py-md">
            <h2
              id="overview-automations"
              className="text-body-md font-semibold text-ink"
            >
              n8n Workflows
            </h2>
            <a
              href="#automations"
              className="text-caption font-medium text-body transition-colors hover:text-ink"
            >
              View all<span className="sr-only"> workflows</span>
            </a>
          </div>

          <ul className="divide-y divide-hairline">
            {visibleItems.length === 0 ? (
              <li className="px-lg py-md text-body-sm text-body">
                {loading ? 'Loading workflows...' : 'No workflows found.'}
              </li>
            ) : (
              visibleItems.slice(0, 5).map((a) => (
                <li key={a.id}>
                  <a
                    href="#automations"
                    className="flex items-center gap-md px-lg py-md transition-colors hover:bg-canvas-soft-2 focus-visible:ring-inset"
                  >
                    <IconTile icon={a.icon} size="sm" />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-body-sm font-medium text-ink">
                        {a.name}
                      </span>
                      <span className="block truncate text-caption text-body">
                        {a.trigger} · ID: {a.id}
                      </span>
                    </span>
                    <StatusChip
                      tone={a.status === 'active' ? 'success' : 'neutral'}
                    >
                      {a.status === 'active' ? 'Active' : 'Inactive'}
                    </StatusChip>
                  </a>
                </li>
              ))
            )}
          </ul>
        </section>

        <section
          className={`${CARD} overflow-hidden`}
          aria-labelledby="overview-activity"
        >
          <div className="flex items-center justify-between gap-sm border-b border-hairline px-lg py-md">
            <h2
              id="overview-activity"
              className="text-body-md font-semibold text-ink"
            >
              Recent activity
            </h2>
            <a
              href="#runs"
              className="text-caption font-medium text-body transition-colors hover:text-ink"
            >
              View all<span className="sr-only"> runs</span>
            </a>
          </div>

          <ul className="divide-y divide-hairline">
            {visibleRuns.length === 0 ? (
              <li className="px-lg py-md text-body-sm text-body">
                No runs recorded.
              </li>
            ) : (
              visibleRuns.slice(0, 5).map((r) => (
                <li key={r.id}>
                  <a
                    href="#runs"
                    className="flex items-center gap-md px-lg py-md transition-colors hover:bg-canvas-soft-2 focus-visible:ring-inset"
                  >
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-body-sm font-medium text-ink">
                        {r.automation}
                      </span>
                      <span className="block truncate font-mono text-caption text-body">
                        {r.id} · {r.started}
                      </span>
                    </span>
                    <RunStatusChip status={r.status} />
                  </a>
                </li>
              ))
            )}
          </ul>
        </section>
      </div>
    </div>
  )
}
