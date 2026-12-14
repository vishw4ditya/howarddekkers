import { ArrowRight } from 'lucide-react';
import { siteData } from '../data/siteData';
import { LazyImage } from '../components/ui/LazyImage';

// Entry hero screen with Howard Dekkers logo, headline, and CTA to enter the app.
export function SplashScreen({ onEnter }) {
  return (
    <div className="min-h-full bg-primary-deep text-on-primary flex flex-col justify-between relative overflow-hidden">
      <div className="absolute inset-0 opacity-25 pointer-events-none">
        <LazyImage
          src={siteData.splash.heroImage}
          alt=""
          width={800}
          height={600}
          eager
          containerClassName="w-full h-full"
        />
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-primary-deep/90 via-primary-dark/85 to-primary-deep"
      />

      <div className="relative z-10 flex-1 flex flex-col justify-between px-6 pt-12 pb-10 safe-top safe-bottom-pad">
        <div className="flex flex-col items-start">
          <img
            src={siteData.brand.logoWhite}
            alt={siteData.brand.fullTitle}
            width={240}
            height={64}
            loading="eager"
            className="h-12 w-auto object-contain"
          />
          <p className="mt-2 text-xs font-medium tracking-wide uppercase text-on-primary/80">
            {siteData.brand.tagline}
          </p>
        </div>

        <div className="my-auto py-8 space-y-5">
          <h1 className="text-3xl font-bold leading-tight tracking-tight">
            {siteData.splash.headline}
          </h1>
          <p className="text-sm leading-relaxed text-on-primary/85">
            {siteData.home.homeStory}
          </p>
        </div>

        <div className="space-y-3">
          <button
            type="button"
            onClick={onEnter}
            className="w-full min-h-[52px] px-5 py-3.5 rounded-full bg-surface text-primary font-bold text-xs tracking-wide uppercase shadow-nav flex items-center justify-center gap-2 hover:bg-surface-muted active:scale-[0.99] transition-all"
          >
            <span className="text-center leading-snug">{siteData.splash.ctaLabel}</span>
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
