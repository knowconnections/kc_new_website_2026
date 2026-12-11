import { useRef, useState } from 'react';
import { useInView } from '../hooks/useInView';
import styles from './DialpadSpotlight.module.css';
import RevealHeading from './RevealHeading';

const points = [
  { title: 'Mutual connections on every call', desc: 'See who you both know the moment you dial — so conversations start warm, not cold.' },
  { title: 'Smart caller context', desc: "KC pulls the contact's profile, last interaction, and shared network — all before you say hello." },
  { title: 'One-tap call logging', desc: 'Log the call, add a note, and set a follow-up in one tap — right from the dialer.' },
  { title: 'Private by default', desc: 'Your connections are yours. KC never shares your network without permission.' },
];

export default function DialpadSpotlight() {
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(true);
  const [ref, visible] = useInView(0.1);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play();
      setPlaying(true);
    } else {
      videoRef.current.pause();
      setPlaying(false);
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !videoRef.current.muted;
    setMuted(v => !v);
  };

  return (
    <section id="dialpad-spotlight" className={styles.section}>
      {/* Background glow */}
      <div className={styles.glowLeft} aria-hidden="true" />
      <div className={styles.glowRight} aria-hidden="true" />

      <div
        ref={ref}
        className={`${styles.inner} reveal ${visible ? 'in-view' : ''}`}
      >
        {/* Text content */}
        <div className={styles.content}>
          <div className={styles.badge}>
            <span className={styles.badgeDot} />
            Feature Spotlight
          </div>

          <RevealHeading className={styles.title}>
            The smartest dialer<br />
            <span className={styles.accent}>you've ever used</span>
          </RevealHeading>

          <p className={styles.desc}>
            KC Dialpad isn't just a phone. Before you say hello, it shows you mutual connections, last interaction, and key context — so every call starts with an advantage.
          </p>

          <ul className={styles.points}>
            {points.map((p, i) => (
              <li
                key={p.title}
                className={styles.point}
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <div>
                  <strong className={styles.pointTitle}>{p.title}</strong>
                  <span className={styles.pointDesc}>{p.desc}</span>
                </div>
              </li>
            ))}
          </ul>

          <div className={styles.ctas}>
            <a href="#download" className={styles.ctaPrimary}>
              Try KC Dialpad Free
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </a>
          </div>
        </div>

        {/* Phone + video */}
        <div className={styles.phoneWrap}>
          <div className={styles.phone}>
            {/* Notch */}
            <div className={styles.notch}>
              <div className={styles.notchCamera} />
              <div className={styles.notchSpeaker} />
            </div>

            {/* Video inside phone */}
            <div className={styles.videoWrap}>
              <video
                ref={videoRef}
                src="/videos/kc-dialpad.mp4"
                className={styles.video}
                autoPlay
                muted
                loop
                playsInline
                preload="none"
              />

              {/* Controls overlay */}
              <div className={styles.controls}>
                <button
                  className={styles.controlBtn}
                  onClick={togglePlay}
                  aria-label={playing ? 'Pause' : 'Play'}
                >
                  {playing ? (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>
                  ) : (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"/></svg>
                  )}
                </button>
                <button
                  className={styles.controlBtn}
                  onClick={toggleMute}
                  aria-label={muted ? 'Unmute' : 'Mute'}
                >
                  {muted ? (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>
                  ) : (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>
                  )}
                </button>
              </div>
            </div>

            <div className={styles.homeBar} />
          </div>

          {/* Floating stats chips */}
          <div className={`${styles.chip} ${styles.chipTop}`}>
            <div>
              <div className={styles.chipVal}>3 mutual</div>
              <div className={styles.chipSub}>connections found</div>
            </div>
          </div>

          <div className={`${styles.chip} ${styles.chipBottom}`}>
            <div>
              <div className={styles.chipVal}>3× warmer</div>
              <div className={styles.chipSub}>first conversations</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
