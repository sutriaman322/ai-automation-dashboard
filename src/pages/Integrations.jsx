import { useEffect, useState } from 'react'
import { AlertTriangle, Check, Loader2, Plus } from 'lucide-react'
import Modal from '../components/Modal.jsx'
import EmptyState from '../components/ui/EmptyState.jsx'
import FilterPills from '../components/ui/FilterPills.jsx'
import IconTile from '../components/ui/IconTile.jsx'
import PageHeader from '../components/ui/PageHeader.jsx'
import StatusChip from '../components/ui/StatusChip.jsx'
import {
  BUTTON_PRIMARY,
  BUTTON_PRIMARY_SM,
  BUTTON_SECONDARY,
  BUTTON_SECONDARY_SM,
  CARD,
  FIELD,
  FIELD_LABEL,
} from '../components/ui/styles.js'
import { PROVIDER_FORMS } from '../data/integrations.js'

// Status tiap integrasi hidup datang dari backend (server.js → PROVIDERS).
// Tidak ada status "connected" yang dikarang di browser: kalau server bilang
// belum ada kredensial, kartunya bilang "Perlu setup".
const STATUS_VIEW = {
  connected: { tone: 'success', label: 'Connected', icon: Check },
  error: { tone: 'danger', label: 'Error', icon: AlertTriangle },
  needs_setup: { tone: 'neutral', label: 'Perlu setup', icon: Plus },
  loading: { tone: 'neutral', label: 'Memeriksa…', icon: Loader2 },
}

function formatChecked(iso) {
  if (!iso) return ''
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return ''
  return date.toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' })
}

