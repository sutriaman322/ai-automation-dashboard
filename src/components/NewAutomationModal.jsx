import { useState } from 'react'
import Modal from './Modal.jsx'

export default function NewAutomationModal({ open, onClose, onCreate }) {
  const [name, setName] = useState('')
  const [trigger, setTrigger] = useState('webhook')
  const [description, setDescription] = useState('')

  const reset = () => {
    setName('')
    setTrigger('webhook')
    setDescription('')
  }

  const handleClose = () => {
    reset()
    onClose()
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const trimmed = name.trim()
    if (!trimmed) return
    onCreate({
      name: trimmed,
      trigger,
      description: description.trim(),
    })
    reset()
    onClose()
  }

  return (
    <Modal open={open} onClose={handleClose} title="New automation.">
      <form onSubmit={handleSubmit} className="space-y-md">
        <div>
          <label
            htmlFor="auto-name"
            className="block text-body-sm font-medium text-ink mb-xxs"
          >
            Name
          </label>
          <input
            id="auto-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Inbound ticket triage"
            className="w-full h-10 px-sm rounded-sm border border-hairline bg-canvas text-body-sm text-ink placeholder:text-mute focus:outline-none"
            required
            autoComplete="off"
          />
        </div>

        <div>
          <label
            htmlFor="auto-trigger"
            className="block text-body-sm font-medium text-ink mb-xxs"
          >
            Trigger
          </label>
          <select
            id="auto-trigger"
            value={trigger}
            onChange={(e) => setTrigger(e.target.value)}
            className="w-full h-10 px-sm rounded-sm border border-hairline bg-canvas text-body-sm text-ink focus:outline-none"
          >
            <option value="webhook">Webhook</option>
            <option value="schedule">Schedule</option>
            <option value="event">Event</option>
            <option value="upload">Upload</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="auto-desc"
            className="block text-body-sm font-medium text-ink mb-xxs"
          >
            Description
          </label>
          <textarea
            id="auto-desc"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="What should this automation do?"
            rows={3}
            className="w-full px-sm py-xs rounded-sm border border-hairline bg-canvas text-body-sm text-ink placeholder:text-mute focus:outline-none resize-none"
          />
        </div>

        <div className="flex items-center justify-end gap-sm pt-sm">
          <button
            type="button"
            onClick={handleClose}
            className="h-10 px-md rounded-pill border border-hairline bg-canvas text-body-sm font-medium text-ink hover:bg-canvas-soft-2 transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={!name.trim()}
            className="h-10 px-md rounded-pill bg-ink text-on-primary text-body-sm font-medium hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed transition-opacity"
          >
            Create automation
          </button>
        </div>
      </form>
    </Modal>
  )
}
