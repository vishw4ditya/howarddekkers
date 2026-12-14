import { Home, Menu, MessageSquare, Podcast } from 'lucide-react';
import { ROUTES } from '../../config';

const NAV_ITEMS = [
  { route: ROUTES.HOME, label: 'Home', icon: Home },
  {
    route: ROUTES.PODCASTS,
    label: 'Interviews',
    ariaLabel: 'Interviews & Collaborations',
    icon: Podcast,
  },
  { route: ROUTES.CHAT, label: 'Chat', icon: MessageSquare },
  { route: ROUTES.MENU, label: 'Menu', icon: Menu },
];

// Full-width dark primary bottom bar with icon + tiny label below each tab.
export function BottomNav({ activeRoute, onNavigate }) {
  return (
    <nav
      aria-label="Main navigation"
      className="shrink-0 relative z-nav bg-primary text-on-primary border-t border-on-primary/10 safe-bottom-pad"
    >
      <div
        role="tablist"
        aria-label="Primary tabs"
        className="w-full max-w-3xl mx-auto grid grid-cols-4"
      >
        {NAV_ITEMS.map(({ route, label, ariaLabel, icon: Icon }) => {
          const isActive = activeRoute === route;
          return (
            <button
              key={route}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={ariaLabel || label}
              onClick={() => onNavigate(route)}
              className={`relative min-h-[54px] pt-2 pb-1 px-1 flex flex-col items-center justify-center gap-0.5 transition-colors ${
                isActive
                  ? 'text-on-primary'
                  : 'text-on-primary/70 hover:text-on-primary'
              }`}
            >
              {isActive && (
                <span
                  aria-hidden="true"
                  className="absolute top-0 left-3 right-3 h-[3px] rounded-b-full bg-on-primary"
                />
              )}
              <Icon className="w-5 h-5" aria-hidden="true" />
              <span className={`text-[10px] leading-tight ${isActive ? 'font-semibold' : 'font-medium'}`}>
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
