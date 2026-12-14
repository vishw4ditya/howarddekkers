import { useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';

// Image with explicit dimensions, lazy/eager loading, object-cover, and muted placeholder fallback.
export function LazyImage({
  src,
  alt,
  width,
  height,
  eager = false,
  className = '',
  containerClassName = '',
}) {
  const [failed, setFailed] = useState(!src);

  return (
    <div className={`relative overflow-hidden bg-surface-muted ${containerClassName}`}>
      {!failed ? (
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading={eager ? 'eager' : 'lazy'}
          decoding={eager ? 'sync' : 'async'}
          onError={() => setFailed(true)}
          className={`w-full h-full object-cover ${className}`}
        />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className="w-full h-full flex items-center justify-center text-ink-muted/60"
        >
          <ImageIcon className="w-7 h-7" aria-hidden="true" />
        </div>
      )}
    </div>
  );
}
