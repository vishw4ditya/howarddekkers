const CHIP_VARIANTS = {
  muted: 'bg-surface-muted text-primary',
  primary: 'bg-primary text-on-primary',
};

// Compact metadata pill chip.
export function Chip({ children, variant = 'muted', className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${
        CHIP_VARIANTS[variant] || CHIP_VARIANTS.muted
      } ${className}`}
    >
      {children}
    </span>
  );
}
