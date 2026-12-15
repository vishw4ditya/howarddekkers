import {
  CalendarCheck,
  ChevronRight,
  Moon,
  Play,
  Sun,
  Sunrise,
  Zap,
} from 'lucide-react';
import iconCall from '../assets/icons/icon-call.jpg';
import iconEmail from '../assets/icons/icon-email.jpg';
import iconProgram from '../assets/icons/icon-program.svg';
import iconTestimonials from '../assets/icons/icon-testimonials.jpg';
import iconWebinar from '../assets/icons/icon-webinar.jpg';
import iconZoom from '../assets/icons/icon-zoom.jpg';
import { ROUTES } from '../config';
import { siteData } from '../data/siteData';
import { Card } from '../components/ui/Card';
import { Chip } from '../components/ui/Chip';
import { LazyImage } from '../components/ui/LazyImage';
import { SectionHeader } from '../components/ui/SectionHeader';

function getDayGreetingMeta() {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 12) return { wish: 'Good Morning,', Icon: Sunrise };
  if (hour >= 12 && hour < 17) return { wish: 'Good Afternoon,', Icon: Sun };
  if (hour >= 17 && hour < 21) return { wish: 'Good Evening,', Icon: Sunrise };
  return { wish: 'Good Night,', Icon: Moon };
}

