// Shared class strings for surfaces that repeat across pages. Kept as plain
// constants rather than components so each call site can add its own layout
// classes (widths, flex, padding) without prop plumbing.

// Default elevated container.
export const CARD = 'bg-canvas rounded-md shadow-level-2'

// Small uppercase monospace label — page eyebrows, table headers, section
// captions. Always the same size and tracking.
export const EYEBROW =
  'text-caption font-mono uppercase tracking-[0.08em] text-body'

// Form controls.
export const FIELD =
  'w-full px-sm rounded-sm border border-hairline bg-canvas text-body-sm text-ink placeholder:text-mute transition-colors focus:border-ink'
export const FIELD_LABEL = 'block text-body-sm font-medium text-ink mb-xxs'

// Pill buttons used in modals and page footers.
export const BUTTON_PRIMARY =
  'h-10 px-md rounded-pill bg-ink text-on-primary text-body-sm font-medium hover:opacity-90 transition-opacity'
export const BUTTON_SECONDARY =
  'h-10 px-md rounded-pill border border-hairline bg-canvas text-body-sm font-medium text-ink hover:bg-canvas-soft-2 transition-colors'

// Compact buttons used inside cards.
export const BUTTON_PRIMARY_SM =
  'h-8 px-sm rounded-sm text-body-sm font-medium text-on-primary bg-ink hover:opacity-90 transition-opacity'
export const BUTTON_SECONDARY_SM =
  'h-8 px-sm rounded-sm text-body-sm font-medium text-ink bg-canvas border border-hairline hover:bg-canvas-soft-2 transition-colors'
