import { ArrowRight, MessageSquare } from 'lucide-react';
import { Button } from './Button';
import { Card } from './Card';
import { Chip } from './Chip';

// Minimal educational program card for active offerings and proposed coming-soon ideas.
export function ProgramCard({
  program,
  isAvailable = false,
  actionLabel,
  onAction,
}) {
  return (
    <Card padding="p-3.5" className="space-y-2.5 flex flex-col justify-between">
      <div className="space-y-1.5">
        <Chip
          variant={isAvailable ? 'primary' : 'muted'}
          className="text-[10px] px-2 py-0.5"
        >
          {program.status}
        </Chip>

        <h3 className="text-sm font-bold text-ink leading-snug">{program.title}</h3>

        <p className="text-xs text-ink-muted leading-snug">{program.description}</p>

        <p className="text-[11px] text-ink leading-snug">
          <span className="font-semibold text-primary">Useful for: </span>
          {program.usefulFor}
        </p>
      </div>

      <Button
        variant={isAvailable ? 'primary' : 'outline'}
        fullWidth
        className="!min-h-[40px] !py-2 !text-xs"
        onClick={() => onAction(program)}
      >
        {isAvailable ? (
          <>
            <span>{actionLabel || 'View program'}</span>
            <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          </>
        ) : (
          <>
            <MessageSquare className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{actionLabel || 'Ask about this program'}</span>
          </>
        )}
      </Button>
    </Card>
  );
}
