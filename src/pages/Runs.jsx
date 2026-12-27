import { Fragment, useEffect, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import EmptyState from '../components/ui/EmptyState.jsx'
import FilterPills from '../components/ui/FilterPills.jsx'
import PageHeader from '../components/ui/PageHeader.jsx'
import RunStatusChip from '../components/ui/RunStatusChip.jsx'
import { CARD, EYEBROW } from '../components/ui/styles.js'
import { DOT_TONES } from '../components/ui/tones.js'
import { runs as seedRuns } from '../data/runs.js'

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'success', label: 'Succeeded' },
  { id: 'failed', label: 'Failed' },
  { id: 'running', label: 'Running' },
]

// Step statuses map onto the shared tone tokens used by the chips.
const STEP_TONE = {
  success: 'success',
  failed: 'danger',
  running: 'warning',
  pending: 'neutral',
}

// Human labels for the sr-only step status. The raw machine value is
// lowercase and appears nowhere else in the UI.
const STEP_STATUS_LABEL = {
  success: 'Success',
  failed: 'Failed',
  running: 'Running',
  pending: 'Pending',
}

function RunDetails({ run }) {
  // A run without a steps array would throw here and take the page into the
  // ErrorBoundary. Render an empty list instead.
  const steps = run.steps ?? []
  return (
    <div>
      <p className={EYEBROW}>Steps</p>
      {steps.length === 0 ? (
        <p className="mt-xs text-body-sm text-body">No steps recorded.</p>
      ) : (
        <ul className="mt-xs space-y-xs">
          {steps.map((step, index) => (
            <li
              key={`${step.name}-${index}`}
              className="flex items-center justify-between gap-sm text-body-sm"
            >
              <span className="flex items-center gap-xs min-w-0">
                <span
                  className={`inline-block w-1.5 h-1.5 rounded-full shrink-0 ${
                    DOT_TONES[STEP_TONE[step.status]] ?? DOT_TONES.neutral
                  }`}
                  aria-hidden="true"
                />
                <span className="text-ink truncate">{step.name}</span>
                <span className="sr-only">
                  {STEP_STATUS_LABEL[step.status] ?? step.status}
                </span>
              </span>
              <span className="font-mono text-caption text-body shrink-0">
                {step.duration}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default function Runs({ items = seedRuns, query = '' }) {
  const [filter, setFilter] = useState('all')
  const [expanded, setExpanded] = useState(null)
  const q = query.trim().toLowerCase()

  const visible = items.filter((r) => {
    if (filter !== 'all' && r.status !== filter) return false
    if (q && !`${r.automation} ${r.id}`.toLowerCase().includes(q)) {
      return false
    }
    return true
  })

  // A row expanded under "All" can vanish when the filter or the search
  // narrows; clear the selection so it does not reappear expanded later.
  useEffect(() => {
    setExpanded(null)
  }, [filter, query])

  const toggle = (id) => setExpanded((prev) => (prev === id ? null : id))

  let emptyMessage = 'No runs yet.'
  if (q) emptyMessage = `No runs match "${query.trim()}".`
  else if (filter !== 'all') emptyMessage = 'No runs match this filter.'

  return (
    <div className="space-y-lg">
      <PageHeader
        eyebrow="History"
        title="Runs."
        description="Every execution across your automations, newest first."
      />

      <FilterPills
        options={FILTERS}
        value={filter}
        onChange={setFilter}
        label="Filter runs by status"
        resultCount={visible.length}
        resultNoun="runs"
      />

      {visible.length === 0 ? (
        <EmptyState>{emptyMessage}</EmptyState>
      ) : (
        <>
          <div className={`${CARD} hidden sm:block overflow-hidden`}>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <caption className="sr-only">Automation runs</caption>
                <thead>
                  <tr className="border-b border-hairline bg-canvas-soft">
                    <th
                      scope="col"
                      className={`${EYEBROW} px-md py-sm whitespace-nowrap`}
                    >
                      Run
                    </th>
                    <th scope="col" className={`${EYEBROW} px-md py-sm`}>
                      Automation
                    </th>
                    <th scope="col" className={`${EYEBROW} px-md py-sm`}>
                      Status
                    </th>
                    <th
                      scope="col"
                      className={`${EYEBROW} px-md py-sm whitespace-nowrap hidden lg:table-cell`}
                    >
                      Duration
                    </th>
                    <th
                      scope="col"
                      className={`${EYEBROW} px-md py-sm whitespace-nowrap`}
                    >
                      Started
                    </th>
                    <th scope="col" className="px-md py-sm">
                      <span className="sr-only">Steps</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {visible.map((run) => {
                    const open = expanded === run.id
                    return (
                      <Fragment key={run.id}>
                        <tr className="border-b border-hairline last:border-b-0">
                          <td className="px-md py-sm font-mono text-caption text-body whitespace-nowrap">
                            {run.id}
                          </td>
                          <td className="px-md py-sm text-body-sm text-ink">
                            {run.automation}
                          </td>
                          <td className="px-md py-sm">
                            <RunStatusChip status={run.status} />
                          </td>
                          <td className="px-md py-sm font-mono text-caption text-body whitespace-nowrap hidden lg:table-cell">
                            {run.duration}
                          </td>
                          <td className="px-md py-sm text-body-sm text-body whitespace-nowrap">
                            {run.started}
                          </td>
                          <td className="px-md py-sm text-right">
                            <button
                              type="button"
                              onClick={() => toggle(run.id)}
                              aria-expanded={open}
                              aria-controls={
                                open ? `run-details-${run.id}` : undefined
                              }
                              aria-label={`${open ? 'Hide' : 'View'} steps for ${
                                run.automation
                              } (${run.id})`}
                              className="inline-flex items-center justify-center w-8 h-8 rounded-sm text-body hover:bg-canvas-soft-2 hover:text-ink transition-colors"
                            >
                              <ChevronDown
                                size={16}
                                className={`transition-transform ${
                                  open ? 'rotate-180' : ''
                                }`}
                                aria-hidden="true"
                              />
                            </button>
                          </td>
                        </tr>
                        {open && (
                          <tr
                            id={`run-details-${run.id}`}
                            className="border-b border-hairline last:border-b-0 bg-canvas-soft"
                          >
                            <td colSpan={6} className="px-md py-md">
                              <RunDetails run={run} />
                            </td>
                          </tr>
                        )}
                      </Fragment>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>

          <ul className="sm:hidden space-y-sm">
            {visible.map((run) => {
              const open = expanded === run.id
              return (
                <li key={run.id} className={`${CARD} overflow-hidden`}>
                  <div className="p-md">
                    <div className="flex items-start justify-between gap-sm">
                      <div className="min-w-0">
                        <h2 className="text-body-sm font-medium text-ink truncate">
                          {run.automation}
                        </h2>
                        <p className="mt-xxs font-mono text-caption text-body truncate">
                          {run.id} · {run.started}
                        </p>
                      </div>
                      <RunStatusChip status={run.status} />
                    </div>
                  </div>
                  {/* w-full inside an overflow-hidden card — ring-inset keeps
                      the focus indicator visible. */}
                  <button
                    type="button"
                    onClick={() => toggle(run.id)}
                    aria-expanded={open}
                    aria-controls={open ? `run-steps-${run.id}` : undefined}
                    className="w-full h-11 border-t border-hairline text-body-sm font-medium text-body hover:text-ink transition-colors focus-visible:ring-inset"
                  >
                    {open ? 'Hide steps' : 'View steps'}
                    <span className="sr-only"> for {run.automation}</span>
                  </button>
                  {open && (
                    <div
                      id={`run-steps-${run.id}`}
                      className="px-md pb-md pt-md border-t border-hairline"
                    >
                      <RunDetails run={run} />
                    </div>
                  )}
                </li>
              )
            })}
          </ul>
        </>
      )}
    </div>
  )
}
