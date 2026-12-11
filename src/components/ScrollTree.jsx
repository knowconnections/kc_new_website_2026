import { useEffect, useState, Fragment } from 'react';
import styles from './ScrollTree.module.css';

export default function ScrollTree() {
  const [progress, setProgress] = useState(0);
  const [hintDone, setHintDone] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - doc.clientHeight;
      setProgress(total > 0 ? Math.min(1, window.scrollY / total) : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const t = setTimeout(() => setHintDone(true), 3600);
    return () => clearTimeout(t);
  }, []);

  /* Smoothstep: S-curve that maps 0→0 and 1→1 exactly.
     Slow start, accelerates through mid, slows to finish — genuinely non-linear
     but the tree only reaches 100% revealed when progress = 1. */
  const eased = progress * progress * (3 - 2 * progress);

  /* clipTop = 100 (fully hidden) → 0 (fully shown), bottom-to-top */
  const clipTop = ((1 - eased) * 100).toFixed(2);

  return (
    <Fragment>
      {!hintDone && (
        <div className={styles.windOverlay} aria-hidden="true">
          <svg className={styles.windSvg} viewBox="0 0 1000 400" preserveAspectRatio="none">
            <path pathLength={1} d="M0,30  Q500,55  970,185" className={`${styles.wl} ${styles.wl1}`} />
            <path pathLength={1} d="M0,80  Q500,88  970,195" className={`${styles.wl} ${styles.wl2}`} />
            <path pathLength={1} d="M0,140 Q500,145 970,205" className={`${styles.wl} ${styles.wl3}`} />
            <path pathLength={1} d="M0,200 Q500,200 970,210" className={`${styles.wl} ${styles.wl4}`} />
            <path pathLength={1} d="M0,260 Q500,255 970,220" className={`${styles.wl} ${styles.wl5}`} />
            <path pathLength={1} d="M0,320 Q500,312 970,228" className={`${styles.wl} ${styles.wl6}`} />
            <path pathLength={1} d="M0,370 Q500,355 970,235" className={`${styles.wl} ${styles.wl7}`} />
          </svg>
          {Array.from({ length: 35 }, (_, i) => {
            const flyClass = [styles.flyUp, styles.flyDown, styles.flyMid][i % 3];
            const size = (i % 5 === 0 ? 32 : 13) + ((i * 11 + 3) % 20);
            const top  = (3 + (i * 2.57)).toFixed(1);
            const delay = ((i * 0.058) % 1.25).toFixed(2);
            const leafFills = ['#52b788', '#40916c', '#74c69d', '#2d6a4f', '#95d5b2'];
            const fill = leafFills[i % leafFills.length];
            const tilt = (i % 2 === 0 ? 1 : -1) * (10 + (i * 7) % 25);
            return (
              <svg key={i} className={`${styles.leaf} ${flyClass}`}
                style={{ top:`${top}%`, width:size, height:size, animationDelay:`${delay}s` }}
                viewBox="0 0 24 24">
                <g transform={`rotate(${tilt} 12 12)`}>
                  <path d="M12 2C17 5 20 11 18 16C16 21 13 22 12 22C11 22 8 21 6 16C4 11 7 5 12 2Z" fill={fill}/>
                  <path d="M12 4C15 7 16 11 15 15" stroke="rgba(255,255,255,0.35)" strokeWidth="1.2" strokeLinecap="round" fill="none"/>
                  <line x1="12" y1="22" x2="12" y2="3" stroke="#1b4332" strokeWidth="0.6" opacity="0.4"/>
                </g>
              </svg>
            );
          })}
        </div>
      )}

      <div className={styles.wrap}>
        {Math.round(progress * 100) === 0 ? (
          <img src="/seed.png" alt="scroll to grow" className={styles.seedImg} />
        ) : (
          <div
            className={styles.treeImgWrap}
            style={{ clipPath: `inset(${clipTop}% 0 0 0)` }}
          >
            <img src="/scroll-tree.png" alt="" className={styles.treeImg} />
          </div>
        )}

        <div className={styles.pct}>{Math.round(progress * 100)}%</div>
        {!hintDone && (
          <div className={styles.scrollHint}>
            <span className={styles.scrollArrow}>↓</span>
            <span>scroll to grow</span>
          </div>
        )}
      </div>
    </Fragment>
  );
}
