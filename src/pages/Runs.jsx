import { Fragment, useState } from 'react'
import { Check, X, Loader, ChevronDown } from 'lucide-react'

const STATUS = {
  success: {
    label: 'Succeeded',
    icon: Check,
    chip: 'bg-[#e8f7f1] text-[#0a7a54]',
  },
  failed: {
    label: 'Failed',
    icon: X,
    chip: 'bg-[#f7d4d6] text-[#c50000]',
  },
  running: {
    label: 'Running',
    icon: Loader,
    chip: 'bg-[#ffefcf] text-[#ab570a]',
  },
}

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'success', label: 'Succeeded' },
  { id: 'failed', label: 'Failed' },
  { id: 'running', label: 'Running' },
]

const STEP_DOT = {
  success: 'bg-[#0a7a54]',
  failed: 'bg-[#c50000]',
  running: 'bg-[#ab570a]',
}

const INITIAL_RUNS = [
  {
    id: 'run_1e44d0',
    automation: 'Lead enrichment',
    trigger: 'Webhook',
    status: 'running',
    started: 'Just now',
    duration: '—',
    steps: [
      { name: 'Receive webhook', status: 'success', duration: '0.1s' },
      { name: 'Enrich company record', status: 'running', duration: '…' },
      { name: 'Write to Airtable', status: 'pending', duration: '—' },
    ],
  },
  {
    id: 'run_9a3f21',
    automation: 'Inbound ticket triage',
    trigger: 'Webhook',
    status: 'success',
    started: '2m ago',
    duration: '1.8s',
    steps: [
      { name: 'Receive webhook', status: 'success', duration: '0.1s' },
      { name: 'Classify with GPT-4o', status: 'success', duration: '1.2s' },
      { name: 'Post to #support', status: 'success', duration: '0.5s' },
    ],
  },
  {
    id: 'run_5d8f1e',
    automation: 'Refund detector',
    trigger: 'Webhook',
    status: 'failed',
    started: '26m ago',
    duration: '0.9s',
    steps: [
      { name: 'Receive webhook', status: 'success', duration: '0.1s' },
      { name: 'Look up charge in Stripe', status: 'failed', duration: '0.8s' },
      { name: 'Notify finance channel', status: 'pending', duration: '—' },
    ],
  },
  {
    id: 'run_7c02ba',
    automation: 'Daily digest',
    trigger: 'Schedule',
    status: 'success',
    started: '1h ago',
    duration: '4.2s',
    steps: [
      { name: 'Collect yesterday’s runs', status: 'success', duration: '0.6s' },
      { name: 'Summarise with GPT-4o', status: 'success', duration: '3.1s' },
      { name: 'Send to Slack', status: 'success', duration: '0.5s' },
    ],
  },
  {
    id: 'run_6b91cf',
    automation: 'Invoice reminders',
    trigger: 'Schedule',
    status: 'success',
    started: '3h ago',
    duration: '2.1s',
    steps: [
      { name: 'Query overdue invoices', status: 'success', duration: '0.4s' },
      { name: 'Render email template', status: 'success', duration: '1.2s' },
      { name: 'Send via Gmail', status: 'success', duration: '0.5s' },
    ],
  },
  {
    id: 'run_2f7a08',
    automation: 'PR review bot',
    trigger: 'Event',
    status: 'success',
    started: '5h ago',
    duration: '12.4s',
    steps: [
      { name: 'Receive GitHub event', status: 'success', duration: '0.2s' },
      { name: 'Fetch changed files', status: 'success', duration: '1.1s' },
      { name: 'Post review comments', status: 'success', duration: '11.1s' },
    ],
  },
  {
    id: 'run_8d3e55',
    automation: 'Churn signal scan',
    trigger: 'Schedule',
    status: 'failed',
    started: '8h ago',
    duration: '0.4s',
    steps: [
      { name: 'Query workspace events', status: 'success', duration: '0.3s' },
      { name: 'Score accounts', status: 'failed', duration: '0.1s' },
      { name: 'Update CRM', status: 'pending', duration: '—' },
    ],
  },
]

function StatusChip({ status }) {
  const cfg = STATUS[status] ?? STATUS.running
  const Icon = cfg.icon
  return (
    <span
      className={`inline-flex items-center gap-xxs h-6 px-xs rounded-full text-caption font-medium shrink-0 ${cfg.chip}`}
    >
      <Icon
        size={12}
        strokeWidth={2.5}
        className={status === 'running' ? 'animate-spin' : undefined}
        aria-hidden="true"
      />
      {cfg.label}
    </span>
  )
}

