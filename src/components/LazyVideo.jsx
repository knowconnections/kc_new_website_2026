import { useEffect, useRef, useState } from 'react';

/**
 * Lazy-loads a video only when it enters the viewport.
 * - preload="none" until near-viewport
 * - Intersection Observer triggers src assignment + play
 * - Shows poster/dark bg while loading
 */
export default function LazyVideo({ src, className, poster, rootMargin = '200px', ...props }) {
  const videoRef = useRef(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          obs.disconnect();
        }
      },
      { rootMargin }
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, [rootMargin]);

  useEffect(() => {
    const el = videoRef.current;
    if (!shouldLoad || !el) return;
    if (el.src) return; // already loaded
    el.src = src;
    el.load();
    el.play().catch(() => {}); // autoplay may be blocked silently
  }, [shouldLoad, src]);

  return (
    <video
      ref={videoRef}
      className={className}
      poster={poster}
      preload="none"
      muted
      loop
      playsInline
      {...props}
    />
  );
}
