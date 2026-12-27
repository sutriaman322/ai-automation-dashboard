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
          <span className="block mt-xxs text-body-sm text-body">{hint}</span>
        )}
      </dd>
    </div>
  )
}

export default function Overview({ items = [], query = '' }) {
  const q = query.trim().toLowerCase()

  const visibleItems = q
    ? items.filter((a) =>
        `${a.name} ${a.description}`.toLowerCase().includes(q),
      )
    : items

  const visibleRuns = q
    ? runs.filter((r) => `${r.automation} ${r.id}`.toLowerCase().includes(q))
    : runs

  // KPI figures describe the same slice the two lists below show, so a
  // search narrows everything on the page together. Without a query they
  // are the workspace-wide numbers.
  const activeCount = visibleItems.filter((a) => a.status === 'active').length
  const succeeded = visibleRuns.filter((r) => r.status === 'success').length
  const failed = visibleRuns.filter((r) => r.status === 'failed').length
  const running = visibleRuns.filter((r) => r.status === 'running').length
  const finished = succeeded + failed
  const successRate =
    finished === 0 ? '—' : `${Math.round((succeeded / finished) * 100)}%`

  // runs is newest-first, so the first match for an automation is its latest.
  // Reads the full list — "last run" is a property of the automation, not of
  // the current search.
  const lastRunFor = (id) =>
    runs.find((r) => r.automationId === id)?.started ?? 'Never'

  return (
    <div className="space-y-lg">
      <PageHeader
        eyebrow="Dashboard"
        title="Overview."
        description="How your automations are performing right now."
      />

      <dl className="grid grid-cols-2 lg:grid-cols-4 gap-md">
        {/* Hints report the other half of the same slice rather than a
            "total", which read as a workspace count while describing the
            filtered set. */}
        <Kpi
          label="Active automations"
          value={activeCount}
          hint={`${visibleItems.length - activeCount} paused`}
        />
        <Kpi
          label="Runs recorded"
          value={visibleRuns.length}
          hint={`${failed} failed`}
        />
        <Kpi
          label="Success rate"
          value={successRate}
          hint="across finished runs"
        />
        <Kpi label="Running now" value={running} hint={`${finished} finished`} />
      </dl>

      {/* The other pages get a result count from FilterPills; Overview has no
          pill row, so it announces the filtered totals directly. Empty when
          there is no query, so nothing is announced on mount. */}
      <p className="sr-only" aria-live="polite">
        {q
          ? `${visibleItems.length} automations and ${visibleRuns.length} runs match "${query.trim()}".`
          : ''}
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-md">
        <section
          className={`${CARD} overflow-hidden`}
          aria-labelledby="overview-automations"
        >
          <div className="px-lg py-md border-b border-hairline flex items-center justify-between gap-sm">
            <h2
              id="overview-automations"
              className="text-body-md font-semibold text-ink"
            >
              Automations
            </h2>
            <a
              href="#automations"
              className="text-caption font-medium text-body hover:text-ink transition-colors"
            >
              View all<span className="sr-only"> automations</span>
            </a>
          </div>

          <ul className="divide-y divide-hairline">
            {visibleItems.length === 0 ? (
              <li className="px-lg py-md text-body-sm text-body">
                {q
                  ? `No automations match "${query.trim()}".`
                  : 'No automations yet.'}
              </li>
            ) : (
              visibleItems.slice(0, 5).map((a) => (
                <li key={a.id}>
                  {/* Full-width row inside an overflow-hidden section —
                      ring-inset so the focus indicator is not clipped. */}
                  <a
                    href="#automations"
                    className="flex items-center gap-md px-lg py-md hover:bg-canvas-soft-2 transition-colors focus-visible:ring-inset"
                  >
                    <IconTile icon={a.icon} size="sm" />
                    <span className="min-w-0 flex-1">
                      <span className="block text-body-sm font-medium text-ink truncate">
                        {a.name}
                      </span>
                      <span className="block text-caption text-body truncate">
                        {a.trigger} · {lastRunFor(a.id)}
                      </span>
                    </span>
                    <StatusChip
                      tone={a.status === 'active' ? 'success' : 'neutral'}
                    >
                      {a.status === 'active' ? 'Active' : 'Paused'}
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
          <div className="px-lg py-md border-b border-hairline flex items-center justify-between gap-sm">
            <h2
              id="overview-activity"
              className="text-body-md font-semibold text-ink"
            >
              Recent activity
            </h2>
            <a
              href="#runs"
              className="text-caption font-medium text-body hover:text-ink transition-colors"
            >
              View all<span className="sr-only"> runs</span>
            </a>
          </div>

          <ul className="divide-y divide-hairline">
            {visibleRuns.length === 0 ? (
              <li className="px-lg py-md text-body-sm text-body">
                {q
                  ? `No runs match "${query.trim()}".`
                  : 'No runs yet.'}
              </li>
            ) : (
              visibleRuns.slice(0, 5).map((r) => (
                <li key={r.id}>
                  <a
                    href="#runs"
                    className="flex items-center gap-md px-lg py-md hover:bg-canvas-soft-2 transition-colors focus-visible:ring-inset"
                  >
                    <span className="min-w-0 flex-1">
                      <span className="block text-body-sm font-medium text-ink truncate">
                        {r.automation}
                      </span>
                      <span className="block font-mono text-caption text-body truncate">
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
