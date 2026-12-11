import { useEffect, useRef, useState } from 'react';
import styles from './Download.module.css';
import RevealHeading from './RevealHeading';

const stats = [
  { end: 7, suffix: 'K+', label: 'Active users', decimals: 0 },
  { end: 2.4, suffix: 'M', label: 'Connections made', decimals: 1 },
  { end: 94, suffix: '%', label: 'Match accuracy', decimals: 0 },
  { end: 48, suffix: 'h', label: 'Avg. first connect', decimals: 0 },
];

function useCountUp(end, decimals, duration, started) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!started) return;
    let startTime = null;
    const step = (ts) => {
      if (!startTime) startTime = ts;
      const progress = Math.min((ts - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(parseFloat((eased * end).toFixed(decimals)));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [started, end, decimals, duration]);
  return value;
}

function StatCard({ stat, started }) {
  const val = useCountUp(stat.end, stat.decimals, 1200, started);
  return (
    <div className={styles.statCard}>
      <span className={styles.statNum}>{val.toFixed(stat.decimals)}{stat.suffix}</span>
      <span className={styles.statLabel}>{stat.label}</span>
    </div>
  );
}

export default function Download() {
  const ref = useRef(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setStarted(true); observer.unobserve(el); } },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="download" className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.content}>
          <p className={styles.eyebrow}>Get the app</p>
          <RevealHeading className={styles.title}>Your next great connection is one tap away</RevealHeading>
          <p className={styles.sub}>Free forever. No spam. No cold messages. Real relationships.</p>
          <div className={styles.stores}>
            <a href="https://apps.apple.com/in/app/know-connections/id6741457754" target="_blank" rel="noopener noreferrer" className={styles.storeBtn} aria-label="Download on App Store">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/></svg>
              <div>
                <span className={styles.storeSmall}>Download on the</span>
                <span className={styles.storeName}>App Store</span>
              </div>
            </a>
            <a href="https://play.google.com/store/apps/details?id=apps.knowconnections.com&hl=en&pli=1" target="_blank" rel="noopener noreferrer" className={styles.storeBtn} aria-label="Get it on Google Play">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M3.18 23.76c.36.2.78.22 1.16.06l11.62-6.54-2.5-2.49-10.28 8.97zm-1.07-20.4c-.07.22-.11.47-.11.74V19.9c0 .27.04.52.11.74l10.44-10.44L2.11 3.36zM20.53 9.37l-2.65-1.49-2.87 2.87 2.87 2.87 2.68-1.51c.76-.43.76-1.32-.03-1.74zM4.34.18C3.96.02 3.54.04 3.18.24L13.5 10.56l2.5-2.5L4.34.18z"/></svg>
              <div>
                <span className={styles.storeSmall}>Get it on</span>
                <span className={styles.storeName}>Google Play</span>
              </div>
            </a>
          </div>
          <p className={styles.rating}>
            ★★★★★ <strong>4.7</strong> across 27+ reviews
          </p>
        </div>
        <div className={styles.visual} aria-hidden="true" ref={ref}>
          <div className={styles.blob} />
          <div className={styles.statCards}>
            {stats.map((s) => (
              <StatCard key={s.label} stat={s} started={started} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
