import { useRef, useState } from 'react';
import { useInView } from '../hooks/useInView';
import styles from './WebKCVideo.module.css';
import RevealHeading from './RevealHeading';

export default function WebKCVideo() {
  const videoRef = useRef(null);
  const [muted, setMuted] = useState(true);
  const [hRef, hVisible] = useInView(0.1);
  const [vRef, vVisible] = useInView(0.15);

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !videoRef.current.muted;
    setMuted(v => !v);
  };

  return (
    <section className={styles.section}>
      {/* Animated background layer */}
      <div className={styles.bgCanvas} aria-hidden="true">
        <div className={styles.orb1} />
        <div className={styles.orb2} />
        <div className={styles.orb3} />
        <div className={styles.dotGrid} />
      </div>
      <div className={styles.glow} aria-hidden="true" />

      <div
        ref={hRef}
        className={`${styles.header} reveal ${hVisible ? 'in-view' : ''}`}
      >
        <p className={styles.eyebrow}>Web KC</p>
        <RevealHeading className={styles.title}>
          Your entire network,<br />
          <span className={styles.accent}>on the big screen</span>
        </RevealHeading>
        <p className={styles.sub}>
          Everything in KC — contacts, messages, leads, and more — available on the web with the full power of a desktop experience.
        </p>
      </div>

      {/* Left floating panel */}
      <div className={`${styles.infoLeft} ${vVisible ? 'in-view' : ''}`}>
        {[
          { num: '01', title: 'Real-time Sync', desc: 'Changes reflect instantly across all devices.' },
          { num: '02', title: 'Smart Search', desc: 'Find any contact, lead, or message in milliseconds.' },
          { num: '03', title: 'Bulk Actions', desc: 'Tag, assign or message hundreds of records at once.' },
        ].map((item, i) => (
          <div key={item.num} className={styles.infoCard} style={{ transitionDelay: `${0.15 + i * 0.12}s` }}>
            <span className={styles.infoNum}>{item.num}</span>
            <div>
              <p className={styles.infoTitle}>{item.title}</p>
              <p className={styles.infoDesc}>{item.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Video — full width */}
      <div
        ref={vRef}
        className={`${styles.videoWrap} ${vVisible ? 'in-view' : ''}`}
      >
        <div className={styles.browserFrame}>
          <div className={styles.browserBar}>
            <div className={styles.dots}>
              <span style={{ background: '#ef4444' }} />
              <span style={{ background: '#f59e0b' }} />
              <span style={{ background: '#22c55e' }} />
            </div>
            <div className={styles.urlBar}>web.knowconnections.com</div>
            <button
              className={styles.muteBtn}
              onClick={toggleMute}
              aria-label={muted ? 'Unmute' : 'Mute'}
            >
              {muted ? (
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
                  <line x1="23" y1="9" x2="17" y2="15"/>
                  <line x1="17" y1="9" x2="23" y2="15"/>
                </svg>
              ) : (
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
                  <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/>
                </svg>
              )}
            </button>
          </div>
          <video
            ref={videoRef}
            className={styles.video}
            src="/videos/webkc-demo.mp4"
            autoPlay
            muted
            loop
            playsInline
            preload="none"
          />
        </div>
        <div className={styles.frameGlow} aria-hidden="true" />
      </div>

      {/* Right floating panel */}
      <div className={`${styles.infoRight} ${vVisible ? 'in-view' : ''}`}>
        {[
          { num: '04', title: 'CRM Integrations', desc: 'Connect Salesforce, HubSpot, Zoho and 40+ tools natively.' },
          { num: '05', title: 'Team Analytics', desc: 'Full visibility into every team member\'s pipeline.' },
          { num: '06', title: 'Enterprise Security', desc: 'SSO, 2FA, role-based access and full audit logs.' },
        ].map((item, i) => (
          <div key={item.num} className={styles.infoCard} style={{ transitionDelay: `${0.27 + i * 0.12}s` }}>
            <span className={styles.infoNum}>{item.num}</span>
            <div>
              <p className={styles.infoTitle}>{item.title}</p>
              <p className={styles.infoDesc}>{item.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Feature pills */}
      <div className={`${styles.pills} ${vVisible ? 'in-view' : ''}`}>
        {['Contact Management', 'Messages', 'Leads Pipeline', 'AI Assistant', 'Analytics', 'Team Dashboard'].map((f, i) => (
          <span
            key={f}
            className={styles.pill}
            style={{ transitionDelay: `${0.1 + i * 0.08}s` }}
          >
            {f}
          </span>
        ))}
      </div>
    </section>
  );
}
