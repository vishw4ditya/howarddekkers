// Compact metadata pill chip.
export function Chip({ children, className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-surface-muted text-primary ${className}`}
    >
      {children}
    </span>
  );
}
