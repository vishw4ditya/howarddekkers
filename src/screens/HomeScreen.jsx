import {
  Bookmark,
  Calculator,
  ChevronRight,
  GraduationCap,
  Mail,
  Phone,
  Play,
  PlaySquare,
  Quote,
  Video,
} from 'lucide-react';
import { ROUTES } from '../config';
import { siteData } from '../data/siteData';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Carousel } from '../components/ui/Carousel';
import { Chip } from '../components/ui/Chip';
import { LazyImage } from '../components/ui/LazyImage';
import { SectionHeader } from '../components/ui/SectionHeader';

function getDayWish() {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 12) return 'Good Morning,';
  if (hour >= 12 && hour < 17) return 'Good Afternoon,';
  if (hour >= 17 && hour < 21) return 'Good Evening,';
  return 'Good Night,';
}

// Home screen styled after the reference layout: greeting strip, full-bleed hero banner,
// 3-column Quick Links grid, featured highlight, Information/Course carousels, Interviews, and Schedule card.
export function HomeScreen({
  guestName,
  onNavigate,
  onOpenZoomSheet,
  onOpenCallSheet,
  onOpenVideoSheet,
}) {
  const wish = getDayWish();
  const firstName = String(guestName || '').trim().split(/\s+/)[0] || 'Michael';

  const shortcuts = [
    { id: 'program', label: 'Program', icon: GraduationCap, onClick: () => onNavigate(ROUTES.PROGRAMS) },
    { id: 'webinar', label: 'Free Webinar', icon: PlaySquare, onClick: () => onNavigate(ROUTES.WEBINAR) },
    { id: 'testimonials', label: 'Testimonials', icon: Quote, onClick: () => onNavigate(ROUTES.TESTIMONIALS) },
    { id: 'zoom', label: 'Zoom Call', icon: Video, onClick: onOpenZoomSheet },
    { id: 'call', label: 'Call', icon: Phone, onClick: onOpenCallSheet },
    { id: 'email', label: 'Email', icon: Mail, href: siteData.contact.emailHref },
  ];

  const handleInfoSlideClick = (slideId) => {
    if (slideId === 'info-2') onNavigate(ROUTES.ABOUT);
    else if (slideId === 'info-3') onNavigate(ROUTES.WEBINAR);
    else onNavigate(ROUTES.PROGRAM);
  };

  return (
    <div className="animate-screen-in max-w-5xl mx-auto">
      {/* Top White Surface: Greeting, Rounded Hero Card, Pill Quick Links, Dark Webinar Banner */}
      <div className="bg-surface border-b border-border px-4 pt-3.5 pb-5 space-y-4">
        {/* 1. Greeting */}
        <section aria-label="Greeting" className="min-w-0 px-0.5">
          <p className="text-xs font-medium text-ink-muted leading-snug">{wish}</p>
          <h2 className="text-lg font-bold text-ink truncate leading-tight">
            {firstName}
          </h2>
        </section>

        {/* 2. Rounded Hero Card (keeping Howard's photo) */}
        <section
          aria-label={siteData.brand.fullTitle}
          className="relative h-[168px] rounded-card overflow-hidden bg-primary-deep shadow-card"
        >
          <LazyImage
            src={siteData.home.heroPanelImage}
            alt=""
            width={720}
            height={420}
            eager
            containerClassName="w-full h-full"
            className="object-[50%_20%] scale-[1.08] translate-x-[5%] -translate-y-[4.5%]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-primary-deep/85 via-primary/40 to-transparent"
          />
          <div className="absolute inset-0 px-5 flex flex-col justify-center">
            <p className="max-w-[54%] font-script text-[26px] font-bold text-on-primary leading-snug drop-shadow-sm">
              {siteData.home.heroBannerQuote}
            </p>
          </div>
        </section>

        {/* 3. Quick Links Grid (3 icons per row) */}
        <section aria-labelledby="section-quick-links" className="space-y-4 pt-1">
          <div className="flex items-center gap-2">
            <Bookmark className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
            <h2
              id="section-quick-links"
              className="text-xs font-bold tracking-wider uppercase text-ink"
            >
              Quick Links
            </h2>
          </div>

          <div className="flex flex-wrap gap-y-4">
            {shortcuts.map(({ id, label, icon: Icon, onClick, href }) => {
              const itemClass =
                'group w-1/3 min-w-[44px] min-h-[44px] flex flex-col items-center justify-start px-1';
              const inner = (
                <>
                  <span className="w-12 h-12 rounded-2xl bg-bg border border-border text-primary flex items-center justify-center group-hover:bg-surface-muted transition-colors">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <span className="mt-1.5 text-[11px] leading-tight font-medium text-ink text-center line-clamp-2">
                    {label}
                  </span>
                </>
              );

              if (href) {
                return (
                  <a key={id} href={href} className={itemClass}>
                    {inner}
                  </a>
                );
              }

              return (
                <button key={id} type="button" onClick={onClick} className={itemClass}>
                  {inner}
                </button>
              );
            })}
          </div>
        </section>

        {/* Featured Dark Teal Free Webinar Banner */}
        <button
          type="button"
          onClick={() => onNavigate(ROUTES.WEBINAR)}
          className="w-full rounded-2xl bg-primary text-on-primary px-3.5 py-3 flex items-center gap-3 text-left shadow-card hover:bg-primary-dark transition-colors"
        >
          <span className="w-11 h-11 rounded-xl bg-surface text-primary flex items-center justify-center shrink-0">
            <PlaySquare className="w-5 h-5" aria-hidden="true" />
          </span>
          <div className="flex-1 min-w-0">
            <p className="text-[10px] font-bold uppercase tracking-wider text-on-primary/80">
              1/2 Hour Free Training
            </p>
            <p className="text-sm font-bold text-on-primary truncate">
              Watch our Free Webinar
            </p>
            <p className="text-xs text-on-primary/85 line-clamp-1">
              {siteData.webinar.description}
            </p>
          </div>
          <ChevronRight className="w-4 h-4 text-on-primary shrink-0" aria-hidden="true" />
        </button>
      </div>

      <div className="px-4 pt-5 space-y-5">
        {/* 4. Information Banner Carousel */}
        <section aria-labelledby="section-info">
          <h2 id="section-info" className="text-base font-bold text-ink mb-2.5 px-0.5">
            Information
          </h2>
          <Carousel
            ariaLabel="Information highlights"
            items={siteData.home.informationSlides}
            itemClassName="w-full tablet:w-[49%] shrink-0 snap-start"
            showDots={false}
            renderItem={(slide, idx) => (
              <button
                type="button"
                onClick={() => handleInfoSlideClick(slide.id)}
                className="relative w-full h-[174px] rounded-card overflow-hidden bg-primary-deep text-left block shadow-card group"
              >
                <LazyImage
                  src={slide.image}
                  alt={slide.imageAlt}
                  width={720}
                  height={360}
                  eager={idx === 0}
                  containerClassName="w-full h-full"
                  className="group-hover:scale-[1.02] transition-transform duration-300"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-primary-deep/95 via-primary-deep/75 to-primary-deep/35"
                />
                <div className="absolute inset-x-0 bottom-0 p-4 flex flex-col justify-end">
                  <p className="text-base font-bold text-on-primary leading-snug">
                    {slide.headline}
                  </p>
                </div>
              </button>
            )}
          />
        </section>

        {/* 5. Course 2-Card Carousel */}
        <section aria-labelledby="section-course" className="space-y-2.5">
          <SectionHeader
            id="section-course"
            title="Course"
            actionLabel="Programs"
            onAction={() => onNavigate(ROUTES.PROGRAMS)}
          />
          <Carousel
            ariaLabel="Courses"
            items={siteData.home.courses}
            itemClassName="w-[48%] tablet:w-[32%] shrink-0 snap-start"
            showDots={false}
            renderItem={(course) => (
              <button
                type="button"
                onClick={() =>
                  onNavigate(course.route === 'webinar' ? ROUTES.WEBINAR : ROUTES.PROGRAM)
                }
                className="relative w-full h-[176px] rounded-card overflow-hidden bg-ink text-left block shadow-card group"
              >
                <LazyImage
                  src={course.image}
                  alt={course.imageAlt}
                  width={320}
                  height={200}
                  containerClassName="w-full h-full"
                  className="group-hover:scale-[1.03] transition-transform duration-300"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-ink/95 via-ink/45 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-3">
                  <span className="text-xs font-semibold text-on-primary leading-snug line-clamp-3 drop-shadow-sm">
                    {course.title}
                  </span>
                </div>
              </button>
            )}
          />
        </section>

        {/* 6. Interviews (2 cards in a row + View all) */}
        <section aria-labelledby="section-interviews">
          <div className="flex items-center justify-between gap-2 mb-2.5 px-0.5">
            <h2 id="section-interviews" className="text-base font-bold text-ink">
              Interviews
            </h2>
            <button
              type="button"
              onClick={() => onNavigate(ROUTES.PODCASTS)}
              className="min-h-[40px] px-2 -mr-1 text-xs font-semibold text-primary hover:underline inline-flex items-center gap-0.5"
            >
              <span>View all</span>
              <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {siteData.podcasts.slice(0, 2).map((podcast) => (
              <Card
                key={podcast.id}
                padding="p-3.5"
                className="flex flex-col justify-between gap-3 min-w-0"
              >
                <div className="space-y-1.5 min-w-0">
                  <Chip className="max-w-full truncate text-[10px] px-2 py-0.5">
                    {podcast.show}
                  </Chip>
                  <h3 className="text-xs font-bold text-ink leading-snug line-clamp-3">
                    {podcast.title}
                  </h3>
                  <p className="text-[11px] font-medium text-ink-muted truncate">
                    {podcast.host}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenVideoSheet(podcast)}
                  className="min-h-[40px] w-full rounded-full bg-primary text-on-primary text-[11px] font-semibold inline-flex items-center justify-center gap-1.5 hover:bg-primary-dark active:scale-[0.99] transition-all"
                >
                  <Play className="w-3.5 h-3.5 fill-current shrink-0" aria-hidden="true" />
                  <span>WATCH IT HERE</span>
                </button>
              </Card>
            ))}
          </div>
        </section>

        {/* 7. Financial Freedom Planner Card */}
        <section aria-labelledby="section-planner">
          <h2 id="section-planner" className="text-base font-bold text-ink mb-2.5 px-0.5">
            Planner
          </h2>
          <Card className="flex items-center justify-between gap-3">
            <div className="flex items-start gap-3 min-w-0">
              <span className="w-10 h-10 rounded-xl bg-bg border border-border text-primary flex items-center justify-center shrink-0">
                <Calculator className="w-5 h-5" aria-hidden="true" />
              </span>
              <div className="min-w-0 space-y-0.5">
                <h3 className="text-sm font-bold text-ink">Financial Freedom Planner</h3>
                <p className="text-xs text-ink-muted leading-relaxed">
                  Educational target estimator based on your expenses and timeline.
                </p>
              </div>
            </div>
            <Button
              variant="outline"
              className="!px-3.5 !text-xs shrink-0"
              onClick={() => onNavigate(ROUTES.PLANNER)}
            >
              Open
            </Button>
          </Card>
        </section>

        {/* 8. Schedule Zoom Call Card */}
        <section aria-labelledby="section-schedule">
          <h2 id="section-schedule" className="text-base font-bold text-ink mb-2.5 px-0.5">
            Schedule
          </h2>
          <Card className="space-y-3">
            <div className="space-y-1.5">
              <h3 className="text-base font-bold text-ink">
                {siteData.contact.zoomCard.title}
              </h3>
              <p className="text-xs text-ink-muted leading-relaxed">
                {siteData.contact.zoomCard.description}
              </p>
            </div>
            <Button fullWidth onClick={onOpenZoomSheet}>
              Request a Zoom Call
            </Button>
          </Card>
        </section>
      </div>
    </div>
  );
}
