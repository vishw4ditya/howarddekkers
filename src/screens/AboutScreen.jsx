import { siteData } from '../data/siteData';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { LazyImage } from '../components/ui/LazyImage';

// About Howard screen with portrait photo and full verbatim story from howarddekkers.com/about/.
export function AboutScreen({ onOpenContactSheet }) {
  const { about } = siteData;

  return (
    <div className="animate-screen-in px-4 pt-4 space-y-4 max-w-4xl mx-auto">
      <div className="tablet:grid tablet:grid-cols-12 tablet:gap-5 tablet:items-start space-y-4 tablet:space-y-0">
        <div className="tablet:col-span-5 space-y-3">
          <Card padding="p-0" className="overflow-hidden">
            <LazyImage
              src={about.photo}
              alt={about.photoAlt}
              width={738}
              height={1024}
              eager
              containerClassName="w-full aspect-[3/4]"
            />
          </Card>

          <Card variant="primary">
            <p className="text-xs leading-relaxed text-on-primary/95">
              {siteData.home.homeStory}
            </p>
          </Card>
        </div>

        <div className="tablet:col-span-7 space-y-4">
          <Card className="space-y-4">
            <div>
              <h2 className="text-2xl font-bold text-ink">{about.title}</h2>
              <p className="text-sm font-semibold text-primary mt-1">{about.subtitle}</p>
            </div>

            <div className="space-y-3 text-sm text-ink leading-relaxed">
              {about.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="pt-2 border-t border-border">
              <p className="text-sm text-ink-muted">{about.closing}</p>
              <p className="text-base font-bold text-primary mt-0.5">{about.signature}</p>
            </div>

            <Button fullWidth onClick={onOpenContactSheet}>
              {siteData.contactForm.submitLabel}
            </Button>
          </Card>
        </div>
      </div>
    </div>
  );
}
