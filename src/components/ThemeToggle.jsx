import { Moon, Sun } from 'lucide-react'

// Stable identity so an omitted onToggle cannot throw on click.
const noop = () => {}

// Icon shows the theme you would switch TO, and the accessible name says the
// same thing, so the control is unambiguous without an aria-pressed state.
export default function ThemeToggle({ theme = 'light', onToggle = noop }) {
  const dark = theme === 'dark'
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
      className="inline-flex items-center justify-center w-11 h-11 sm:w-9 sm:h-9 rounded-sm text-body hover:bg-canvas-soft-2 hover:text-ink transition-colors"
    >
      {dark ? (
        <Sun size={16} aria-hidden="true" />
      ) : (
        <Moon size={16} aria-hidden="true" />
      )}
    </button>
  )
}
