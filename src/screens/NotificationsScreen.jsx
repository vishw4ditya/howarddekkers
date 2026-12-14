import { Bell, CheckCheck } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';

// Notifications screen built solely from site items with mark-all-read action.
export function NotificationsScreen({
  notifications,
  onMarkAllRead,
  onSelectNotification,
}) {
  const hasUnread = notifications.some((n) => n.unread);

  return (
    <div className="animate-screen-in px-4 pt-4 space-y-4 max-w-3xl mx-auto">
      <div className="flex items-center justify-between gap-2">
        <p className="text-xs font-medium text-ink-muted">
          {hasUnread ? 'Unread updates' : 'All caught up'}
        </p>
        <Button
          variant="secondary"
          onClick={onMarkAllRead}
          disabled={!hasUnread}
          className="text-xs px-3.5 min-h-[40px]"
        >
          <CheckCheck className="w-4 h-4" aria-hidden="true" />
          <span>Mark all as read</span>
        </Button>
      </div>

      <div className="space-y-2.5">
        {notifications.map((item) => (
          <Card key={item.id} padding="p-0" className="overflow-hidden">
            <button
              type="button"
              onClick={() => onSelectNotification(item)}
              className="w-full p-4 flex items-start gap-3 text-left hover:bg-bg/70 transition-colors"
            >
              <span
                className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                  item.unread
                    ? 'bg-primary text-on-primary'
                    : 'bg-surface-muted text-ink-muted'
                }`}
              >
                <Bell className="w-5 h-5" aria-hidden="true" />
              </span>

              <div className="flex-1 min-w-0 space-y-1">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-sm font-semibold text-ink leading-snug">
                    {item.title}
                  </p>
                  {item.unread && (
                    <span
                      aria-label="Unread"
                      className="w-2.5 h-2.5 rounded-full bg-primary shrink-0 mt-1.5"
                    />
                  )}
                </div>
                <p className="text-xs text-ink-muted leading-relaxed">
                  {item.description}
                </p>
              </div>
            </button>
          </Card>
        ))}
      </div>
    </div>
  );
}
