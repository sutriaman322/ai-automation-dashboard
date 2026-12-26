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

export default function Overview({ items }) {
  const activeCount = items.filter((a) => a.status === 'active').length
  const succeeded = runs.filter((r) => r.status === 'success').length
  const failed = runs.filter((r) => r.status === 'failed').length
  const running = runs.filter((r) => r.status === 'running').length
  const finished = succeeded + failed
  const successRate =
    finished === 0 ? '—' : `${Math.round((succeeded / finished) * 100)}%`

  // runs is newest-first, so the first match for an automation is its latest.
  const lastRunFor = (name) =>
    runs.find((r) => r.automation === name)?.started ?? 'Never'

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
            {items.slice(0, 5).map((a) => (
              <li key={a.id} className="flex items-center gap-md px-lg py-md">
                <IconTile icon={a.icon} size="sm" />
                <span className="min-w-0 flex-1">
                  <span className="block text-body-sm font-medium text-ink truncate">
                    {a.name}
                  </span>
                  <span className="block text-caption text-body truncate">
                    {a.trigger} · {lastRunFor(a.name)}
                  </span>
                </span>
                <StatusChip
                  tone={a.status === 'active' ? 'success' : 'neutral'}
                >
                  {a.status === 'active' ? 'Active' : 'Paused'}
                </StatusChip>
              </li>
            ))}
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
            {runs.slice(0, 5).map((r) => (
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
            ))}
          </ul>
        </section>
      </div>
    </div>
  )
}
