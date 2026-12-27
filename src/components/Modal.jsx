import { useEffect, useId, useRef } from 'react'
import { X } from 'lucide-react'
import { GLASS_DIALOG } from './ui/styles.js'

const FOCUSABLE =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'

export default function Modal({ open, onClose, title, children }) {
  const dialogRef = useRef(null)
  const titleId = useId()
  const onCloseRef = useRef(onClose)

  // Track the latest onClose without re-running the open/close effect below.
  // Callers pass an inline arrow, so a [open, onClose] dependency re-runs the
  // trap on every parent render and steals focus on every keystroke.
  useEffect(() => {
    onCloseRef.current = onClose
  }, [onClose])

  useEffect(() => {
    if (!open) return

    const dialog = dialogRef.current
    const prevActive = document.activeElement

    const handleKey = (e) => {
      if (e.key === 'Escape') {
        onCloseRef.current?.()
        return
      }
      if (e.key === 'Tab') {
        const focusable = dialog?.querySelectorAll(FOCUSABLE)
        if (!focusable || focusable.length === 0) {
          e.preventDefault()
          return
        }
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }

    document.addEventListener('keydown', handleKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const initial =
      dialog?.querySelector('[data-autofocus]') ??
      dialog?.querySelector(FOCUSABLE)
    initial?.focus?.()

    return () => {
      document.removeEventListener('keydown', handleKey)
      document.body.style.overflow = prevOverflow
      prevActive?.focus?.()
    }
  }, [open])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
    >
      {/* A dedicated scrim token, not bg-ink — ink inverts in dark mode and a
          near-white backdrop would wash the page out. */}
      <div
        className="absolute inset-0 bg-scrim/60 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      {/* GLASS_DIALOG, not GLASS: over the dark scrim an 85% dialog drops
          body text to roughly 6.5:1. 95% holds 7.9:1. */}
      <div
        ref={dialogRef}
        className={`${GLASS_DIALOG} relative w-full max-w-[480px] max-h-[calc(100vh-2rem)] overflow-y-auto rounded-lg shadow-level-5 p-xl`}
      >
        <div className="flex items-start justify-between gap-sm mb-lg">
          <h2
            id={titleId}
            className="text-display-sm font-semibold text-ink"
          >
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center justify-center w-9 h-9 -mr-xs -mt-xs rounded-sm text-body hover:bg-canvas-soft-2 hover:text-ink transition-colors"
            aria-label="Close dialog"
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>
        {children}
      </div>
    </div>
  )
}
