import { ArrowLeft, Bell, User } from 'lucide-react';
import userAvatar from '../../assets/user-avatar.jpg';
import { siteData } from '../../data/siteData';

// Solid primary sticky header matching the reference top bar.
export function Header({
  title,
  showBack = true,
  isAuthenticated = false,
  guestName = 'Guest',
  onBack,
  unreadCount = 0,
  onOpenNotifications,
  onOpenProfile,
}) {
  return (
    <header className="shrink-0 z-header safe-top bg-primary text-on-primary px-4 py-2.5 flex items-center justify-between gap-2 shadow-sm">
      {showBack ? (
        <>
          <div className="flex items-center shrink-0 -ml-1 w-[40px]">
            <button
              type="button"
              onClick={onBack}
              aria-label="Go back"
              className="min-w-[40px] min-h-[40px] rounded-full flex items-center justify-center text-on-primary hover:bg-on-primary/10 active:scale-95 transition-colors shrink-0"
            >
              <ArrowLeft className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <h1 className="text-base font-semibold text-on-primary truncate text-center flex-1">
            {title}
          </h1>
        </>
      ) : (
        <div className="min-w-0 flex-1 flex items-center">
          <img
            src={siteData.brand.logoWhite}
            alt={siteData.brand.fullTitle}
            width={150}
            height={40}
            loading="eager"
            className="h-7 w-auto object-contain object-left"
          />
        </div>
      )}

      <div className={`flex items-center justify-end gap-1 shrink-0 -mr-1 ${showBack ? 'w-[40px]' : ''}`}>
        {!showBack && (
          <button
            type="button"
            onClick={onOpenNotifications}
            aria-label={unreadCount > 0 ? `Notifications (${unreadCount} unread)` : 'Notifications'}
            className="relative min-w-[40px] min-h-[40px] rounded-full flex items-center justify-center text-on-primary hover:bg-on-primary/10 active:scale-95 transition-colors shrink-0"
          >
            <Bell className="w-5 h-5" aria-hidden="true" />
            {unreadCount > 0 && (
              <span
                aria-hidden="true"
                className="absolute top-2 right-2 w-2.5 h-2.5 rounded-full bg-surface ring-2 ring-primary"
              />
            )}
          </button>
        )}

        <button
          type="button"
          onClick={onOpenProfile}
          title={guestName}
          aria-label={`Profile: ${guestName}`}
          className="min-w-[40px] min-h-[40px] rounded-full flex items-center justify-center hover:bg-on-primary/10 active:scale-95 transition-colors"
        >
          {isAuthenticated ? (
            <span className="w-8 h-8 rounded-full overflow-hidden ring-1 ring-on-primary/40 flex items-center justify-center">
              <img
                src={userAvatar}
                alt={guestName}
                width={32}
                height={32}
                loading="eager"
                className="w-full h-full object-cover object-top"
              />
            </span>
          ) : (
            <span className="w-8 h-8 rounded-full bg-on-primary/15 text-on-primary flex items-center justify-center">
              <User className="w-4 h-4" aria-hidden="true" />
            </span>
          )}
        </button>
      </div>
    </header>
  );
}
