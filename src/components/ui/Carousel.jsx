import { useCallback, useEffect, useRef, useState } from 'react';

// Swipeable horizontal scroll-snap carousel with optional header-aligned or bottom pagination dots.
export function Carousel({
  items,
  renderItem,
  itemClassName = 'w-full shrink-0 snap-start',
  trackClassName = 'gap-3',
  ariaLabel = 'Carousel',
  showDots = true,
  headerTitle,
  headerId,
  dotsInHeader = false,
}) {
  const trackRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const handleScroll = useCallback(() => {
    const el = trackRef.current;
    if (!el || !el.children.length) return;
    const scrollLeft = el.scrollLeft;
    let closest = 0;
    let minDist = Infinity;

    for (let i = 0; i < el.children.length; i += 1) {
      const child = el.children[i];
      const dist = Math.abs(child.offsetLeft - el.offsetLeft - scrollLeft);
      if (dist < minDist) {
        minDist = dist;
        closest = i;
      }
    }
    setActiveIndex(closest);
  }, []);

  useEffect(() => {
    setActiveIndex(0);
  }, [items.length]);

  const scrollToSlide = (index) => {
    const el = trackRef.current;
    const child = el?.children?.[index];
    if (!el || !child) return;
    el.scrollTo({
      left: child.offsetLeft - el.offsetLeft,
      behavior: 'smooth',
    });
    setActiveIndex(index);
  };

  const dotsNode = items.length > 1 && (
    <div
      className={`flex items-center justify-center gap-1.5 ${dotsInHeader ? '' : 'mt-2.5'}`}
      role="tablist"
      aria-label="Slide pagination"
    >
      {items.map((item, idx) => {
        const active = idx === activeIndex;
        return (
          <button
            key={item.id ?? idx}
            type="button"
            role="tab"
            aria-selected={active}
            aria-label={`Slide ${idx + 1} of ${items.length}`}
            onClick={() => scrollToSlide(idx)}
            className="p-1 -m-0.5 flex items-center justify-center"
          >
            <span
              className={`block h-1.5 rounded-full transition-all duration-200 ${
                dotsInHeader
                  ? active
                    ? 'w-2 bg-primary'
                    : 'w-1.5 bg-dot-inactive'
                  : active
                  ? 'w-4 bg-primary'
                  : 'w-1.5 bg-dot-inactive'
              }`}
            />
          </button>
        );
      })}
    </div>
  );

  return (
    <div role="region" aria-roledescription="carousel" aria-label={ariaLabel}>
      {headerTitle && (
        <div className="flex items-center justify-between gap-2 mb-2 px-0.5">
          <h2 id={headerId} className="text-base font-bold text-ink">
            {headerTitle}
          </h2>
          {showDots && dotsInHeader && dotsNode}
        </div>
      )}

      <div
        ref={trackRef}
        onScroll={handleScroll}
        className={`flex overflow-x-auto snap-x snap-mandatory no-scrollbar scroll-smooth ${trackClassName}`}
      >
        {items.map((item, idx) => (
          <div key={item.id ?? idx} className={itemClassName}>
            {renderItem(item, idx)}
          </div>
        ))}
      </div>

      {showDots && !dotsInHeader && dotsNode}
    </div>
  );
}
