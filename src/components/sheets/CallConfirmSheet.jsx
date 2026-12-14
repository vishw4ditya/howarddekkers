import { Phone } from 'lucide-react';
import { siteData } from '../../data/siteData';
import { Button } from '../ui/Button';
import { BottomSheet } from './BottomSheet';

// Confirmation bottom sheet before invoking the tel: dialer for Howard Dekkers.
export function CallConfirmSheet({ isOpen, onClose }) {
  return (
    <BottomSheet
      isOpen={isOpen}
      onClose={onClose}
      title={siteData.brand.name}
      footer={
        <div className="flex gap-2.5">
          <Button variant="secondary" fullWidth onClick={onClose}>
            Cancel
          </Button>
          <a
            href={siteData.contact.phoneHref}
            onClick={onClose}
            className="min-h-[44px] w-full rounded-full bg-primary text-on-primary font-semibold text-sm inline-flex items-center justify-center gap-2 hover:bg-primary-dark transition-colors"
          >
            <Phone className="w-4 h-4" aria-hidden="true" />
            <span>{siteData.contact.phone}</span>
          </a>
        </div>
      }
    >
      <div className="flex items-center gap-3.5 py-2">
        <div className="w-12 h-12 rounded-2xl bg-surface-muted text-primary flex items-center justify-center shrink-0">
          <Phone className="w-6 h-6" aria-hidden="true" />
        </div>
        <div>
          <p className="text-sm font-semibold text-ink">{siteData.contact.phone}</p>
          <p className="text-xs text-ink-muted mt-0.5">{siteData.brand.fullTitle}</p>
        </div>
      </div>
    </BottomSheet>
  );
}
