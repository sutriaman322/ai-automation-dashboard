const KIND_STYLES = {
  success: 'bg-[#e8f7f1] text-[#0a7a54]',
  warning: 'bg-[#fff4e0] text-[#ab570a]',
  info: 'bg-[#e7f1ff] text-link-deep',
}

export default function NotificationsMenu({
  items,
  onMarkRead,
  onMarkAllRead,
  onClose,
}) {
  const unread = items.filter((i) => !i.read).length

  return (
    <div
      id="notifications-panel"
      role="region"
      aria-label="Notifications"
      className="absolute right-0 top-full mt-xs w-[320px] max-w-[calc(100vw-2rem)] bg-canvas rounded-md shadow-level-5 border border-hairline overflow-hidden z-30"
    >
      <div className="flex items-center justify-between px-md h-12 border-b border-hairline">
        <div className="flex items-center gap-xs">
          <span className="text-body-sm font-semibold text-ink">
            Notifications
          </span>
          {unread > 0 && (
            <span className="inline-flex items-center justify-center h-[18px] px-[6px] rounded-full bg-ink text-on-primary text-caption font-medium">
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
                <button
                  type="button"
                  onClick={() => onMarkRead(item.id)}
                  className={`w-full flex items-start gap-sm px-md py-sm text-left transition-colors hover:bg-canvas-soft-2 ${
                    item.read ? '' : 'bg-canvas-soft/60'
                  }`}
                >
                  <span
                    className={`inline-flex items-center justify-center w-8 h-8 rounded-sm shrink-0 ${
                      KIND_STYLES[item.kind] ?? KIND_STYLES.info
                    }`}
                    aria-hidden="true"
                  >
                    <Icon size={14} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-xs">
                      <span className="text-body-sm font-medium text-ink truncate">
                        {item.title}
                      </span>
                      {!item.read && (
                        <span
                          className="inline-block w-[6px] h-[6px] rounded-full bg-error shrink-0"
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
          className="w-full h-10 text-body-sm font-medium text-body hover:text-ink transition-colors"
        >
          Close
        </button>
      </div>
    </div>
  )
}
