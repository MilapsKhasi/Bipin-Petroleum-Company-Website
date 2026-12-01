import { useEffect, useRef, useState } from 'react';

interface SafeImageProps {
  src: string;
  webpSrc?: string;
  webpSrcSet?: string;
  sizes?: string;
  width?: number;
  height?: number;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  loading?: 'eager' | 'lazy';
  decoding?: 'sync' | 'async' | 'auto';
  fetchPriority?: 'high' | 'low' | 'auto';
  /** Distance ahead of viewport (px) to trigger early loading for lazy images */
  prefetchMarginPx?: number;
}

export function SafeImage({
  src,
  webpSrc,
  webpSrcSet,
  sizes,
  width,
  height,
  alt,
  className = '',
  fallbackLabel = 'Industrial Brass Finishing Visual',
  loading = 'lazy',
  decoding,
  fetchPriority = 'auto',
  prefetchMarginPx = 700,
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);
  const [shouldLoadEagerly, setShouldLoadEagerly] = useState(loading === 'eager');
  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    if (loading === 'eager' || shouldLoadEagerly) {
      return;
    }

    const node = imgRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setShouldLoadEagerly(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoadEagerly(true);
          observer.disconnect();
        }
      },
      {
        rootMargin: `${prefetchMarginPx}px 0px`,
      },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [loading, prefetchMarginPx, shouldLoadEagerly]);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#F4F0E8] border border-[#E5DED3] text-center p-6 ${className}`}
      >
        <svg
          width="36"
          height="36"
          viewBox="0 0 36 36"
          fill="none"
          aria-hidden="true"
          className="mb-2 text-[#845F2B]"
        >
          <circle cx="18" cy="18" r="14" stroke="currentColor" strokeWidth="1.25" />
          <circle cx="18" cy="18" r="8" stroke="currentColor" strokeWidth="1.25" strokeOpacity="0.6" />
          <circle cx="18" cy="18" r="2.5" fill="currentColor" />
        </svg>
        <span className="text-xs font-medium text-[#6E685F]">{fallbackLabel}</span>
      </div>
    );
  }

  const effectiveLoading: 'eager' | 'lazy' = shouldLoadEagerly ? 'eager' : loading;
  const effectiveDecoding = decoding ?? (loading === 'eager' ? 'sync' : 'async');

  return (
    <picture className="contents">
      {(webpSrcSet || webpSrc) && (
        <source
          type="image/webp"
          srcSet={webpSrcSet ?? webpSrc}
          sizes={sizes}
        />
      )}
      <img
        ref={imgRef}
        src={src}
        width={width}
        height={height}
        alt={alt}
        loading={effectiveLoading}
        decoding={effectiveDecoding}
        fetchPriority={fetchPriority}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={className}
      />
    </picture>
  );
}