function ConnectForm({ provider, item, onClose, onSubmit }) {
  const form = PROVIDER_FORMS[provider]
  const [values, setValues] = useState(() =>
    Object.fromEntries(form.fields.map((f) => [f.key, ''])),
  )
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const submit = async (event) => {
    event.preventDefault()
    setBusy(true)
    setError('')
    try {
      await onSubmit(values)
      onClose()
    } catch (message) {
      setError(message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <form onSubmit={submit} className="space-y-sm">
      {form.fields.map((field) => (
        <div key={field.key}>
          <label className={FIELD_LABEL} htmlFor={`f-${provider}-${field.key}`}>
            {field.label}
          </label>
          <input
            id={`f-${provider}-${field.key}`}
            className={`${FIELD} h-10`}
            type={field.type === 'password' ? 'password' : 'text'}
            value={values[field.key]}
            placeholder={field.placeholder}
            autoComplete="off"
            spellCheck={false}
            onChange={(event) => {
              const next = event.target.value
              setValues((prev) => ({ ...prev, [field.key]: next }))
            }}
            data-autofocus={field.key === form.fields[0].key ? '' : undefined}
          />
          {field.hint && (
            <p className="mt-xxs text-caption text-body">{field.hint}</p>
          )}
        </div>
      ))}

      {error && (
        <div className="rounded-sm bg-danger-soft text-danger text-body-sm p-sm" role="alert">
          {error}
        </div>
      )}

      <div className="pt-sm flex items-center justify-end gap-sm">
        <button type="button" className={BUTTON_SECONDARY} onClick={onClose}>
          Batal
        </button>
        <button type="submit" className={BUTTON_PRIMARY} disabled={busy}>
          {busy ? 'Menguji koneksi…' : `Hubungkan ${item.name}`}
        </button>
      </div>
    </form>
  )
}

export default function Integrations({
  items = [],
  state = {},
  onConnect,
  onTest,
  onDisconnect,
  query = '',
}) {
  const [filter, setFilter] = useState('all')
  const [formFor, setFormFor] = useState(null)
  const [busyId, setBusyId] = useState('')
  const [confirmId, setConfirmId] = useState('')
  const [notice, setNotice] = useState('')

  useEffect(() => {
    if (!confirmId) return
    const timer = setTimeout(() => setConfirmId(''), 4000)
    return () => clearTimeout(timer)
  }, [confirmId])

  const q = query.trim().toLowerCase()

  const categories = ['all', ...Array.from(new Set(items.map((i) => i.category)))]
  const options = categories.map((cat) => ({
    id: cat,
    label: cat === 'all' ? 'All' : cat,
  }))

  const visible = items.filter((i) => {
    if (filter !== 'all' && i.category !== filter) return false
    if (q && !`${i.name} ${i.description} ${i.category}`.toLowerCase().includes(q)) {
      return false
    }
    return true
  })

  let emptyMessage = 'No integrations yet.'
  if (q) emptyMessage = `No integrations match "${query.trim()}".`
  else if (filter !== 'all') emptyMessage = 'No integrations in this category.'

  const cardState = (item) => {
    if (!item.provider) return { kind: 'demo' }
    if (busyId === item.id) return { kind: 'live', status: 'loading' }
    const saved = state[item.id]
    if (!saved) return { kind: 'live', status: 'needs_setup' }
    return { kind: 'live', status: saved.status || (saved.connected ? 'connected' : 'needs_setup'), saved }
  }

  const runAction = async (item, action) => {
    setBusyId(item.id)
    setNotice('')
    try {
      const result = await action()
      if (result && result.message) setNotice(result.message)
    } catch (error) {
      setNotice(`${item.name}: ${error.message}`)
    } finally {
      setBusyId('')
    }
  }

  return (
    <div className="space-y-lg">
      <PageHeader
        eyebrow="Connections"
        title="Integrations."
        description="Connect the services your automations talk to. Telegram dan AivoKey tersambung ke backend sungguhan; kartu bertanda Demo belum punya koneksi."
      />

      <FilterPills
        options={options}
        value={filter}
        onChange={setFilter}
        label="Filter integrations by category"
        resultCount={visible.length}
        resultNoun="integrations"
      />

      {notice && (
        <div className="rounded-sm bg-canvas-soft-2 text-body-sm text-body p-sm" role="status">
          {notice}
        </div>
      )}

      {visible.length === 0 ? (
        <EmptyState>{emptyMessage}</EmptyState>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-md">
          {visible.map((item) => {
            const Icon = item.icon
            const cs = cardState(item)
            const view = cs.kind === 'live' ? STATUS_VIEW[cs.status] : null
            const saved = cs.saved || {}
            const detail =
              cs.kind === 'demo'
                ? 'Demo — belum tersambung ke layanan apa pun.'
                : cs.status === 'connected'
                  ? saved.detail || 'Kredensial tersimpan di server.'
                  : cs.status === 'error'
                    ? saved.lastError || 'Koneksi gagal saat pemeriksaan terakhir.'
                    : 'Belum ada kredensial. Klik Connect untuk mengisi.'

            return (
              <article key={item.id} className={`${CARD} p-lg flex flex-col`}>
                <div className="flex items-start justify-between gap-sm">
                  <IconTile icon={Icon} />
                  {cs.kind === 'demo' ? (
                    <StatusChip tone="neutral">Demo</StatusChip>
                  ) : (
                    <StatusChip
                      tone={view.tone}
                      icon={view.icon}
                      spin={cs.status === 'loading'}
                    >
                      {view.label}
                    </StatusChip>
                  )}
                </div>

                <h2 className="mt-md text-body-md font-semibold text-ink">{item.name}</h2>
                <p className="mt-xxs text-body-sm text-body line-clamp-2">{item.description}</p>

                <p
                  className={`mt-xs text-caption ${cs.status === 'error' ? 'text-danger' : 'text-body'} line-clamp-2`}
                >
                  {detail}
                </p>

                <div className="mt-md pt-md border-t border-hairline flex items-center justify-between gap-sm">
                  <span className="text-caption text-body">{item.category}</span>

                  {cs.kind === 'demo' ? (
                    <button
                      type="button"
                      disabled
                      className={`${BUTTON_SECONDARY_SM} opacity-50 cursor-not-allowed`}
                      aria-label={`${item.name} belum tersedia`}
                    >
                      Belum tersedia
                    </button>
                  ) : cs.status === 'connected' ? (
                    <div className="flex items-center gap-xs">
                      <button
                        type="button"
                        onClick={() => runAction(item, () => onTest(item.id))}
                        disabled={busyId === item.id}
                        className={BUTTON_SECONDARY_SM}
                      >
                        Test
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          if (confirmId !== item.id) {
                            setConfirmId(item.id)
                            return
                          }
                          setConfirmId('')
                          runAction(item, () => onDisconnect(item.id))
                        }}
                        className={`${BUTTON_SECONDARY_SM} ${confirmId === item.id ? 'text-danger border-danger' : ''}`}
                        aria-label={`Disconnect ${item.name}`}
                      >
                        {confirmId === item.id ? 'Yakin?' : 'Disconnect'}
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setFormFor(item)}
                      className={`${BUTTON_PRIMARY_SM} inline-flex items-center gap-xxs`}
                    >
                      <Plus size={12} strokeWidth={2.5} aria-hidden="true" />
                      Connect
                    </button>
                  )}
                </div>
              </article>
            )
          })}
        </div>
      )}

      <Modal
        open={Boolean(formFor)}
        onClose={() => setFormFor(null)}
        title={formFor ? PROVIDER_FORMS[formFor.provider].title : ''}
      >
        {formFor && (
          <ConnectForm
            provider={formFor.provider}
            item={formFor}
            onClose={() => setFormFor(null)}
            onSubmit={(values) => onConnect(formFor.id, values)}
          />
        )}
      </Modal>
    </div>
  )
}
