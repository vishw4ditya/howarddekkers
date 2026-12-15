import { ROUTES } from '../config';
import { siteData } from '../data/siteData';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { SectionHeader } from '../components/ui/SectionHeader';
import { VimeoEmbed } from '../components/ui/VimeoEmbed';

// Testimonials screen with 9 tap-to-load Vimeo student testimonial videos and clear next steps.
export function TestimonialsScreen({ onRequireAuth, onNavigate, onOpenContactSheet }) {
  const { testimonials } = siteData;

  return (
    <div className="animate-screen-in px-4 pt-4 space-y-4 max-w-5xl mx-auto">
      <SectionHeader
        title={testimonials.heading}
        subtitle="9 unedited video testimonials published on howarddekkers.com."
      />

      <div className="grid grid-cols-1 tablet:grid-cols-3 gap-4">
        {testimonials.videos.map((video) => (
          <Card key={video.id} padding="p-3" className="space-y-2.5">
            <VimeoEmbed
              vimeoId={video.id}
              title={video.label}
              onRequireAuth={onRequireAuth}
            />
            <p className="text-sm font-semibold text-ink px-1">{video.label}</p>
          </Card>
        ))}
      </div>

      <Card className="space-y-3">
        <div className="space-y-1">
          <h3 className="text-base font-bold text-ink">Explore Next</h3>
          <p className="text-xs text-ink-muted leading-relaxed">
            Watch the free 30-minute training or reach out directly with questions about the program.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-2.5">
          <Button
            variant="outline"
            fullWidth
            className="!px-2.5 !text-xs"
            onClick={() => onNavigate(ROUTES.WEBINAR)}
          >
            Free Webinar
          </Button>
          <Button
            fullWidth
            className="!px-2.5 !text-xs"
            onClick={onOpenContactSheet}
          >
            Contact us for details
          </Button>
        </div>
      </Card>
    </div>
  );
}
