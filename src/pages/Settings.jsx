import { useState } from 'react'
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

export default function Settings() {
  const [activeId, setActiveId] = useState(null)
  const active = SECTIONS.find((s) => s.id === activeId) ?? null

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
        <p className="text-body-sm text-body">{active?.description}</p>
        <p className="mt-md text-body-sm text-body">
          This section is not yet implemented in this demo.
        </p>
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
