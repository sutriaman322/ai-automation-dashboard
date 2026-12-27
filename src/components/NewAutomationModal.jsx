import { useEffect, useState } from 'react'
import Modal from './Modal.jsx'
import {
  BUTTON_CTA,
  BUTTON_SECONDARY,
  FIELD,
  FIELD_LABEL,
} from './ui/styles.js'

export default function NewAutomationModal({ open, onClose, onCreate }) {
  const [name, setName] = useState('')
  const [trigger, setTrigger] = useState('webhook')
  const [description, setDescription] = useState('')

  // Reset when the dialog closes, wherever that happens. Modal's own close
  // paths (Escape, backdrop, X, Cancel) reach onClose, but App also closes the
  // dialog on navigation — its hashchange handler sets newAutoOpen to false
  // without onClose ever running. Previously a name typed and then abandoned by
  // clicking a nav link reappeared the next time the dialog opened, and
  // submitting it created an automation the user thought they had discarded.
  // Keying the reset to the prop closes that gap for any future close path too.
  useEffect(() => {
    if (open) return
    setName('')
    setTrigger('webhook')
    setDescription('')
  }, [open])

  const handleSubmit = (e) => {
    e.preventDefault()
    const trimmed = name.trim()
    if (!trimmed) return
    onCreate({
      name: trimmed,
      trigger,
      description: description.trim(),
    })
    onClose()
  }

  return (
    <Modal open={open} onClose={onClose} title="New automation.">
      <form onSubmit={handleSubmit} className="space-y-md">
        <div>
          <label htmlFor="auto-name" className={FIELD_LABEL}>
            Name
          </label>
          <input
            id="auto-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Inbound ticket triage"
            className={`${FIELD} h-10`}
            required
            autoComplete="off"
            data-autofocus
          />
        </div>

        <div>
          <label htmlFor="auto-trigger" className={FIELD_LABEL}>
            Trigger
          </label>
          <select
            id="auto-trigger"
            value={trigger}
            onChange={(e) => setTrigger(e.target.value)}
            className={`${FIELD} h-10`}
          >
            <option value="webhook">Webhook</option>
            <option value="schedule">Schedule</option>
            <option value="event">Event</option>
            <option value="upload">Upload</option>
          </select>
        </div>

        <div>
          <label htmlFor="auto-desc" className={FIELD_LABEL}>
            Description
          </label>
          <textarea
            id="auto-desc"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="What should this automation do?"
            rows={3}
            className={`${FIELD} py-xs resize-none`}
          />
        </div>

        <div className="flex items-center justify-end gap-sm pt-sm">
          <button
            type="button"
            onClick={onClose}
            className={BUTTON_SECONDARY}
          >
            Cancel
          </button>
          {/* Disabled is a visual state only — `required` on the name input is
              what actually blocks submission, and it moves focus to the empty
              field with a native message rather than failing silently. The
              guard in handleSubmit covers the programmatic path. */}
          <button
            type="submit"
            disabled={!name.trim()}
            className={`${BUTTON_CTA} disabled:opacity-40 disabled:cursor-not-allowed`}
          >
            Create automation
          </button>
        </div>
      </form>
    </Modal>
  )
}
