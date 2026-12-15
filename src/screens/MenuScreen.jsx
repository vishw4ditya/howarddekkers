import {
  BookOpen,
  Calculator,
  ChevronRight,
  Contact,
  ExternalLink,
  HelpCircle,
  PlaySquare,
  Quote,
  Scale,
  User,
} from 'lucide-react';
import { ROUTES } from '../config';
import { siteData } from '../data/siteData';
import { Card } from '../components/ui/Card';

// Menu tab: navigation list to inner screens + external Terms of Service and Privacy Policy links.
export function MenuScreen({ onNavigate }) {
  const items = [
    { label: 'About Howard', route: ROUTES.ABOUT, icon: User },
    { label: 'Programs — Proposed Ideas', route: ROUTES.PROGRAMS, icon: BookOpen },
    {
      label: 'Resources — Free Webinar',
      route: ROUTES.WEBINAR,
      icon: PlaySquare,
    },
    { label: 'Financial Freedom Planner', route: ROUTES.PLANNER, icon: Calculator },
    { label: 'Testimonials', route: ROUTES.TESTIMONIALS, icon: Quote },
    { label: 'FAQs', route: ROUTES.FAQS, icon: HelpCircle },
    { label: 'Contact', route: ROUTES.CONTACT, icon: Contact },
  ];

  return (
    <div className="animate-screen-in px-4 pt-4 space-y-4 max-w-3xl mx-auto">
      <Card padding="p-2" className="divide-y divide-border/70">
        {items.map(({ label, route, icon: Icon }) => (
          <button
            key={route}
            type="button"
            onClick={() => onNavigate(route)}
            className="w-full min-h-[52px] px-3 py-2.5 flex items-center justify-between gap-3 text-left hover:bg-bg rounded-xl transition-colors"
          >
            <span className="flex items-center gap-3 min-w-0">
              <span className="w-9 h-9 rounded-xl bg-surface-muted text-primary flex items-center justify-center shrink-0">
                <Icon className="w-4 h-4" aria-hidden="true" />
              </span>
              <span className="text-sm font-semibold text-ink leading-snug">{label}</span>
            </span>
            <ChevronRight className="w-4 h-4 text-ink-muted shrink-0" aria-hidden="true" />
          </button>
        ))}
      </Card>

      <Card padding="p-2" className="divide-y divide-border/70">
        {siteData.legalLinks.map((link) => (
          <a
            key={link.id}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full min-h-[52px] px-3 py-2.5 flex items-center justify-between gap-3 hover:bg-bg rounded-xl transition-colors"
          >
            <span className="flex items-center gap-3 min-w-0">
              <span className="w-9 h-9 rounded-xl bg-surface-muted text-primary flex items-center justify-center shrink-0">
                <Scale className="w-4 h-4" aria-hidden="true" />
              </span>
              <span className="text-sm font-semibold text-ink">{link.label}</span>
            </span>
            <ExternalLink className="w-4 h-4 text-ink-muted shrink-0" aria-hidden="true" />
          </a>
        ))}
      </Card>
    </div>
  );
}
