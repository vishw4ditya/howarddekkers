import { siteData } from '../../data/siteData';
import { ContactForm } from '../ui/ContactForm';
import { BottomSheet } from './BottomSheet';

// Bottom sheet wrapper for the website Contact Form ("Schedule a Zoom Call" / "Find out more!").
export function ContactFormSheet({ isOpen, onClose, title, onSubmit }) {
  return (
    <BottomSheet
      isOpen={isOpen}
      onClose={onClose}
      title={title || siteData.contactForm.heading}
    >
      <ContactForm
        idPrefix="sheet-contact"
        onSubmit={(data) => {
          onSubmit(data);
          onClose();
        }}
      />
    </BottomSheet>
  );
}
