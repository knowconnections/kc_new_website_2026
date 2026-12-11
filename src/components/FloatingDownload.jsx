import { useState, useEffect } from 'react';
import styles from './FloatingDownload.module.css';

export default function FloatingDownload() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className={`${styles.wrap} ${visible ? styles.show : ''}`}>
      <a
        href="https://apps.apple.com/in/app/know-connections/id6741457754"
        target="_blank"
        rel="noopener noreferrer"
        className={styles.btn}
        aria-label="Download on App Store"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" className={styles.icon}>
          <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
        </svg>
        <span className={styles.label}>
          <span className={styles.sub}>Download on the</span>
          <span className={styles.name}>App Store</span>
        </span>
      </a>

      <a
        href="https://play.google.com/store/apps/details?id=apps.knowconnections.com&hl=en&pli=1"
        target="_blank"
        rel="noopener noreferrer"
        className={`${styles.btn} ${styles.btnPlay}`}
        aria-label="Get it on Google Play"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" className={styles.icon}>
          <path d="M3.18 23.76c.3.17.64.24.99.2l13.12-7.57-2.84-2.84-11.27 10.21zM.5 1.1C.19 1.42 0 1.93 0 2.6v18.8c0 .67.19 1.18.5 1.5l.08.08 10.53-10.53v-.25L.58 1.02.5 1.1zM20.9 10.52l-2.98-1.72-3.17 3.17 3.17 3.17 2.99-1.73c.85-.49.85-1.4-.01-1.89zM4.17.24L17.3 7.81l-2.84 2.84L3.18.44a1.1 1.1 0 0 1 .99-.2z"/>
        </svg>
        <span className={styles.label}>
          <span className={styles.sub}>Get it on</span>
          <span className={styles.name}>Google Play</span>
        </span>
      </a>
    </div>
  );
}
