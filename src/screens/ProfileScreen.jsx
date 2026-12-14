import { LogOut, Mail, Phone, User } from 'lucide-react';
import userAvatar from '../assets/user-avatar.jpg';
import { siteData } from '../data/siteData';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { LazyImage } from '../components/ui/LazyImage';

// Dedicated Profile screen showing only the logged-in user's details and logout action.
export function ProfileScreen({ userProfile, onEditDetails, onLogout }) {
  const fields = siteData.contactForm.fields;
  const fullName = `${userProfile.firstName} ${userProfile.lastName}`.trim();

  return (
    <div className="animate-screen-in px-4 pt-4 space-y-4 max-w-3xl mx-auto">
      <Card className="space-y-4">
        <div className="flex items-center gap-3.5 pb-3.5 border-b border-border">
          <LazyImage
            src={userAvatar}
            alt={fullName}
            width={56}
            height={56}
            eager
            containerClassName="w-14 h-14 rounded-full border border-border shrink-0"
            className="object-top"
          />
          <div className="min-w-0">
            <h2 className="text-lg font-bold text-ink truncate">{fullName}</h2>
            <p className="text-xs font-medium text-primary">Signed in</p>
          </div>
        </div>

        <div className="space-y-2.5">
          <div className="rounded-2xl bg-bg px-4 py-3 flex items-center gap-3">
            <span className="w-9 h-9 rounded-xl bg-surface text-primary flex items-center justify-center shadow-sm shrink-0">
              <User className="w-4 h-4" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="text-xs text-ink-muted">{fields.firstName}</p>
              <p className="text-sm font-semibold text-ink truncate">{userProfile.firstName}</p>
            </div>
          </div>

          <div className="rounded-2xl bg-bg px-4 py-3 flex items-center gap-3">
            <span className="w-9 h-9 rounded-xl bg-surface text-primary flex items-center justify-center shadow-sm shrink-0">
              <User className="w-4 h-4" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="text-xs text-ink-muted">{fields.lastName}</p>
              <p className="text-sm font-semibold text-ink truncate">{userProfile.lastName}</p>
            </div>
          </div>

          {userProfile.email && (
            <div className="rounded-2xl bg-bg px-4 py-3 flex items-center gap-3">
              <span className="w-9 h-9 rounded-xl bg-surface text-primary flex items-center justify-center shadow-sm shrink-0">
                <Mail className="w-4 h-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-xs text-ink-muted">{fields.email}</p>
                <p className="text-sm font-semibold text-ink truncate">{userProfile.email}</p>
              </div>
            </div>
          )}

          {userProfile.mobile && (
            <div className="rounded-2xl bg-bg px-4 py-3 flex items-center gap-3">
              <span className="w-9 h-9 rounded-xl bg-surface text-primary flex items-center justify-center shadow-sm shrink-0">
                <Phone className="w-4 h-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-xs text-ink-muted">{fields.mobile}</p>
                <p className="text-sm font-semibold text-ink truncate">{userProfile.mobile}</p>
              </div>
            </div>
          )}
        </div>

        <div className="space-y-2.5 pt-1">
          <Button variant="outline" fullWidth onClick={onEditDetails}>
            {siteData.contactForm.submitLabel}
          </Button>

          <Button variant="danger" fullWidth onClick={onLogout}>
            <LogOut className="w-4 h-4" aria-hidden="true" />
            <span>Log out</span>
          </Button>
        </div>
      </Card>
    </div>
  );
}
