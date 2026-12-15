import { BookOpen, Calculator, CheckCircle2, PlaySquare, Quote } from 'lucide-react';
import { ROUTES } from '../config';
import { siteData } from '../data/siteData';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { LazyImage } from '../components/ui/LazyImage';
import { SectionHeader } from '../components/ui/SectionHeader';

// Program screen: overview, who it's for, 3-module outline of all 9 verbatim topics, FAQ, and next steps.
export function ProgramScreen({ onOpenContactSheet, onNavigate }) {
  const { program } = siteData;

  return (
    <div className="animate-screen-in px-4 pt-4 space-y-4 max-w-4xl mx-auto">
      <Card padding="p-0" className="overflow-hidden">
        <LazyImage
          src={program.image}
          alt={program.imageAlt}
          width={800}
          height={640}
          eager
          containerClassName="w-full aspect-[5/4]"
        />
        <div className="p-5 space-y-2.5">
          <h2 className="text-xl font-bold text-ink">{program.title}</h2>
          <p className="text-sm font-semibold text-primary">{program.subtitle}</p>
          <p className="text-xs text-ink-muted leading-relaxed">{program.whoItIsFor}</p>
          <p className="text-xs text-ink-muted leading-relaxed">{program.formatNote}</p>
        </div>
      </Card>

      <section aria-labelledby="program-outline-heading" className="space-y-2.5">
        <SectionHeader
          id="program-outline-heading"
          title="Program Outline"
          subtitle="Core topics covered in the program"
        />

        <div className="space-y-3">
          {program.modules.map((mod) => (
            <Card key={mod.id} padding="p-4" className="space-y-2.5">
              <h3 className="text-sm font-bold text-primary">{mod.title}</h3>
              <ul className="space-y-2">
                {mod.topics.map((topic, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="w-4 h-4 text-primary shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span className="text-xs text-ink leading-relaxed">{topic}</span>
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </section>

      <Card className="space-y-3">
        <div className="space-y-1">
          <h3 className="text-base font-bold text-ink">Next Steps</h3>
          <p className="text-xs text-ink-muted leading-relaxed">
            Pricing and enrollment schedules are not listed publicly. Reach out directly or preview the free training first.
          </p>
        </div>

        <Button fullWidth onClick={onOpenContactSheet}>
          {program.contactCtaLabel}
        </Button>

        <div className="grid grid-cols-2 gap-2.5">
          <Button
            variant="outline"
            fullWidth
            className="!px-2.5 !text-xs"
            onClick={() => onNavigate(ROUTES.WEBINAR)}
          >
            <PlaySquare className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Free Webinar</span>
          </Button>

          <Button
            variant="secondary"
            fullWidth
            className="!px-2.5 !text-xs"
            onClick={() => onNavigate(ROUTES.PLANNER)}
          >
            <Calculator className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Freedom Planner</span>
          </Button>
        </div>

        <Button
          variant="ghost"
          fullWidth
          className="!min-h-[40px] !text-xs text-primary"
          onClick={() => onNavigate(ROUTES.PROGRAMS)}
        >
          <BookOpen className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>Explore Proposed Program Ideas</span>
        </Button>
      </Card>

      {/* Verbatim Quote Card */}
      <Card variant="primary" className="space-y-2.5">
        <Quote className="w-6 h-6 text-on-primary/80" aria-hidden="true" />
        <p className="text-sm leading-relaxed">{siteData.home.homeQuote}</p>
      </Card>
    </div>
  );
}
