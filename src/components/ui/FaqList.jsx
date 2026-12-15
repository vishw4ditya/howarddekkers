import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Card } from './Card';

// Accessible accordion FAQ list grounded in verified site facts.
export function FaqList({ items }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <Card padding="p-3" className="space-y-2">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        return (
          <div
            key={item.id}
            className="rounded-2xl border border-border bg-bg/60 overflow-hidden"
          >
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? -1 : index)}
              className="w-full min-h-[44px] px-3.5 py-3 flex items-center justify-between gap-2 text-left"
            >
              <span className="text-xs font-semibold text-ink leading-snug">
                {item.question}
              </span>
              <ChevronDown
                className={`w-4 h-4 text-ink-muted shrink-0 transition-transform ${
                  isOpen ? 'rotate-180 text-primary' : ''
                }`}
                aria-hidden="true"
              />
            </button>
            {isOpen && (
              <div className="px-3.5 pb-3 pt-0.5 text-xs text-ink-muted leading-relaxed">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </Card>
  );
}