function RunDetails({ run }) {
  return (
    <div>
      <p className="text-caption font-mono uppercase tracking-[0.08em] text-body">
        Steps
      </p>
      <ul className="mt-xs space-y-xs">
        {run.steps.map((step) => (
          <li
            key={step.name}
            className="flex items-center justify-between gap-sm text-body-sm"
          >
            <span className="flex items-center gap-xs min-w-0">
              <span
                className={`inline-block w-1.5 h-1.5 rounded-full shrink-0 ${
                  STEP_DOT[step.status] ?? 'bg-hairline-strong'
                }`}
                aria-hidden="true"
              />
              <span className="text-ink truncate">{step.name}</span>
              <span className="sr-only">{step.status}</span>
            </span>
            <span className="font-mono text-caption text-body shrink-0">
              {step.duration}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Runs() {
  const [filter, setFilter] = useState('all')
  const [expanded, setExpanded] = useState(null)

  const visible =
    filter === 'all'
      ? INITIAL_RUNS
      : INITIAL_RUNS.filter((r) => r.status === filter)

  const toggle = (id) => setExpanded((prev) => (prev === id ? null : id))

  return (
    <div className="space-y-lg">
      <header>
        <p className="text-caption font-mono text-body uppercase tracking-[0.08em]">
          History
        </p>
        <h2 className="mt-xxs text-display-lg font-semibold text-ink">
          Runs.
        </h2>
        <p className="mt-xs text-body-md text-body max-w-[560px]">
          Every execution across your automations, newest first.
        </p>
      </header>

      <div
        className="flex flex-wrap items-center gap-xs"
        role="group"
        aria-label="Filter runs by status"
      >
        {FILTERS.map((f) => {
          const active = filter === f.id
          return (
            <button
              key={f.id}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(f.id)}
              className={`h-8 px-sm rounded-full text-body-sm font-medium transition-colors ${
                active
                  ? 'bg-ink text-on-primary'
                  : 'bg-canvas text-body border border-hairline hover:text-ink'
              }`}
            >
              {f.label}
            </button>
          )
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        {visible.length} runs shown
      </p>

      {visible.length === 0 ? (
        <div className="bg-canvas rounded-md shadow-level-2 p-xl text-center text-body-sm text-body">
          No runs match this filter.
        </div>
      ) : (
        <>
          <div className="hidden sm:block bg-canvas rounded-md shadow-level-2 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <caption className="sr-only">
                  Recent automation runs
                </caption>
                <thead>
                  <tr className="border-b border-hairline bg-canvas-soft">
                    <th
                      scope="col"
                      className="px-md py-sm text-caption font-mono uppercase tracking-[0.08em] text-body whitespace-nowrap"
                    >
                      Run
                    </th>
                    <th
                      scope="col"
                      className="px-md py-sm text-caption font-mono uppercase tracking-[0.08em] text-body"
                    >
                      Automation
                    </th>
                    <th
                      scope="col"
                      className="px-md py-sm text-caption font-mono uppercase tracking-[0.08em] text-body"
                    >
                      Status
                    </th>
                    <th
                      scope="col"
                      className="px-md py-sm text-caption font-mono uppercase tracking-[0.08em] text-body whitespace-nowrap hidden lg:table-cell"
                    >
                      Duration
                    </th>
                    <th
                      scope="col"
                      className="px-md py-sm text-caption font-mono uppercase tracking-[0.08em] text-body whitespace-nowrap"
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
                            <StatusChip status={run.status} />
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
                              aria-label={`${
                                open ? 'Hide' : 'Show'
                              } steps for run ${run.id}`}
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
                <li
                  key={run.id}
                  className="bg-canvas rounded-md shadow-level-2 overflow-hidden"
                >
                  <div className="p-md">
                    <div className="flex items-start justify-between gap-sm">
                      <div className="min-w-0">
                        <p className="text-body-sm font-medium text-ink truncate">
                          {run.automation}
                        </p>
                        <p className="mt-xxs font-mono text-caption text-body truncate">
                          {run.id} · {run.started}
                        </p>
                      </div>
                      <StatusChip status={run.status} />
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggle(run.id)}
                    aria-expanded={open}
                    aria-controls={open ? `run-steps-${run.id}` : undefined}
                    className="w-full h-10 border-t border-hairline text-body-sm font-medium text-body hover:text-ink transition-colors"
                  >
                    {open ? 'Hide steps' : 'View steps'}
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
