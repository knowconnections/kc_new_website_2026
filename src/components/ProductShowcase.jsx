import { useState, useEffect, useRef } from 'react';
import { useInView } from '../hooks/useInView';
import styles from './ProductShowcase.module.css';
import RevealHeading from './RevealHeading';
import LazyVideo from './LazyVideo';

/* â”€â”€â”€ Feature screens (CSS art rendered inside phone) â”€â”€â”€ */

function DialpadScreen() {
  return (
    <div className={`${styles.screen} ${styles.screenDark}`}>
      <div className={styles.screenHeader}>
        <span className={styles.sh}>KC Dialpad</span>
      </div>
      <div className={styles.callBody}>
        <div className={styles.callAvatar} style={{ background: 'linear-gradient(135deg,#6366f1,#a855f7)' }}>PV</div>
        <div className={styles.callName}>Priya Verma</div>
        <div className={styles.callRole}>VP Sales Â· Razorpay</div>
        <div className={styles.mutualBadge}>
          <span>2 mutual connections</span>
        </div>
        <div className={styles.mutualNames}>Rahul M. Â· Aisha K.</div>
        <div className={styles.callTimer}>00:04</div>
        <div className={styles.callBtns}>
          <button className={styles.muteBtn}>Mute</button>
          <button className={styles.endBtn}>End</button>
          <button className={styles.speakerBtn}>Spkr</button>
        </div>
      </div>
    </div>
  );
}

function ScannerScreen() {
  return (
    <div className={`${styles.screen} ${styles.screenDark}`}>
      <div className={styles.screenHeader}><span className={styles.sh}>AI Scanner</span></div>
      <div className={styles.scanBody}>
        <div className={styles.viewfinder}>
          <div className={styles.corner} data-pos="tl" />
          <div className={styles.corner} data-pos="tr" />
          <div className={styles.corner} data-pos="bl" />
          <div className={styles.corner} data-pos="br" />
          <div className={styles.scanLine} />
          <div className={styles.miniCard}>
            <div className={styles.mcTop}>
              <div className={styles.mcLogo} />
              <div>
                <div className={styles.mcName}>James Okafor</div>
                <div className={styles.mcRole}>CTO Â· Watershed</div>
              </div>
            </div>
            <div className={styles.mcDetails}>
              <span>james@watershed.com</span>
              <span>+1 (415) 555-0192</span>
            </div>
          </div>
        </div>
        <div className={styles.scanResult}>
          <span className={styles.scanCheck}>âœ“</span>
          Contact saved &amp; enriched
        </div>
        <div className={styles.scanSub}>LinkedIn profile matched</div>
      </div>
    </div>
  );
}

function DigitalCardScreen() {
  return (
    <div className={`${styles.screen} ${styles.screenLight}`}>
      <div className={styles.dcCard}>
        <div className={styles.dcBg} />
        <div className={styles.dcAvatar}>AK</div>
        <div className={styles.dcName}>Aisha Khan</div>
        <div className={styles.dcTitle}>Founder Â· ConnectFirst</div>
        <div className={styles.dcLinks}>
          {['Link','Mail','Work','Web'].map(l => (
            <span key={l} className={styles.dcLink}>{l}</span>
          ))}
        </div>
        <div className={styles.dcStats}>
          <div><div className={styles.dcStatNum}>847</div><div className={styles.dcStatLabel}>Views</div></div>
          <div className={styles.dcDivider} />
          <div><div className={styles.dcStatNum}>213</div><div className={styles.dcStatLabel}>Saves</div></div>
        </div>
        <button className={styles.dcShare}>Share My Card</button>
      </div>
    </div>
  );
}

