const CARD_VARIANTS = {
  surface: 'bg-surface border border-border/60',
  primary: 'bg-primary text-on-primary border border-primary',
};

// Surface card with 22px radius and soft elevation shadow.
export function Card({
  children,
  variant = 'surface',
  className = '',
  padding = 'p-5',
  ...props
}) {
  return (
    <div
      className={`rounded-card shadow-card ${
        CARD_VARIANTS[variant] || CARD_VARIANTS.surface
      } ${padding} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
