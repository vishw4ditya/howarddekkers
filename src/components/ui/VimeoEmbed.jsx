import { useState } from 'react';
import { Play } from 'lucide-react';
import { LazyImage } from './LazyImage';

// Tap-to-load Vimeo player so embedded iframes only load on explicit user interaction (or sheet open).
export function VimeoEmbed({
  vimeoId,
  embedUrl,
  title,
  posterImage,
  autoLoad = false,
  onRequireAuth,
}) {
  const [loaded, setLoaded] = useState(autoLoad);
  const src = embedUrl || `https://player.vimeo.com/video/${vimeoId}?autoplay=1`;

  const handleLoad = () => {
    if (onRequireAuth && !onRequireAuth()) return;
    setLoaded(true);
  };

  if (loaded) {
    return (
      <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-primary-deep">
        <iframe
          src={src}
          title={title}
          className="absolute inset-0 w-full h-full border-0"
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
          loading="lazy"
        />
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={handleLoad}
      aria-label={`Play ${title}`}
      className="group relative w-full aspect-video rounded-2xl overflow-hidden bg-primary-deep text-left block"
    >
      {posterImage ? (
        <LazyImage
          src={posterImage}
          alt={title}
          width={640}
          height={360}
          containerClassName="w-full h-full"
          className="group-hover:scale-[1.02] transition-transform duration-300"
        />
      ) : (
        <div className="w-full h-full bg-gradient-to-br from-primary to-primary-deep" />
      )}

      <div className="absolute inset-0 bg-primary-deep/45 flex flex-col items-center justify-center gap-2 p-4">
        <span className="w-14 h-14 rounded-full bg-surface text-primary shadow-nav flex items-center justify-center group-hover:scale-105 transition-transform">
          <Play className="w-6 h-6 fill-current ml-0.5" aria-hidden="true" />
        </span>
        <span className="text-xs font-medium text-on-primary bg-primary-deep/75 px-3 py-1 rounded-full">
          {title}
        </span>
      </div>
    </button>
  );
}
