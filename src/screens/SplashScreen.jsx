import { ArrowRight } from 'lucide-react';
import { siteData } from '../data/siteData';

// Minimalist light splash screen matching the reference design with the website logo.
export function SplashScreen({ onEnter }) {
  return (
    <div className="min-h-full bg-surface text-ink flex flex-col justify-between px-6 pt-12 pb-10 safe-top safe-bottom-pad">
      <div className="flex-1 flex flex-col items-center justify-center text-center">
        <img
          src={siteData.brand.logoWhite}
          alt={siteData.brand.fullTitle}
          width={240}
          height={64}
          loading="eager"
          className="h-14 w-auto object-contain logo-primary"
        />

        <span
          aria-hidden="true"
          className="mt-5 mb-4 w-10 h-[3px] rounded-full bg-primary"
        />

        <p className="max-w-[260px] text-sm text-ink-muted leading-relaxed">
          {siteData.splash.headline}
        </p>
      </div>

      <div className="pt-4">
        <button
          type="button"
          onClick={onEnter}
          className="w-full min-h-[54px] px-6 py-3.5 rounded-full bg-primary text-on-primary font-semibold text-sm shadow-card flex items-center justify-center gap-2 hover:bg-primary-dark active:scale-[0.99] transition-all"
        >
          <span>Get Started</span>
          <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
