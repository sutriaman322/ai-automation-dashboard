// Shared class strings for surfaces that repeat across pages. Kept as plain
// constants rather than components so each call site can add its own layout
// classes (widths, flex, padding) without prop plumbing.

// Default container. Restrained glassmorphism: 85% opacity plus a small
// backdrop blur over the page's light sources. The card still composites to
// near-white, so body text stays above 7:1 in light and 7:1 in dark.
export const CARD =
  'bg-canvas/85 backdrop-blur-sm rounded-md shadow-level-2'

// Small uppercase monospace label — page eyebrows, table headers, section
// captions. Mono is the technical layer; the violet system specifies no second
// sans, so this stays in JetBrains Mono and there is no positive tracking.
export const EYEBROW = 'text-caption font-mono uppercase text-body'

// Form controls: 40px tall, 6px radius, hairline border, body-sm.
export const FIELD =
  'w-full px-sm rounded-sm border border-hairline bg-canvas text-body-sm text-ink placeholder:text-mute transition-colors focus:border-primary'
export const FIELD_LABEL = 'block text-body-sm font-medium text-ink mb-xxs'

// Pill buttons used in modals and page footers.
export const BUTTON_PRIMARY =
  'h-10 px-md rounded-pill bg-primary text-on-primary text-body-sm font-medium hover:opacity-90 transition-opacity'
export const BUTTON_SECONDARY =
  'h-10 px-md rounded-pill border border-hairline bg-canvas text-body-sm font-medium text-ink hover:bg-canvas-soft-2 transition-colors'

// Compact buttons used inside cards.
export const BUTTON_PRIMARY_SM =
  'h-8 px-sm rounded-sm text-body-sm font-medium text-on-primary bg-primary hover:opacity-90 transition-opacity'
export const BUTTON_SECONDARY_SM =
  'h-8 px-sm rounded-sm text-body-sm font-medium text-ink bg-canvas border border-hairline hover:bg-canvas-soft-2 transition-colors'
