import IconTile from './ui/IconTile.jsx'
import { GLASS } from './ui/styles.js'

const KIND_TONE = {
  success: 'success',
  warning: 'warning',
  info: 'info',
}

export default function NotificationsMenu({
  items = [],
  onMarkRead,
  onMarkAllRead,
  onClose,
}) {
  const unread = items.filter((i) => !i.read).length

  return (
    /* Floating overlay over the page list — GLASS tier. */
    <div
      id="notifications-panel"
      role="region"
      aria-label="Notifications"
      className={`${GLASS} absolute right-0 top-full mt-xs w-[320px] max-w-[calc(100vw-2rem)] rounded-md shadow-level-5 border border-hairline overflow-hidden z-30`}
    >
      <div className="flex items-center justify-between px-md h-12 border-b border-hairline">
        <div className="flex items-center gap-xs">
          <span className="text-body-sm font-semibold text-ink">
            Notifications
          </span>
          {unread > 0 && (
            <span className="inline-flex items-center justify-center h-[18px] px-[6px] rounded-full bg-primary text-on-primary text-caption font-medium">
              {unread}
            </span>
          )}
        </div>
        <button
          type="button"
          onClick={onMarkAllRead}
          disabled={unread === 0}
          className="inline-flex items-center gap-xxs text-caption text-body hover:text-ink disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        >
          Mark all read
        </button>
      </div>

      {items.length === 0 ? (
        <div className="px-md py-lg text-center text-body-sm text-body">
          You are all caught up.
        </div>
      ) : (
        <ul className="max-h-[360px] overflow-y-auto">
          {items.map((item) => {
            const Icon = item.icon
            return (
              <li key={item.id}>
                {/* Full-panel-width button inside an overflow-hidden panel —
                    ring-inset keeps the focus indicator from being clipped. */}
                <button
                  type="button"
                  onClick={() => onMarkRead(item.id)}
                  className={`w-full flex items-start gap-sm px-md py-sm text-left transition-colors hover:bg-canvas-soft-2 focus-visible:ring-inset ${
                    /* Unread rows take the Secondary tint (#A78BFA at 10%)
                       instead of a neutral wash, so the unread state reads as
                       brand violet. This is also the one place `--secondary`
                       earns its keep — it was declared in both themes and
                       referenced by nothing. */
                    item.read ? '' : 'bg-secondary/10'
                  }`}
                >
                  {/* The unread tint and the dot below are both visual only,
                      so read state was invisible to assistive tech. This leads
                      the accessible name for unread items and is absent for
                      read ones, matching how mail clients phrase it. */}
                  {!item.read && <span className="sr-only">Unread</span>}
                  <IconTile
                    icon={Icon}
                    size="sm"
                    tone={KIND_TONE[item.kind] ?? 'info'}
                  />
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-xs">
                      {/* Clipped titles are unrecoverable otherwise — the full
                          string exists only in the DOM. */}
                      <span
                        className="text-body-sm font-medium text-ink truncate"
                        title={item.title}
                      >
                        {item.title}
                      </span>
                      {!item.read && (
                        /* Primary, not Error — unread is a brand state, not a
                           failure. Red stays reserved for failed runs. */
                        <span
                          className="inline-block w-[6px] h-[6px] rounded-full bg-primary shrink-0"
                          aria-hidden="true"
                        />
                      )}
                    </span>
                    <span className="block text-body-sm text-body line-clamp-2">
                      {item.body}
                    </span>
                    <span className="block mt-xxs text-caption text-body font-mono">
                      {item.time}
                    </span>
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
      )}

      <div className="border-t border-hairline">
        <button
          type="button"
          onClick={onClose}
          className="w-full h-10 text-body-sm font-medium text-body hover:text-ink transition-colors focus-visible:ring-inset"
        >
          Close
        </button>
      </div>
    </div>
  )
}
