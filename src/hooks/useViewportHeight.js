import { useEffect } from 'react';
import { DESKTOP_FRAME } from '../config';

// Updates CSS custom properties --app-h and --frame-scale for mobile/desktop shells.
export function useViewportHeight() {
  useEffect(() => {
    const updateMetrics = () => {
      const root = document.documentElement;
      const vpHeight = window.visualViewport?.height || window.innerHeight;
      root.style.setProperty('--app-h', `${Math.round(vpHeight)}px`);

      const totalFrameHeight = DESKTOP_FRAME.HEIGHT + (DESKTOP_FRAME.BEZEL_VERTICAL || 0);
      const scale = Math.min(
        DESKTOP_FRAME.MAX_SCALE,
        Math.max(0.5, (window.innerHeight - DESKTOP_FRAME.VERTICAL_PADDING) / totalFrameHeight)
      );
      root.style.setProperty('--frame-scale', scale.toFixed(4));
    };

    updateMetrics();
    window.addEventListener('resize', updateMetrics);
    window.addEventListener('orientationchange', updateMetrics);
    window.visualViewport?.addEventListener('resize', updateMetrics);

    return () => {
      window.removeEventListener('resize', updateMetrics);
      window.removeEventListener('orientationchange', updateMetrics);
      window.visualViewport?.removeEventListener('resize', updateMetrics);
    };
  }, []);
}
