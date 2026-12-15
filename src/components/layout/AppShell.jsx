import { ROUTES } from '../../config';
import { BottomNav } from './BottomNav';
import { Header } from './Header';
import { RouteProgressBar } from './RouteProgressBar';

// Root responsive shell: fixed viewport on phones/tablets, centered 390x844 phone frame on desktop.
export function AppShell({
  routeKey,
  headerTitle,
  showHeader,
  showBack = true,
  isAuthenticated = false,
  guestName = 'Guest',
  showBottomNav,
  activeTab,
  unreadCount,
  onBack,
  onNavigate,
  onOpenNotifications,
  onOpenProfile,
  mainRef,
  children,
}) {
  return (
    <div className="desktop-ambient">
      <div className="phone-frame">
        <div className="phone-notch" aria-hidden="true">
          <span className="phone-notch-camera" />
        </div>

        <div id="app-shell">
          <RouteProgressBar routeKey={routeKey} />

          {showHeader && (
            <Header
              title={headerTitle}
              showBack={showBack}
              isAuthenticated={isAuthenticated}
              guestName={guestName}
              onBack={onBack}
              unreadCount={unreadCount}
              onOpenNotifications={onOpenNotifications}
              onOpenProfile={onOpenProfile}
            />
          )}

          <main
            ref={mainRef}
            className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden overscroll-contain no-scrollbar"
          >
            {children}
            {routeKey !== ROUTES.SPLASH && routeKey !== ROUTES.CHAT && (
              <div aria-hidden="true" className="h-5 w-full shrink-0" />
            )}
          </main>

          {showBottomNav && (
            <BottomNav activeRoute={activeTab} onNavigate={onNavigate} />
          )}
        </div>

        <div className="phone-home-indicator" aria-hidden="true" />
      </div>
    </div>
  );
}
