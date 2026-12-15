import { siteData } from '../data/siteData';
import { Card } from '../components/ui/Card';
import { VimeoEmbed } from '../components/ui/VimeoEmbed';

// Testimonials screen with 9 tap-to-load Vimeo student testimonial videos.
export function TestimonialsScreen({ onRequireAuth }) {
  const { testimonials } = siteData;

  return (
    <div className="animate-screen-in px-4 pt-4 space-y-4 max-w-5xl mx-auto">
      <div className="px-0.5">
        <h2 className="text-xl font-bold text-ink">{testimonials.heading}</h2>
      </div>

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
    </div>
  );
}
