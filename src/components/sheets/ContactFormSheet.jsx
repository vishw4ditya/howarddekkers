import { useEffect, useState } from 'react';
import { CheckCircle2, Mail, Phone } from 'lucide-react';
import { siteData } from '../../data/siteData';
import { Button } from '../ui/Button';
import { ContactForm } from '../ui/ContactForm';
import { BottomSheet } from './BottomSheet';

function buildMailtoUrl(requestData) {
  const subject = encodeURIComponent(
    `${siteData.brand.name} — ${requestData.preferredMethod || 'Inquiry'} Request`
  );
  const body = encodeURIComponent(
    [
      `Name: ${requestData.firstName} ${requestData.lastName}`,
      `Email: ${requestData.email}`,
      `Mobile: ${requestData.mobile}`,
      `Preferred Contact Method: ${requestData.preferredMethod}`,
      `Preferred Time Window: ${requestData.preferredTime}`,
      '',
      `Message:`,
      requestData.message,
    ].join('\n')
  );
  return `mailto:${siteData.contact.email}?subject=${subject}&body=${body}`;
}

// Bottom sheet for Contact / Zoom Call requests with clear post-submit email & phone handoff.
export function ContactFormSheet({ isOpen, onClose, title, initialMessage = '', onSubmit }) {
  const [preparedRequest, setPreparedRequest] = useState(null);

  useEffect(() => {
    if (!isOpen) {
      setPreparedRequest(null);
    }
  }, [isOpen]);

  return (
    <BottomSheet
      isOpen={isOpen}
      onClose={onClose}
      title={title || siteData.contactForm.heading}
      footer={
        preparedRequest ? (
          <Button variant="secondary" fullWidth onClick={onClose}>
            Done
          </Button>
        ) : null
      }
    >
      {preparedRequest ? (
        <div className="space-y-4 py-1">
          <div className="flex items-start gap-3">
            <span className="w-10 h-10 rounded-2xl bg-surface-muted text-success flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
            </span>
            <div>
              <h3 className="text-base font-bold text-ink">Request Summary Ready</h3>
              <p className="text-xs text-ink-muted leading-relaxed mt-0.5">
                This is a local preview—it has not been sent automatically and no Zoom slot is
                reserved yet. Send it now using your email app or call directly.
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-bg border border-border p-3.5 space-y-1.5 text-xs">
            <p className="font-semibold text-ink">
              {`${preparedRequest.firstName} ${preparedRequest.lastName}`}
            </p>
            <p className="text-ink-muted">{`${preparedRequest.email} · ${preparedRequest.mobile}`}</p>
            <p className="text-primary font-medium">
              {`${preparedRequest.preferredMethod} · ${preparedRequest.preferredTime}`}
            </p>
            <p className="text-ink pt-1 leading-relaxed">{preparedRequest.message}</p>
          </div>

          <div className="space-y-2.5">
            <a
              href={buildMailtoUrl(preparedRequest)}
              className="min-h-[44px] w-full rounded-full bg-primary text-on-primary font-semibold text-sm inline-flex items-center justify-center gap-2 hover:bg-primary-dark transition-colors"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              <span>Send via Email App</span>
            </a>

            <a
              href={siteData.contact.phoneHref}
              className="min-h-[44px] w-full rounded-full border border-primary text-primary font-semibold text-sm inline-flex items-center justify-center gap-2 hover:bg-surface-muted/60 transition-colors"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>{`Call ${siteData.contact.phone}`}</span>
            </a>
          </div>
        </div>
      ) : (
        <ContactForm
          key={`${title || 'contact'}-${initialMessage}`}
          idPrefix="sheet-contact"
          submitLabel="Prepare Request"
          initialMessage={initialMessage}
          onSubmit={(data) => {
            onSubmit(data);
            setPreparedRequest(data);
          }}
        />
      )}
    </BottomSheet>
  );
}
