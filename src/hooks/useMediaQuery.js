import { useEffect, useState } from 'react';
import { BREAKPOINTS } from '../config';

// Width-only and pointer-capability media query hook (never inspects userAgent or touch).
export function useMediaQuery() {
  const getState = () => {
    if (typeof window === 'undefined') {
      return { isTablet: false, isLandscape: false, isDesktopFrame: false };
    }
    const width = window.innerWidth;
    const isDesktopFrame =
      window.matchMedia(`(min-width: ${BREAKPOINTS.DESKTOP}px) and (hover: hover) and (pointer: fine)`).matches;
    const isTablet = !isDesktopFrame && width >= BREAKPOINTS.TABLET;
    const isLandscape = window.matchMedia('(orientation: landscape)').matches;
    return { isTablet, isLandscape, isDesktopFrame };
  };

  const [state, setState] = useState(getState);

  useEffect(() => {
    const onChange = () => setState(getState());
    window.addEventListener('resize', onChange);
    window.addEventListener('orientationchange', onChange);
    return () => {
      window.removeEventListener('resize', onChange);
      window.removeEventListener('orientationchange', onChange);
    };
  }, []);

  return state;
}
