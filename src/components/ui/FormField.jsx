// Accessible, reusable form field supporting text inputs, textareas, and select controls.
export function FormField({
  id,
  label,
  error,
  hint,
  as = 'input',
  children,
  className = '',
  ...props
}) {
  const baseClass =
    'w-full min-h-[44px] rounded-2xl border bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/70 transition-colors';
  const borderClass = error ? 'border-danger' : 'border-border';

  return (
    <div>
      <label htmlFor={id} className="block text-xs font-medium text-ink mb-1">
        {label}
      </label>

      {as === 'textarea' ? (
        <textarea
          id={id}
          aria-invalid={Boolean(error)}
          className={`${baseClass} resize-none ${borderClass} ${className}`}
          {...props}
        />
      ) : as === 'select' ? (
        <select
          id={id}
          aria-invalid={Boolean(error)}
          className={`${baseClass} ${borderClass} ${className}`}
          {...props}
        >
          {children}
        </select>
      ) : (
        <input
          id={id}
          aria-invalid={Boolean(error)}
          className={`${baseClass} ${borderClass} ${className}`}
          {...props}
        />
      )}

      {hint && !error && (
        <p className="mt-1 text-[11px] text-ink-muted leading-snug">{hint}</p>
      )}
      {error && (
        <p role="alert" className="mt-1 text-xs text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
