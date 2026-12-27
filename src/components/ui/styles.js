// Shared class strings for surfaces that repeat across pages. Kept as plain
// constants rather than components so each call site can add its own layout
// classes (widths, flex, padding) without prop plumbing.

// Default elevated container. DESIGN.md Level 2 — stacked sub-pixel offsets
// plus an inset hairline ring, never a single heavy drop-shadow.
export const CARD = 'bg-canvas rounded-md shadow-level-2'

// Small uppercase monospace label — page eyebrows, table headers, section
// captions. Maps to DESIGN.md `caption-mono`: 12px, letterSpacing 0. Uppercase
// is the one place the brand allows it, but positive tracking is never allowed.
export const EYEBROW = 'text-caption font-mono uppercase text-body'

// Form controls. DESIGN.md `form-input`: 40px tall, 6px radius, hairline
// border, body-sm.
export const FIELD =
  'w-full px-sm rounded-sm border border-hairline bg-canvas text-body-sm text-ink placeholder:text-mute transition-colors focus:border-ink'
export const FIELD_LABEL = 'block text-body-sm font-medium text-ink mb-xxs'

// Pill buttons used in modals and page footers. DESIGN.md `button-primary`
// scale — 100px marketing pill.
export const BUTTON_PRIMARY =
  'h-10 px-md rounded-pill bg-ink text-on-primary text-body-sm font-medium hover:opacity-90 transition-opacity'
export const BUTTON_SECONDARY =
  'h-10 px-md rounded-pill border border-hairline bg-canvas text-body-sm font-medium text-ink hover:bg-canvas-soft-2 transition-colors'

// Compact buttons used inside cards. DESIGN.md nav scale — 6px radius, not the
// marketing pill. The two scales are never mixed on one screen.
export const BUTTON_PRIMARY_SM =
  'h-8 px-sm rounded-sm text-body-sm font-medium text-on-primary bg-ink hover:opacity-90 transition-opacity'
export const BUTTON_SECONDARY_SM =
  'h-8 px-sm rounded-sm text-body-sm font-medium text-ink bg-canvas border border-hairline hover:bg-canvas-soft-2 transition-colors'
