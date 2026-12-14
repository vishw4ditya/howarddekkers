import { Mail, Phone, PlaySquare, Video } from 'lucide-react';
import { ROUTES } from '../config';
import { siteData } from '../data/siteData';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';

// Contact tab screen: side-by-side Email & Phone cards above Zoom Call and Free Webinar cards.
export function ContactScreen({
  onOpenCallSheet,
  onOpenZoomSheet,
  onNavigate,
}) {
  const { contact } = siteData;

  return (
    <div className="animate-screen-in px-4 pt-4 space-y-4 max-w-4xl mx-auto">
      <div className="grid grid-cols-2 gap-3">
        <a href={contact.emailHref} className="block min-w-0">
          <Card
            padding="p-4"
            className="h-full space-y-3 hover:border-primary/40 transition-colors"
          >
            <span className="w-10 h-10 rounded-xl bg-bg text-primary flex items-center justify-center shrink-0">
              <Mail className="w-5 h-5" aria-hidden="true" />
            </span>
            <div className="min-w-0 space-y-0.5">
              <p className="text-xs text-ink-muted">Email</p>
              <p className="text-xs font-semibold text-ink break-all leading-snug">
                {contact.email}
              </p>
            </div>
          </Card>
        </a>

        <button
          type="button"
          onClick={onOpenCallSheet}
          className="block w-full min-w-0 text-left"
        >
          <Card
            padding="p-4"
            className="h-full space-y-3 hover:border-primary/40 transition-colors"
          >
            <span className="w-10 h-10 rounded-xl bg-bg text-primary flex items-center justify-center shrink-0">
              <Phone className="w-5 h-5" aria-hidden="true" />
            </span>
            <div className="min-w-0 space-y-0.5">
              <p className="text-xs text-ink-muted">Phone</p>
              <p className="text-xs font-semibold text-ink leading-snug">
                {contact.phone}
              </p>
            </div>
          </Card>
        </button>
      </div>

      <div className="grid grid-cols-1 tablet:grid-cols-2 gap-4">
        <Card className="flex flex-col justify-between gap-4">
          <div className="space-y-2">
            <div className="w-10 h-10 rounded-xl bg-surface-muted text-primary flex items-center justify-center">
              <Video className="w-5 h-5" aria-hidden="true" />
            </div>
            <h2 className="text-base font-bold text-ink">{contact.zoomCard.title}</h2>
            <p className="text-xs text-ink-muted leading-relaxed">
              {contact.zoomCard.description}
            </p>
          </div>
          <Button fullWidth onClick={onOpenZoomSheet}>
            {contact.zoomCard.ctaLabel}
          </Button>
        </Card>

        <Card className="flex flex-col justify-between gap-4">
          <div className="space-y-2">
            <div className="w-10 h-10 rounded-xl bg-surface-muted text-primary flex items-center justify-center">
              <PlaySquare className="w-5 h-5" aria-hidden="true" />
            </div>
            <h2 className="text-base font-bold text-ink">{contact.webinarCard.title}</h2>
            <p className="text-xs text-ink-muted leading-relaxed">
              {contact.webinarCard.description}
            </p>
          </div>
          <Button variant="outline" fullWidth onClick={() => onNavigate(ROUTES.WEBINAR)}>
            {contact.webinarCard.ctaLabel}
          </Button>
        </Card>
      </div>
    </div>
  );
}
