import { useState } from 'react';
import { Check, ChevronDown, Quote } from 'lucide-react';
import { siteData } from '../data/siteData';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { LazyImage } from '../components/ui/LazyImage';

// Program screen with 9 interactive checklist/accordion items, "Find out more!" CTA, and quote card.
export function ProgramScreen({ onOpenContactSheet }) {
  const { program } = siteData;
  const [checkedItems, setCheckedItems] = useState({});
  const [expandedIndex, setExpandedIndex] = useState(0);

  const toggleCheck = (index) => {
    setCheckedItems((prev) => ({ ...prev, [index]: !prev[index] }));
  };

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
        <div className="p-5 space-y-2">
          <h2 className="text-xl font-bold text-ink">{program.title}</h2>
          <p className="text-sm font-medium text-primary">{program.subtitle}</p>
        </div>
      </Card>

      <Card padding="p-4" className="space-y-2.5">
        {program.points.map((point, index) => {
          const isChecked = Boolean(checkedItems[index]);
          const isExpanded = expandedIndex === index;
          return (
            <div
              key={index}
              className="rounded-2xl border border-border bg-bg/60 overflow-hidden"
            >
              <div className="flex items-start gap-2.5 p-3">
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={isChecked}
                  aria-label={`Mark point ${index + 1}`}
                  onClick={() => toggleCheck(index)}
                  className={`mt-0.5 min-w-[28px] min-h-[28px] rounded-lg border flex items-center justify-center shrink-0 transition-colors ${
                    isChecked
                      ? 'bg-primary border-primary text-on-primary'
                      : 'bg-surface border-border text-transparent'
                  }`}
                >
                  <Check className="w-4 h-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  aria-expanded={isExpanded}
                  onClick={() => setExpandedIndex(isExpanded ? -1 : index)}
                  className="flex-1 text-left flex items-start justify-between gap-2 min-h-[28px]"
                >
                  <span
                    className={`text-sm leading-relaxed ${
                      isExpanded ? 'font-semibold text-ink' : 'font-medium text-ink'
                    }`}
                  >
                    {point}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-ink-muted shrink-0 mt-1 transition-transform ${
                      isExpanded ? 'rotate-180 text-primary' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>
          );
        })}

        <div className="pt-2">
          <Button fullWidth onClick={onOpenContactSheet}>
            {program.ctaLabel}
          </Button>
        </div>
      </Card>

      {/* Verbatim Quote Card */}
      <Card variant="primary" className="space-y-2.5">
        <Quote className="w-6 h-6 text-on-primary/80" aria-hidden="true" />
        <p className="text-sm leading-relaxed">{siteData.home.homeQuote}</p>
      </Card>
    </div>
  );
}
