import { Phone, Play } from 'lucide-react';
import { siteData } from '../data/siteData';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { VimeoEmbed } from '../components/ui/VimeoEmbed';

// Free Webinar screen with tap-to-load Vimeo player and verbatim webinar text.
export function WebinarScreen({ onOpenVideoSheet, onOpenContactSheet, onRequireAuth }) {
  const { webinar } = siteData;

  return (
    <div className="animate-screen-in px-4 pt-4 space-y-4 max-w-3xl mx-auto">
      <Card className="space-y-4">
        <h2 className="text-xl font-bold text-ink leading-snug">{webinar.title}</h2>

        <VimeoEmbed
          vimeoId={webinar.vimeoId}
          embedUrl={webinar.vimeoEmbedUrl}
          title={webinar.ctaLabel}
          posterImage={webinar.posterImage}
          onRequireAuth={onRequireAuth}
        />

        <p className="text-sm text-ink-muted leading-relaxed">{webinar.description}</p>

        <div className="grid grid-cols-2 gap-2.5 pt-1">
          <Button
            fullWidth
            aria-label={webinar.ctaLabel}
            className="!px-3 !text-xs"
            onClick={() =>
              onOpenVideoSheet({
                title: webinar.title,
                vimeoId: webinar.vimeoId,
                embedUrl: webinar.vimeoEmbedUrl,
              })
            }
          >
            <Play className="w-3.5 h-3.5 fill-current shrink-0" aria-hidden="true" />
            <span>Watch</span>
          </Button>

          <Button
            variant="outline"
            fullWidth
            aria-label={siteData.contact.zoomCard.ctaLabel}
            className="!px-3 !text-xs"
            onClick={onOpenContactSheet}
          >
            <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Book</span>
          </Button>
        </div>
      </Card>
    </div>
  );
}