// Home screen layout structured after the reference design using strictly verbatim siteData.
export function HomeScreen({
  guestName,
  onNavigate,
  onOpenZoomSheet,
  onOpenCallSheet,
  onOpenVideoSheet,
}) {
  const { wish, Icon: GreetingIcon } = getDayGreetingMeta();
  const firstName = String(guestName || '').trim().split(/\s+/)[0] || 'Michael';

  const quoteWords = siteData.home.heroBannerQuote.split(' ');
  const heroFirstWord = quoteWords[0] || 'Achieve';
  const heroSecondWord = quoteWords[1] || 'financial';
  const heroRestWords = quoteWords.slice(2).join(' ') || 'freedom';

  const shortcuts = [
    { id: 'program', label: 'Program', iconSrc: iconProgram, onClick: () => onNavigate(ROUTES.PROGRAMS) },
    { id: 'webinar', label: 'Free Webinar', iconSrc: iconWebinar, onClick: () => onNavigate(ROUTES.WEBINAR) },
    { id: 'testimonials', label: 'Testimonials', iconSrc: iconTestimonials, onClick: () => onNavigate(ROUTES.TESTIMONIALS) },
    { id: 'zoom', label: 'Zoom Call', iconSrc: iconZoom, onClick: onOpenZoomSheet },
    { id: 'call', label: 'Call', iconSrc: iconCall, onClick: onOpenCallSheet },
    { id: 'email', label: 'Email', iconSrc: iconEmail, href: siteData.contact.emailHref },
  ];

  const handleInfoSlideClick = (slideId) => {
    if (slideId === 'info-2') onNavigate(ROUTES.ABOUT);
    else if (slideId === 'info-3') onNavigate(ROUTES.WEBINAR);
    else onNavigate(ROUTES.PROGRAM);
  };

  return (
    <div className="animate-screen-in px-3 pt-3 space-y-3.5 max-w-5xl mx-auto">
      {/* 1. Inline Time-of-Day Greeting */}
      <section aria-label="Greeting" className="flex items-center gap-2 px-0.5">
        <span className="w-7 h-7 rounded-xl bg-surface border border-border/60 shadow-card text-primary-dark flex items-center justify-center shrink-0">
          <GreetingIcon className="w-4 h-4" aria-hidden="true" />
        </span>
        <h2 className="text-[15px] font-bold leading-tight truncate">
          <span className="text-ink">{`${wish} `}</span>
          <span className="text-primary-dark">{firstName}</span>
        </h2>
      </section>

      {/* 2. Hero Banner Card */}
      <section
        aria-label={siteData.brand.fullTitle}
        className="relative h-[154px] rounded-card overflow-hidden bg-primary-deep shadow-card"
      >
        <LazyImage
          src={siteData.home.heroPanelImage}
          alt=""
          width={720}
          height={420}
          eager
          containerClassName="w-full h-full"
          className="object-[50%_20%] scale-[1.08] translate-x-[2.5%] -translate-y-[3%]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-primary-deep via-primary-deep/80 via-[36%] to-transparent to-[60%]"
        />
        <div
          aria-hidden="true"
          className="absolute -left-6 bottom-0 w-32 h-24 rounded-full bg-accent-glow/15 blur-2xl pointer-events-none"
        />
        <div className="absolute inset-0 px-4 flex items-center">
          <p className="w-[48%] text-center font-script text-[24px] font-bold leading-[1.12] drop-shadow-sm">
            <span className="block text-on-primary">{`“${heroFirstWord}`}</span>
            <span className="block text-accent-glow">{heroSecondWord}</span>
            <span className="block text-on-primary">{`${heroRestWords}”`}</span>
          </p>
        </div>
      </section>

      {/* 3. Quick Links Grid (2 rows x 3 square cards with large 3D icons) */}
      <section aria-label="Quick links" className="grid grid-cols-3 gap-2">
        {shortcuts.map(({ id, label, iconSrc, onClick, href }) => {
          const itemClass =
            'group h-[106px] rounded-2xl bg-surface border border-border/70 shadow-card px-2 py-2.5 flex flex-col items-center justify-center gap-1.5 hover:bg-surface-muted/40 active:scale-[0.98] transition-all';
          const inner = (
            <>
              <img
                src={iconSrc}
                alt=""
                width={56}
                height={56}
                loading="eager"
                className="w-14 h-14 object-contain mix-blend-multiply shrink-0 pointer-events-none"
              />
              <span className="text-[11px] leading-tight font-bold text-ink text-center line-clamp-1">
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
      </section>

      {/* 4. Featured Dark Teal Free Webinar Banner */}
      <button
        type="button"
        onClick={() => onNavigate(ROUTES.WEBINAR)}
        className="w-full relative overflow-hidden rounded-card bg-primary-deep text-on-primary p-3 flex items-center gap-2.5 text-left shadow-card hover:bg-primary transition-colors"
      >
        <span
          aria-hidden="true"
          className="absolute -left-6 -bottom-6 w-32 h-32 rounded-full bg-accent-glow/15 blur-2xl pointer-events-none"
        />
        <span className="w-14 h-11 rounded-xl bg-surface p-1 flex items-center justify-center shrink-0 shadow-sm relative z-10">
          <img
            src={iconWebinar}
            alt=""
            width={48}
            height={40}
            loading="eager"
            className="w-full h-full object-contain mix-blend-multiply pointer-events-none"
          />
        </span>
        <div className="flex-1 min-w-0 relative z-10">
          <span className="inline-flex items-center gap-1 rounded-full bg-primary-dark/60 border border-accent-glow/30 px-2 py-0.5 text-[9.5px] font-semibold text-on-primary mb-0.5">
            <Zap className="w-2.5 h-2.5 text-accent-glow shrink-0" aria-hidden="true" />
            <span>1/2 Hour Free Training</span>
          </span>
          <p className="text-[13px] font-bold text-on-primary leading-tight truncate">
            Watch our Free Webinar
          </p>
          <p className="text-[10px] text-on-primary/80 leading-snug mt-0.5 line-clamp-3">
            {siteData.webinar.description}
          </p>
        </div>
        <span className="shrink-0 relative z-10 rounded-full bg-surface text-primary px-2.5 py-1.5 text-[10.5px] font-bold inline-flex items-center gap-1 shadow-sm">
          <Play className="w-2.5 h-2.5 fill-current shrink-0" aria-hidden="true" />
          <span>Watch</span>
        </span>
      </button>

      {/* 5. Information 3-Card Row */}
      <section aria-labelledby="section-info" className="space-y-2">
        <SectionHeader id="section-info" title="Information" accentBar />

        <div className="grid grid-cols-3 gap-2">
          {siteData.home.informationSlides.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => handleInfoSlideClick(slide.id)}
              className="relative w-full h-[142px] rounded-2xl overflow-hidden bg-ink border border-primary-dark/25 text-left block shadow-card group"
            >
              <LazyImage
                src={slide.image}
                alt={slide.imageAlt}
                width={320}
                height={400}
                eager={idx === 0}
                containerClassName="w-full h-full"
                className={`${
                  slide.id === 'info-2' ? 'object-[50%_12%]' : 'object-[50%_20%]'
                } group-hover:scale-[1.03] transition-transform duration-300`}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-ink/95 via-ink/55 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-2 flex items-end justify-between gap-1">
                <p className="text-[9.5px] font-bold text-on-primary leading-tight line-clamp-4 drop-shadow-sm">
                  {slide.headline}
                </p>
                <span className="w-4 h-4 rounded-full border border-on-primary/70 bg-ink/45 text-on-primary flex items-center justify-center shrink-0">
                  <ChevronRight className="w-2.5 h-2.5" aria-hidden="true" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 6. Course 2-Card Row */}
      <section aria-labelledby="section-course" className="space-y-2">
        <SectionHeader
          id="section-course"
          title="Course"
          actionLabel="Programs"
          onAction={() => onNavigate(ROUTES.PROGRAMS)}
          accentBar
        />

        <div className="grid grid-cols-2 gap-2.5">
          {siteData.home.courses.map((course) => (
            <button
              key={course.id}
              type="button"
              onClick={() =>
                onNavigate(course.route === 'webinar' ? ROUTES.WEBINAR : ROUTES.PROGRAM)
              }
              className="relative w-full h-[94px] rounded-2xl overflow-hidden bg-ink text-left block shadow-card group"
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
                className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/60 to-ink/25"
              />
              <div className="absolute inset-0 p-2.5 flex items-end justify-between gap-1.5">
                <span className="text-[11px] font-bold text-on-primary leading-snug line-clamp-3 drop-shadow-sm">
                  {course.title}
                </span>
                <span className="w-6 h-6 rounded-full border border-on-primary/75 bg-ink/45 text-on-primary flex items-center justify-center shrink-0">
                  <Play className="w-2.5 h-2.5 fill-current ml-0.5" aria-hidden="true" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 7. Interviews (2 cards in a row + View all) */}
      <section aria-labelledby="section-interviews" className="space-y-2">
        <SectionHeader
          id="section-interviews"
          title="Interviews"
          actionLabel="View all"
          onAction={() => onNavigate(ROUTES.PODCASTS)}
          accentBar
        />

        <div className="grid grid-cols-2 gap-2.5">
          {siteData.podcasts.slice(0, 2).map((podcast) => (
            <Card
              key={podcast.id}
              padding="p-2.5"
              className="flex flex-col justify-between gap-2 min-w-0"
            >
              <div className="space-y-1 min-w-0">
                <Chip className="max-w-full truncate text-[9px] font-semibold px-2 py-0.5">
                  {podcast.show}
                </Chip>
                <h3 className="text-[11px] font-bold text-ink leading-snug line-clamp-2">
                  {podcast.title}
                </h3>
                <p className="text-[10px] text-ink-muted truncate">{podcast.host}</p>
              </div>

              <button
                type="button"
                onClick={() => onOpenVideoSheet(podcast)}
                className="min-h-[30px] w-full rounded-full bg-primary text-on-primary text-[9.5px] font-bold inline-flex items-center justify-center gap-1 hover:bg-primary-dark active:scale-[0.98] transition-all"
              >
                <Play className="w-2.5 h-2.5 fill-current shrink-0" aria-hidden="true" />
                <span>WATCH IT HERE</span>
              </button>
            </Card>
          ))}
        </div>
      </section>

      {/* 8. Financial Freedom Planner Card */}
      <section aria-labelledby="section-planner" className="space-y-2">
        <SectionHeader id="section-planner" title="Planner" accentBar />

        <Card padding="p-2.5" className="flex items-center gap-2.5">
          <span className="w-10 h-10 rounded-2xl bg-surface-muted border border-primary/15 text-primary flex items-center justify-center shrink-0">
            <CalendarCheck className="w-5 h-5" aria-hidden="true" />
          </span>
          <div className="flex-1 min-w-0">
            <h3 className="text-xs font-bold text-ink leading-tight truncate">
              Financial Freedom Planner
            </h3>
            <p className="text-[10.5px] text-ink-muted leading-snug mt-0.5 line-clamp-2">
              Educational target estimator based on your expenses and timeline.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate(ROUTES.PLANNER)}
            className="shrink-0 min-h-[34px] px-3.5 rounded-full bg-primary text-on-primary text-[11px] font-bold inline-flex items-center gap-0.5 hover:bg-primary-dark active:scale-[0.98] transition-all"
          >
            <span>Open</span>
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </Card>
      </section>

      {/* 9. Schedule Zoom Call Card */}
      <section aria-labelledby="section-schedule" className="space-y-2">
        <SectionHeader id="section-schedule" title="Schedule" accentBar />

        <Card padding="p-2.5" className="flex items-center gap-2.5">
          <span className="w-10 h-10 rounded-2xl flex items-center justify-center shrink-0">
            <img
              src={iconZoom}
              alt=""
              width={36}
              height={36}
              loading="eager"
              className="w-9 h-9 object-contain mix-blend-multiply pointer-events-none"
            />
          </span>
          <div className="flex-1 min-w-0">
            <h3 className="text-xs font-bold text-ink leading-tight truncate">
              {siteData.contact.zoomCard.title}
            </h3>
            <p className="text-[10.5px] text-ink-muted leading-snug mt-0.5 line-clamp-2">
              {siteData.contact.zoomCard.description}
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenZoomSheet}
            className="shrink-0 min-h-[34px] px-2.5 rounded-full bg-primary text-on-primary text-[10px] font-bold inline-flex items-center gap-0.5 whitespace-nowrap hover:bg-primary-dark active:scale-[0.98] transition-all"
          >
            <span>Request a Zoom Call</span>
            <ChevronRight className="w-3 h-3" aria-hidden="true" />
          </button>
        </Card>
      </section>
    </div>
  );
}
