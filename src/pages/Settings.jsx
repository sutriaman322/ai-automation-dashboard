import { useId, useState } from 'react'
import { Bell, Shield, User, CreditCard } from 'lucide-react'
import Modal from '../components/Modal.jsx'
import IconTile from '../components/ui/IconTile.jsx'
import PageHeader from '../components/ui/PageHeader.jsx'
import {
  BUTTON_PRIMARY,
  CARD,
  FIELD,
  FIELD_LABEL,
} from '../components/ui/styles.js'

const SECTIONS = [
  {
    id: 'profile',
    label: 'Profile',
    description: 'Your account details and avatar',
    icon: User,
  },
  {
    id: 'notifications',
    label: 'Notifications',
    description: 'Alerts and digest preferences',
    icon: Bell,
  },
  {
    id: 'security',
    label: 'Security',
    description: 'Access, tokens, and authentication',
    icon: Shield,
  },
  {
    id: 'billing',
    label: 'Billing',
    description: 'Plan, invoices, and payment method',
    icon: CreditCard,
  },
]

// Shape-complete fallback, used only if the prop is ever omitted. It must
// carry every key the body below reads — an empty object would leave `profile`
// undefined and the Profile section would throw on `profile.name`. Deliberately
// blank rather than the demo identity in App's INITIAL_SETTINGS, so a missing
// prop cannot masquerade as real data.
const FALLBACK_SETTINGS = {
  profile: { name: '', email: '' },
  prefs: { runFailures: false, weeklyDigest: false, productUpdates: false },
  twoFactor: false,
}

function Switch({
  label,
  description,
  checked,
  onChange,
  // Named for what it does — Modal reads `data-autofocus`. React's own
  // `autoFocus` prop means something different (focus on mount) and is what
  // caused Modal's keystroke-stealing bug earlier, so the name matters.
  initialFocus = false,
}) {
  const labelId = useId()
  const descId = useId()
  return (
    <div className="flex items-start justify-between gap-md py-sm">
      <div className="min-w-0">
        <p id={labelId} className="text-body-sm font-medium text-ink">
          {label}
        </p>
        <p id={descId} className="text-body-sm text-body">
          {description}
        </p>
      </div>
      {/* Off used to be bg-canvas-soft-2 with a white knob — 1.07:1, so the
          knob was invisible and with it the control's state. bg-mute puts the
          knob at 5.36:1 in light and 3.03:1 in dark. On stays bg-primary at
          5.70:1. */}
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-labelledby={labelId}
        aria-describedby={descId}
        data-autofocus={initialFocus || undefined}
        onClick={() => onChange(!checked)}
        className={`relative inline-flex shrink-0 h-6 w-11 items-center rounded-full transition-colors ${
          checked ? 'bg-primary' : 'bg-mute'
        }`}
      >
        <span
          className={`inline-block h-4 w-4 rounded-full bg-canvas shadow-level-2 transition-transform ${
            checked ? 'translate-x-6' : 'translate-x-1'
          }`}
          aria-hidden="true"
        />
      </button>
    </div>
  )
}

export default function Settings({ settings = FALLBACK_SETTINGS, onChange }) {
  const [activeId, setActiveId] = useState(null)
  const { profile, prefs, twoFactor } = settings

  const active = SECTIONS.find((s) => s.id === activeId) ?? null

  const setPref = (key) => (value) =>
    onChange((prev) => ({
      ...prev,
      prefs: { ...prev.prefs, [key]: value },
    }))

  let body = null

  if (activeId === 'profile') {
    body = (
      <div className="space-y-md">
        <div>
          <label htmlFor="settings-name" className={FIELD_LABEL}>
            Full name
          </label>
          <input
            id="settings-name"
            type="text"
            value={profile.name}
            onChange={(e) =>
              onChange((prev) => ({
                ...prev,
                profile: { ...prev.profile, name: e.target.value },
              }))
            }
            className={`${FIELD} h-10`}
            autoComplete="name"
            data-autofocus
          />
        </div>
        <div>
          <label htmlFor="settings-email" className={FIELD_LABEL}>
            Email
          </label>
          <input
            id="settings-email"
            type="email"
            value={profile.email}
            onChange={(e) =>
              onChange((prev) => ({
                ...prev,
                profile: { ...prev.profile, email: e.target.value },
              }))
            }
            className={`${FIELD} h-10`}
            autoComplete="email"
          />
        </div>
      </div>
    )
  } else if (activeId === 'notifications') {
    body = (
      <div className="divide-y divide-hairline">
        <Switch
          label="Run failures"
          description="Email me when an automation run exits with an error."
          checked={prefs.runFailures}
          onChange={setPref('runFailures')}
          initialFocus
        />
        <Switch
          label="Weekly digest"
          description="A Monday summary of runs, failures, and spend."
          checked={prefs.weeklyDigest}
          onChange={setPref('weeklyDigest')}
        />
        <Switch
          label="Product updates"
          description="New integrations and features as they ship."
          checked={prefs.productUpdates}
          onChange={setPref('productUpdates')}
        />
      </div>
    )
  } else if (activeId === 'security') {
    body = (
      <div className="space-y-md">
        <Switch
          label="Two-factor authentication"
          description="Require a one-time code when signing in."
          checked={twoFactor}
          onChange={(value) =>
            onChange((prev) => ({ ...prev, twoFactor: value }))
          }
          initialFocus
        />
        <div className="rounded-sm border border-hairline p-md">
          <h3 className="text-body-sm font-medium text-ink">API tokens</h3>
          <p className="mt-xxs text-body-sm text-body">
            No tokens issued yet. Tokens let automations call the Autoflow
            API.
          </p>
        </div>
      </div>
    )
  } else if (activeId === 'billing') {
    body = (
      <div className="rounded-sm border border-hairline p-md">
        <h3 className="text-body-sm font-medium text-ink">Pro plan</h3>
        <p className="mt-xxs text-body-sm text-body">
          $29 per month · renews on April 12
        </p>
      </div>
    )
  } else if (activeId) {
    // A section in SECTIONS with no body wired up would otherwise render a
    // title and a Close button around nothing.
    body = (
      <p className="text-body-sm text-body">
        This section is not yet available.
      </p>
    )
  }

  return (
    <div className="space-y-lg">
      <PageHeader
        eyebrow="Account"
        title="Settings."
        description="Manage your workspace preferences and account security."
      />

      <ul className="grid grid-cols-1 md:grid-cols-2 gap-md">
        {SECTIONS.map((s) => {
          const Icon = s.icon
          return (
            <li key={s.id}>
              <button
                type="button"
                onClick={() => setActiveId(s.id)}
                aria-haspopup="dialog"
                className={`${CARD} w-full p-lg flex items-center gap-md text-left hover:bg-canvas-soft-2 transition-colors`}
              >
                <IconTile icon={Icon} />
                <span className="min-w-0">
                  <span className="block text-body-md font-semibold text-ink">
                    {s.label}
                  </span>
                  <span className="block text-body-sm text-body">
                    {s.description}
                  </span>
                </span>
              </button>
            </li>
          )
        })}
      </ul>

      <Modal
        open={!!active}
        onClose={() => setActiveId(null)}
        title={active ? `${active.label}.` : ''}
      >
        {body}
        <div className="mt-lg flex justify-end">
          <button
            type="button"
            onClick={() => setActiveId(null)}
            className={BUTTON_PRIMARY}
          >
            Close
          </button>
        </div>
      </Modal>
    </div>
  )
}
