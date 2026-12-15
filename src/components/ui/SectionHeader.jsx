import { ChevronRight } from 'lucide-react';

// Consistent section heading with optional concise action button.
export function SectionHeader({ title, subtitle, actionLabel, onAction, id }) {
  return (
    <div className="flex items-end justify-between gap-2 px-0.5">
      <div className="min-w-0">
        <h2 id={id} className="text-base font-bold text-ink leading-snug">
          {title}
        </h2>
        {subtitle && (
          <p className="text-xs text-ink-muted mt-0.5 leading-relaxed">{subtitle}</p>
        )}
      </div>

      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="min-h-[40px] px-2 -mr-1 text-xs font-semibold text-primary hover:underline inline-flex items-center gap-0.5 shrink-0"
        >
          <span>{actionLabel}</span>
          <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
