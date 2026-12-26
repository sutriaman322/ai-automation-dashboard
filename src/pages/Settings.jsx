import { useId, useState } from 'react'
import { Bell, Shield, User, CreditCard } from 'lucide-react'
import Modal from '../components/Modal.jsx'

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

const FIELD =
  'w-full h-10 px-sm rounded-sm border border-hairline bg-canvas text-body-sm text-ink placeholder:text-mute transition-colors focus:border-ink'

function Switch({ label, description, checked, onChange }) {
  const labelId = useId()
  return (
    <div className="flex items-start justify-between gap-md py-sm">
      <div className="min-w-0">
        <p id={labelId} className="text-body-sm font-medium text-ink">
          {label}
        </p>
        <p className="text-body-sm text-body">{description}</p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-labelledby={labelId}
        onClick={() => onChange(!checked)}
        className={`relative inline-flex shrink-0 h-6 w-11 items-center rounded-full transition-colors ${
          checked ? 'bg-ink' : 'bg-canvas-soft-2 border border-hairline'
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

export default function Settings() {
  const [activeId, setActiveId] = useState(null)
  const [profile, setProfile] = useState({
    name: 'Alex Rivera',
    email: 'alex@autoflow.io',
  })
  const [prefs, setPrefs] = useState({
    runFailures: true,
    weeklyDigest: false,
    productUpdates: true,
  })
  const [twoFactor, setTwoFactor] = useState(false)

  const active = SECTIONS.find((s) => s.id === activeId) ?? null

  const setPref = (key) => (value) =>
    setPrefs((prev) => ({ ...prev, [key]: value }))

  let body = null

  if (activeId === 'profile') {
    body = (
      <div className="space-y-md">
        <div>
          <label
            htmlFor="settings-name"
            className="block text-body-sm font-medium text-ink mb-xxs"
          >
            Full name
          </label>
          <input
            id="settings-name"
            type="text"
            value={profile.name}
            onChange={(e) =>
              setProfile((p) => ({ ...p, name: e.target.value }))
            }
            className={FIELD}
            autoComplete="name"
          />
        </div>
        <div>
          <label
            htmlFor="settings-email"
            className="block text-body-sm font-medium text-ink mb-xxs"
          >
            Email
          </label>
          <input
            id="settings-email"
            type="email"
            value={profile.email}
            onChange={(e) =>
              setProfile((p) => ({ ...p, email: e.target.value }))
            }
            className={FIELD}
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
          onChange={setTwoFactor}
        />
        <div className="rounded-sm border border-hairline p-md">
          <p className="text-body-sm font-medium text-ink">API tokens</p>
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
        <p className="text-body-sm font-medium text-ink">Pro plan</p>
        <p className="mt-xxs text-body-sm text-body">
          $29 per month · renews on April 12
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-lg">
      <header>
        <p className="text-caption font-mono text-body uppercase tracking-[0.08em]">
          Account
        </p>
        <h2 className="mt-xxs text-display-lg font-semibold text-ink">
          Settings.
        </h2>
        <p className="mt-xs text-body-md text-body max-w-[560px]">
          Manage your workspace preferences and account security.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
        {SECTIONS.map((s) => {
          const Icon = s.icon
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => setActiveId(s.id)}
              className="bg-canvas rounded-md shadow-level-2 p-lg flex items-center gap-md text-left hover:bg-canvas-soft-2/40 transition-colors"
            >
              <span
                className="inline-flex items-center justify-center w-10 h-10 rounded-sm bg-canvas-soft-2 text-body shrink-0"
                aria-hidden="true"
              >
                <Icon size={18} />
              </span>
              <span className="min-w-0">
                <span className="block text-body-md font-semibold text-ink">
                  {s.label}
                </span>
                <span className="block text-body-sm text-body">
                  {s.description}
                </span>
              </span>
            </button>
          )
        })}
      </div>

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
            className="h-10 px-md rounded-pill bg-ink text-on-primary text-body-sm font-medium hover:opacity-90 transition-opacity"
          >
            Close
          </button>
        </div>
      </Modal>
    </div>
  )
}
