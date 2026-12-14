import { useEffect, useState } from 'react';
import ReactDOM from 'react-dom';
import { AlertCircle, CheckCircle2, X } from 'lucide-react';

// Renders transient status toasts inside #app-shell at z-toast (z-80).
export function ToastContainer({ toasts, onDismiss }) {
  const [portalTarget, setPortalTarget] = useState(null);

  useEffect(() => {
    setPortalTarget(document.getElementById('app-shell'));
  }, []);

  if (!portalTarget || toasts.length === 0) return null;

  return ReactDOM.createPortal(
    <div
      aria-live="polite"
      aria-atomic="true"
      className="pointer-events-none absolute top-14 left-3 right-3 z-toast flex flex-col gap-2"
    >
      {toasts.map((toast) => {
        const isError = toast.variant === 'error';
        const Icon = isError ? AlertCircle : CheckCircle2;
        return (
          <div
            key={toast.id}
            role="status"
            className={`pointer-events-auto flex items-center gap-2.5 rounded-2xl px-4 py-3 text-sm font-medium shadow-nav border ${
              isError
                ? 'bg-danger text-on-primary border-danger'
                : 'bg-primary-deep text-on-primary border-primary/40'
            }`}
          >
            <Icon className="w-5 h-5 shrink-0" aria-hidden="true" />
            <span className="flex-1 leading-snug">{toast.message}</span>
            <button
              type="button"
              onClick={() => onDismiss(toast.id)}
              aria-label="Dismiss notification"
              className="min-w-[32px] min-h-[32px] rounded-full flex items-center justify-center hover:bg-surface/15"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        );
      })}
    </div>,
    portalTarget
  );
}
