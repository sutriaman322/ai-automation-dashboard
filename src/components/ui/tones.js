// Presentational tone tokens shared by StatusChip, IconTile, the notification
// list and the run step dots. Every foreground/background pair here clears
// 4.5:1 contrast against its own background.

export const TONES = {
  success: 'bg-[#e8f7f1] text-[#0a7a54]',
  warning: 'bg-[#ffefcf] text-[#ab570a]',
  danger: 'bg-[#f7d4d6] text-[#c50000]',
  info: 'bg-[#e7f1ff] text-link-deep',
  neutral: 'bg-canvas-soft-2 text-body',
}

// Solid dot variants for inline indicators that have no text of their own.
export const DOT_TONES = {
  success: 'bg-[#0a7a54]',
  warning: 'bg-[#ab570a]',
  danger: 'bg-[#c50000]',
  info: 'bg-link',
  neutral: 'bg-hairline-strong',
}
