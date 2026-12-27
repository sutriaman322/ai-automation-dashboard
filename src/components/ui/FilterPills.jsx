// Row of mutually exclusive filter toggles. Rendered as a group of
// aria-pressed buttons rather than a tablist — these filter a list in place
// and there is no tabpanel to switch to.
export default function FilterPills({
  options,
  value,
  onChange,
  label,
  resultCount,
  resultNoun = 'results',
}) {
  return (
    <>
      <div
        className="flex flex-wrap items-center gap-xs"
        role="group"
        aria-label={label}
      >
        {options.map((opt) => {
          const active = value === opt.id
          return (
            <button
              key={opt.id}
              type="button"
              aria-pressed={active}
              onClick={() => onChange(opt.id)}
              className={`h-8 px-sm rounded-full text-body-sm font-medium transition-colors ${
                active
                  ? 'bg-primary text-on-primary'
                  : 'bg-canvas text-body border border-hairline hover:text-ink'
              }`}
            >
              {opt.label}
            </button>
          )
        })}
      </div>

      {typeof resultCount === 'number' && (
        <p className="sr-only" aria-live="polite">
          {resultCount} {resultNoun} shown
        </p>
      )}
    </>
  )
}
