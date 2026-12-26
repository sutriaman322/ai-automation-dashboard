import IconTile from '../components/ui/IconTile.jsx'
import PageHeader from '../components/ui/PageHeader.jsx'
import RunStatusChip from '../components/ui/RunStatusChip.jsx'
import StatusChip from '../components/ui/StatusChip.jsx'
import { CARD, EYEBROW } from '../components/ui/styles.js'
import { runs } from '../data/runs.js'

function Kpi({ label, value, hint }) {
  return (
    <div className={`${CARD} p-lg`}>
      <p className={EYEBROW}>{label}</p>
      <p className="mt-xs text-display-md font-semibold text-ink">{value}</p>
      {hint && <p className="mt-xxs text-body-sm text-body">{hint}</p>}
    </div>
  )
}

export default function Overview({ items, query = '' }) {
  const q = query.trim().toLowerCase()

  const activeCount = items.filter((a) => a.status === 'active').length
  const succeeded = runs.filter((r) => r.status === 'success').length
  const failed = runs.filter((r) => r.status === 'failed').length
  const running = runs.filter((r) => r.status === 'running').length
  const finished = succeeded + failed
  const successRate =
    finished === 0 ? '—' : `${Math.round((succeeded / finished) * 100)}%`

  // runs is newest-first, so the first match for an automation is its latest.
  const lastRunFor = (id) =>
    runs.find((r) => r.automationId === id)?.started ?? 'Never'

  const visibleItems = q
    ? items.filter((a) =>
        `${a.name} ${a.description}`.toLowerCase().includes(q),
      )
    : items

  const visibleRuns = q
    ? runs.filter((r) => `${r.automation} ${r.id}`.toLowerCase().includes(q))
    : runs

  return (
    <div className="space-y-lg">
      <PageHeader
        eyebrow="Dashboard"
        title="Overview."
        description="How your automations are performing right now."
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-md">
        <Kpi
          label="Active automations"
          value={activeCount}
          hint={`of ${items.length} total`}
        />
        <Kpi
          label="Runs recorded"
          value={runs.length}
          hint={`${failed} failed`}
        />
        <Kpi
          label="Success rate"
          value={successRate}
          hint="across finished runs"
        />
        <Kpi label="Running now" value={running} hint="in progress" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-md">
        <section
          className={`${CARD} overflow-hidden`}
          aria-labelledby="overview-automations"
        >
          <div className="px-lg py-md border-b border-hairline flex items-center justify-between gap-sm">
            <h3
              id="overview-automations"
              className="text-body-md font-semibold text-ink"
            >
              Automations
            </h3>
            <a
              href="#automations"
              className="text-caption font-medium text-body hover:text-ink transition-colors"
            >
              View all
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
                <li key={a.id} className="flex items-center gap-md px-lg py-md">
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
            <h3
              id="overview-activity"
              className="text-body-md font-semibold text-ink"
            >
              Recent activity
            </h3>
            <a
              href="#runs"
              className="text-caption font-medium text-body hover:text-ink transition-colors"
            >
              View all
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
                <li key={r.id} className="flex items-center gap-md px-lg py-md">
                  <span className="min-w-0 flex-1">
                    <span className="block text-body-sm font-medium text-ink truncate">
                      {r.automation}
                    </span>
                    <span className="block font-mono text-caption text-body truncate">
                      {r.id} · {r.started}
                    </span>
                  </span>
                  <RunStatusChip status={r.status} />
                </li>
              ))
            )}
          </ul>
        </section>
      </div>
    </div>
  )
}
