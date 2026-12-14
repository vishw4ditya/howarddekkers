import { useEffect, useState } from 'react';

// Thin top progress bar that briefly animates on route transitions.
export function RouteProgressBar({ routeKey }) {
  const [phase, setPhase] = useState('idle');

  useEffect(() => {
    setPhase('loading');
    const midTimer = setTimeout(() => setPhase('finishing'), 90);
    const doneTimer = setTimeout(() => setPhase('idle'), 320);
    return () => {
      clearTimeout(midTimer);
      clearTimeout(doneTimer);
    };
  }, [routeKey]);

  const widthClass =
    phase === 'loading'
      ? 'w-2/3 opacity-100'
      : phase === 'finishing'
      ? 'w-full opacity-100'
      : 'w-full opacity-0';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute top-0 left-0 right-0 z-header h-[3px] overflow-hidden"
    >
      <div
        className={`h-full bg-primary transition-all duration-200 ease-out ${widthClass}`}
      />
    </div>
  );
}
