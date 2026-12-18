import { Link } from 'react-router-dom';
import styles from './Hero.module.css';
import { useInView } from '../hooks/useInView';

const stats = [
  { num: '17+', label: 'Powerful Features' },
  { num: '5K+', label: 'Active Users' },
  { num: '4.9', label: 'App Rating' },
  { num: '2.4M', label: 'Connections Made' },
];

export default function Hero() {
  const [textRef, textVisible] = useInView(0.1);
  const [videoRef, videoVisible] = useInView(0.1);

  return (
    <section className={styles.hero}>
      <div className={styles.glow1} aria-hidden="true" />
      <div className={styles.glow2} aria-hidden="true" />

      {/* ── Text block (centered) ── */}
      <div
        ref={textRef}
        className={`${styles.inner} reveal ${textVisible ? 'in-view' : ''}`}
      >
        <div className={styles.badge}>
          <span className={styles.dot} />
          AI-Powered Networking Assistant
        </div>

        <h1 className={styles.headline}>
          Your next business deal is <br />
          <span className={styles.gradient}>already in your contacts.</span>
        </h1>

        <p className={styles.sub}>
          {/* <span className={styles.highlight}>Smart digital business card &amp; AI follow-up app</span><br />
          KC helps you act at the right time — so opportunities don't slip through missed follow-ups, and helps turn contacts into relationships <span className={styles.highlight}>leading to deals, referrals, and repeat business.</span> */}
       A platform that helps professionals build meaningful relationships, discover opportunities, and turn connections into business outcomes. <span className={styles.highlight}>leading to deals, referrals, and repeat business.</span>
        </p>

        <div className={styles.ctas}>
          <a href="#download" className={styles.btnPrimary}>
            Download Free
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </a>
          <Link to="/features" className={styles.btnGhost}>
            Explore Features
          </Link>
        </div>

        <div className={styles.statsRow}>
          {stats.map(s => (
            <div key={s.label} className={styles.stat}>
              <span className={styles.statNum}>{s.num}</span>
              <span className={styles.statLabel}>{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ── Video block (below text, full width) ── */}
      <div
        ref={videoRef}
        className={`${styles.videoWrap} reveal ${videoVisible ? 'in-view' : ''}`}
      >
        <div className={styles.videoGlow} aria-hidden="true" />
        <div className={styles.videoFrame}>
          <div className={styles.videoBar}>
            <span className={styles.vDot} style={{ background: '#ef4444' }} />
            <span className={styles.vDot} style={{ background: '#f59e0b' }} />
            <span className={styles.vDot} style={{ background: '#22c55e' }} />
            <span className={styles.vUrl}>knowconnections.com</span>
          </div>
          <video
            className={styles.video}
            src="/videos/kc-promo.mp4"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
          />
        </div>
      </div>

      {/* ── Customer logo marquee ── */}
      <div className={styles.logos}>
        <p className={styles.logosLabel}>Trusted by professionals across industries</p>
        <div className={styles.marqueeWrap}>
          <div className={styles.marqueeTrack}>
            {[...Array(14)].map((_, i) => (
              <img
                key={i}
                src={`/logos/${i + 1}.png`}
                alt={`Customer logo ${i + 1}`}
                className={styles.marqueeImg}
              />
            ))}
            {/* Duplicate for seamless loop */}
            {[...Array(14)].map((_, i) => (
              <img
                key={`dup-${i}`}
                src={`/logos/${i + 1}.png`}
                alt=""
                aria-hidden="true"
                className={styles.marqueeImg}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
