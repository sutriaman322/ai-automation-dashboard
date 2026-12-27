// Shared class strings for surfaces that repeat across pages. Kept as plain
// constants rather than components so each call site can add its own layout
// classes (widths, flex, padding) without prop plumbing.

// Content surface — the plane most text sits on. 90% opacity plus a 4px blur:
// the page's violet/cyan light sources show faintly through and the edge where
// they pass beneath a card is softened, but the composite sits within a couple
// of steps of opaque, so body text stays above 8:1 in light and 7:1 in dark.
// Deliberately the least frosted of the three tiers.
export const CARD = 'bg-canvas/90 backdrop-blur-subtle rounded-md shadow-level-2'

// Floating overlay tier — the sticky top bar and the notifications panel. These
// have real content scrolling underneath, so they take the full 16px frost from
// the 10–20px range. 85% keeps the page readable through them without the
// overlay's own text losing contrast.
export const GLASS = 'bg-canvas/85 backdrop-blur-md'

// Dialog tier — same idea, higher opacity. A dialog sits over the dark scrim
// rather than page content, and at 85% the scrim pulled body text to roughly
// 6.5:1. At 95% it composites to about #F7F7F7 and body text holds 7.9:1.
export const GLASS_DIALOG = 'bg-canvas/95 backdrop-blur-sm'

// Small uppercase monospace label — page eyebrows, table headers, section
// captions. UIUX-DESIGN-SYSTEM.md names no mono face; JetBrains Mono is kept
// for the technical layer. No positive tracking.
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

// The create action uses the cyan Accent/CTA token, not Primary. Label text is
// black: white on #0891B2 is 3.68:1 and fails; black is 5.71:1 and passes.
// The dark-theme accent is #22D3EE, where black is 11.62:1.
export const BUTTON_CTA =
  'h-10 px-md rounded-pill bg-accent text-on-accent text-body-sm font-semibold hover:opacity-90 transition-opacity'

// Compact buttons used inside cards.
export const BUTTON_PRIMARY_SM =
  'h-8 px-sm rounded-sm text-body-sm font-medium text-on-primary bg-primary hover:opacity-90 transition-opacity'
export const BUTTON_SECONDARY_SM =
  'h-8 px-sm rounded-sm text-body-sm font-medium text-ink bg-canvas border border-hairline hover:bg-canvas-soft-2 transition-colors'
