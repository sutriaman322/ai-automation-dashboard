// Presentational tone tokens shared by StatusChip, IconTile, the notification
// list and the run step dots. Backed by CSS custom properties, so they follow
// the active theme. Every foreground/background pair clears 4.5:1 in both.

export const TONES = {
  success: 'bg-success-soft text-success',
  warning: 'bg-warning-soft text-warning',
  danger: 'bg-danger-soft text-danger',
  info: 'bg-info-soft text-info',
  neutral: 'bg-canvas-soft-2 text-body',
}

// Solid dot variants for inline indicators that have no text of their own.
export const DOT_TONES = {
  success: 'bg-success',
  warning: 'bg-warning',
  danger: 'bg-danger',
  info: 'bg-link',
  neutral: 'bg-hairline-strong',
}
