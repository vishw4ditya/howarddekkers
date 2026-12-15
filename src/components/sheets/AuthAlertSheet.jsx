import { AlertCircle, LogIn, UserPlus } from 'lucide-react';
import { Button } from '../ui/Button';
import { BottomSheet } from './BottomSheet';

// Alert bottom sheet shown when an unauthenticated user tries to watch a video or fill a form.
export function AuthAlertSheet({
  isOpen,
  reason = 'watch',
  onClose,
  onLogin,
  onRegister,
}) {
  const detailText =
    reason === 'form'
      ? 'Hi! Please log in or create a local profile before preparing a form request.'
      : 'Hi! Please log in or create a local profile to watch this video.';

  return (
    <BottomSheet
      isOpen={isOpen}
      onClose={onClose}
      title="Login Required"
      footer={
        <div className="grid grid-cols-2 gap-2.5">
          <Button variant="outline" fullWidth onClick={onRegister}>
            <UserPlus className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Register</span>
          </Button>

          <Button fullWidth onClick={onLogin}>
            <LogIn className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Log in</span>
          </Button>
        </div>
      }
    >
      <div role="alert" className="flex items-start gap-3.5 py-2">
        <span className="w-11 h-11 rounded-2xl bg-surface-muted text-primary flex items-center justify-center shrink-0">
          <AlertCircle className="w-6 h-6" aria-hidden="true" />
        </span>
        <div className="space-y-1">
          <p className="text-sm font-bold text-ink">Hi! Please log in</p>
          <p className="text-xs text-ink-muted leading-relaxed">{detailText}</p>
        </div>
      </div>
    </BottomSheet>
  );
}
