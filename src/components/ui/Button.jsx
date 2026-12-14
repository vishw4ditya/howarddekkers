// Reusable button with accessible >=44px tap target and theme token variants.
const VARIANTS = {
  primary: 'bg-primary text-on-primary hover:bg-primary-dark active:scale-[0.99] shadow-sm',
  secondary: 'bg-surface-muted text-primary hover:bg-border/70 active:scale-[0.99]',
  outline: 'bg-surface text-primary border border-primary hover:bg-surface-muted/60 active:scale-[0.99]',
  danger: 'bg-surface text-danger border border-danger/60 hover:bg-danger/10 active:scale-[0.99]',
  ghost: 'bg-transparent text-ink hover:bg-surface-muted/70',
};

export function Button({
  children,
  variant = 'primary',
  fullWidth = false,
  className = '',
  type = 'button',
  ...props
}) {
  return (
    <button
      type={type}
      className={`min-h-[44px] px-5 py-2.5 rounded-full font-semibold text-sm inline-flex items-center justify-center gap-2 transition-all disabled:opacity-50 disabled:pointer-events-none ${
        VARIANTS[variant] || VARIANTS.primary
      } ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
