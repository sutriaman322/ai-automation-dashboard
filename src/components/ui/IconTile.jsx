import { TONES } from './tones.js'

const SIZES = {
  sm: 'w-8 h-8',
  md: 'w-10 h-10',
}

// Square icon container used on integration cards, settings cards and
// notification rows. Decorative, so it is hidden from assistive tech.
export default function IconTile({
  icon: Icon,
  size = 'md',
  tone = 'neutral',
  iconSize,
}) {
  const glyph = iconSize ?? (size === 'sm' ? 14 : 18)
  return (
    <span
      className={`inline-flex items-center justify-center rounded-sm shrink-0 ${
        SIZES[size] ?? SIZES.md
      } ${TONES[tone] ?? TONES.neutral}`}
      aria-hidden="true"
    >
      <Icon size={glyph} />
    </span>
  )
}
