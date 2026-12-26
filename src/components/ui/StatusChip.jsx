import { TONES } from './tones.js'

// Pill for run status, integration connection state, and similar. Colour is
// never the only signal — pass an icon and a text label so the chip still
// reads without it.
export default function StatusChip({
  tone = 'neutral',
  icon: Icon,
  spin = false,
  className = '',
  children,
}) {
  return (
    <span
      className={`inline-flex items-center gap-xxs h-6 px-xs rounded-full text-caption font-medium shrink-0 ${
        TONES[tone] ?? TONES.neutral
      } ${className}`}
    >
      {Icon && (
        <Icon
          size={12}
          strokeWidth={2.5}
          className={spin ? 'animate-spin' : undefined}
          aria-hidden="true"
        />
      )}
      {children}
    </span>
  )
}
