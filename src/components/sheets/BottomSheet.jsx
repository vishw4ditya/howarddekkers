import { useEffect, useId, useRef, useState } from 'react';
import ReactDOM from 'react-dom';
import { X } from 'lucide-react';

// Reusable modal bottom sheet portaled into #app-shell with backdrop, Escape, and swipe-down close.
export function BottomSheet({
  isOpen,
  onClose,
  title,
  footer,
  children,
}) {
  const [portalTarget, setPortalTarget] = useState(null);
  const [dragY, setDragY] = useState(0);
  const startYRef = useRef(null);
  const titleId = useId();

  useEffect(() => {
    setPortalTarget(document.getElementById('app-shell'));
  }, []);

  useEffect(() => {
    if (!isOpen) return undefined;
    setDragY(0);
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || !portalTarget) return null;

  const handlePointerDown = (e) => {
    startYRef.current = e.clientY;
  };

  const handlePointerMove = (e) => {
    if (startYRef.current === null) return;
    const delta = e.clientY - startYRef.current;
    if (delta > 0) {
      setDragY(delta);
    }
  };

  const handlePointerUp = () => {
    if (startYRef.current === null) return;
    if (dragY > 80) {
      onClose();
    }
    startYRef.current = null;
    setDragY(0);
  };

  return ReactDOM.createPortal(
    <div className="absolute inset-0 z-backdrop flex flex-col justify-end">
      {/* Backdrop */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className="absolute inset-0 bg-primary-deep/50 backdrop-blur-[2px]"
      />

      {/* Sheet dialog */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        style={dragY > 0 ? { transform: `translateY(${dragY}px)` } : undefined}
        className="relative z-sheet w-full max-h-[92%] bg-surface rounded-t-[28px] shadow-nav flex flex-col overflow-hidden animate-sheet-up"
      >
        {/* Fixed top handle & header */}
        <div
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="shrink-0 touch-none pt-2.5 pb-3 px-5 border-b border-border flex flex-col gap-2 select-none cursor-grab active:cursor-grabbing"
        >
          <div className="mx-auto w-10 h-1 rounded-full bg-dot-inactive" aria-hidden="true" />
          <div className="flex items-center justify-between gap-3">
            <h2 id={titleId} className="text-base font-semibold text-ink truncate">
              {title}
            </h2>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="min-w-[40px] min-h-[40px] -mr-2 rounded-full flex items-center justify-center text-ink-muted hover:text-ink hover:bg-surface-muted transition-colors"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Scrollable middle */}
        <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain no-scrollbar px-5 py-4">
          {children}
        </div>

        {/* Fixed footer with safe-area bottom padding */}
        {footer && (
          <div className="shrink-0 border-t border-border px-5 pt-3 safe-bottom-pad bg-surface">
            {footer}
          </div>
        )}
      </div>
    </div>,
    portalTarget
  );
}
