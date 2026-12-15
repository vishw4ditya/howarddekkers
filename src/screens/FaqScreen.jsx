import { siteData } from '../data/siteData';
import { FaqList } from '../components/ui/FaqList';
import { SectionHeader } from '../components/ui/SectionHeader';

// Dedicated FAQs screen accessible from the Menu section.
export function FaqScreen() {
  return (
    <div className="animate-screen-in px-4 pt-4 space-y-3 max-w-3xl mx-auto">
      <SectionHeader title="Common Questions" />
      <FaqList items={siteData.faq} />
    </div>
  );
}
