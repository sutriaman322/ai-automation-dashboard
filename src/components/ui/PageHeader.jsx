import { EYEBROW } from './styles.js'

export default function PageHeader({ eyebrow, title, description }) {
  return (
    <header>
      <p className={EYEBROW}>{eyebrow}</p>
      <h1 className="mt-xxs text-display-lg font-semibold text-ink">{title}</h1>
      {description && (
        <p className="mt-xs text-body-md text-body max-w-[560px]">
          {description}
        </p>
      )}
    </header>
  )
}