function LeadsScreen() {
  const stages = [
    { label: 'New',      color: '#6366f1', leads: ['Ravi S.', 'Mia T.'] },
    { label: 'Hot',      color: '#f59e0b', leads: ['Aisha K.'] },
    { label: 'Won',      color: '#22c55e', leads: ['Marco S.'] },
  ];
  return (
    <div className={`${styles.screen} ${styles.screenLight}`}>
      <div className={styles.screenHeader} style={{ borderBottom: '1px solid #e2e8f0' }}>
        <span className={styles.sh} style={{ color: '#0f172a' }}>Leads Pipeline</span>
        <span className={styles.shBadge}>4 hot leads</span>
      </div>
      <div className={styles.kanban}>
        {stages.map(s => (
          <div key={s.label} className={styles.kCol}>
            <div className={styles.kHead}>
              <span className={styles.kDot} style={{ background: s.color }} />
              <span className={styles.kLabel}>{s.label}</span>
            </div>
            {s.leads.map(name => (
              <div key={name} className={styles.kCard}>
                <div className={styles.kAvatar} style={{ background: s.color }}>{name[0]}</div>
                <div>
                  <div className={styles.kName}>{name}</div>
                  <div className={styles.kScore}>94% match</div>
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function MessagesScreen() {
  return (
    <div className={`${styles.screen} ${styles.screenLight}`}>
      <div className={styles.screenHeader} style={{ borderBottom: '1px solid #e2e8f0' }}>
        <span className={styles.sh} style={{ color: '#0f172a' }}>Messages</span>
      </div>
      <div className={styles.msgList}>
        {[
          { name: 'Marco Silva', msg: 'Looking forward to the demo!', time: '2m', unread: 2, color: '#0ea5e9' },
          { name: 'Priya Rao', msg: 'Can we reschedule to Friday?', time: '1h', unread: 0, color: '#10b981' },
          { name: 'KC AI', msg: '3 leads need your attention', time: '3h', unread: 1, color: '#7C98F5' },
        ].map(m => (
          <div key={m.name} className={styles.msgItem}>
            <div className={styles.msgAvatar} style={{ background: m.color }}>{m.name[0]}</div>
            <div className={styles.msgContent}>
              <div className={styles.msgTop}>
                <span className={styles.msgName}>{m.name}</span>
                <span className={styles.msgTime}>{m.time}</span>
              </div>
              <div className={styles.msgPreview}>{m.msg}</div>
            </div>
            {m.unread > 0 && <div className={styles.msgBadge} style={{ background: m.color }}>{m.unread}</div>}
          </div>
        ))}
      </div>
      <div className={styles.msgInputBar}>
        <div className={styles.msgInput}>Type a messageâ€¦</div>
        <div className={styles.msgSend}>→</div>
      </div>
    </div>
  );
}

function AskAIScreen() {
  return (
    <div className={`${styles.screen} ${styles.screenDark}`}>
      <div className={styles.screenHeader}>
        <span className={styles.sh}>Ask AI</span>
        <span className={styles.aiBadge}>â—  Live</span>
      </div>
      <div className={styles.aiBody}>
        <div className={styles.aiUserMsg}>Who needs a follow-up today?</div>
        <div className={styles.aiRes}>
          <div className={styles.aiResHead}>3 contacts need attention:</div>
          {[
            { name: 'Ravi K.',   urgency: 'High',   color: '#ef4444', days: '6 days ago' },
            { name: 'Sarah M.',  urgency: 'Medium',  color: '#f59e0b', days: '4 days ago' },
            { name: 'James O.', urgency: 'Medium',  color: '#f59e0b', days: '3 days ago' },
          ].map(c => (
            <div key={c.name} className={styles.aiContact}>
              <div className={styles.aiContactAvatar}>{c.name[0]}</div>
              <div>
                <div className={styles.aiContactName}>{c.name}</div>
                <div className={styles.aiContactLast}>Last contact: {c.days}</div>
              </div>
              <div className={styles.aiUrgency} style={{ background: c.color + '22', color: c.color }}>{c.urgency}</div>
            </div>
          ))}
        </div>
        <div className={styles.aiPromptBar}>
          <span className={styles.aiPromptText}>Ask anythingâ€¦</span>
          <span className={styles.aiSend}>→</span>
        </div>
      </div>
    </div>
  );
}

/* â”€â”€â”€ Feature data â”€â”€â”€ */

const features = [
  { id: 'dialpad',  label: 'Magic Dialpad', tagline: 'Very powerful and unique',           stat: '3× warmer first calls',        video: null, youtube: '9D9fhEadziI',          Screen: DialpadScreen },
  { id: 'scanner',  label: 'AI Scanner',    tagline: 'One scan get all information',       stat: '47K cards scanned this month',  video: null, youtube: 'mvQqoEXSECM',          Screen: ScannerScreen },
  { id: 'nfc',      label: 'NFC Card',      tagline: 'Makes you look professional',        stat: '213 saves on average/month',    video: '/videos/KC_Digital_Card_loop.mp4', Screen: DigitalCardScreen },
  { id: 'qr',       label: 'QR',            tagline: 'Even when you don\'t have internet', stat: 'Share anywhere, offline too',   video: null,                               Screen: DigitalCardScreen },
];

/* â”€â”€â”€ Component â”€â”€â”€ */

export default function ProductShowcase() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [ref, visible] = useInView(0.05);
  const timerRef = useRef(null);

  useEffect(() => {
    if (paused) return;
    timerRef.current = setInterval(() => setActive(p => (p + 1) % features.length), 4000);
    return () => clearInterval(timerRef.current);
  }, [paused]);

  const { label, tagline, stat, video, youtube, Screen } = features[active];

  return (
    <section id="showcase" className={styles.section}>
      <div
        ref={ref}
        className={`${styles.inner} reveal ${visible ? 'in-view' : ''}`}
      >
        <div className={styles.header}>
          <p className={styles.eyebrow}>Product Showcase</p>
          <RevealHeading className={styles.title}>Multiple ways to share your profile</RevealHeading>
          <p className={styles.sub}>Choose how you connect — powerful, smart, and always professional.</p>
        </div>

        <div
          className={styles.body}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* Feature selector â€” left */}
          <div className={styles.featureList}>
            {features.map((f, i) => (
              <button
                key={f.id}
                className={`${styles.featureBtn} ${i === active ? styles.featureBtnActive : ''}`}
                onClick={() => setActive(i)}
              >
                <div className={styles.fText}>
                  <span className={styles.fLabel}>{f.label}</span>
                  <span className={styles.fTagline}>{f.tagline}</span>
                </div>
                <div className={styles.fArrow}>→</div>
              </button>
            ))}
          </div>

          {/* Phone mockup â€” right */}
          <div className={styles.phoneWrap}>
            <div className={styles.phone}>
              <div className={styles.phoneSpeaker} />
              <div className={styles.phoneCamera} />
              <div className={styles.phoneScreen} key={active}>
                {youtube
                  ? <iframe
                      src={`https://www.youtube.com/embed/${youtube}?autoplay=1&loop=1&playlist=${youtube}&mute=1&playsinline=1&controls=0&modestbranding=1`}
                      className={styles.phoneVideo}
                      allow="autoplay; encrypted-media"
                      title={label}
                      style={{ border: 'none' }}
                    />
                  : video
                    ? <LazyVideo className={styles.phoneVideo} src={video} key={video} />
                    : <Screen />
                }
              </div>
              <div className={styles.phoneHomeBar} />
            </div>

            {/* Glow behind phone */}
            <div className={styles.phoneGlow} style={{ background: `radial-gradient(circle, ${['#6366f1','#f97316','#10b981','#7C98F5'][active]}55 0%, transparent 70%)` }} />

            {/* Feature callout */}
            <div className={styles.callout} key={`c-${active}`}>
              <div>
                <div className={styles.calloutLabel}>{label}</div>
                <div className={styles.calloutStat}>{stat}</div>
              </div>
            </div>

            {/* Progress dots */}
            <div className={styles.dots}>
              {features.map((_, i) => (
                <button
                  key={i}
                  className={`${styles.dot} ${i === active ? styles.dotActive : ''}`}
                  onClick={() => setActive(i)}
                  aria-label={`Feature ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
