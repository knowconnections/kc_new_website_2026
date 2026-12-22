import { useInView } from '../hooks/useInView';
import { useState, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import styles from './FeatureBento.module.css';
import RevealHeading from './RevealHeading';


const features = [
  /* 1 */ { id: 'askai',    emoji: '✦',   title: 'Ask AI',                subtitle: 'All-in-one AI Control',         desc: 'Control all 17 features through natural conversation. Schedule meetings, find leads, draft messages — just ask.',   from: '#7C98F5', to: '#9b5de5', light: true,  tag: 'Flagship', video: null },
  /* 2 */ { id: 'messages', emoji: '💬',  title: 'Messages',              subtitle: 'Enterprise Messaging',           desc: 'The business messaging platform built for professionals. More powerful than WhatsApp, designed for enterprise.',   from: '#0ea5e9', to: '#6366f1', light: true,  video: null },
  /* 3 */ { id: 'nfc',      emoji: '📡',  title: 'NFC Card',              subtitle: 'Tap & Share Instantly',          desc: 'Physical NFC card — tap on any phone to share your full digital profile instantly.',                             from: '#0f172a', to: '#1e293b', light: true,  video: null, youtube: '7Ukh24spLB8' },
  /* 4 */ { id: 'scanner',  emoji: '📷',  title: 'AI Scanner',            subtitle: 'Scan Visiting Cards',            desc: 'AI-powered card scanner. Point, shoot, done — full contact saved and enriched automatically.',                    from: '#f97316', to: '#ef4444', light: true,  video: null, youtube: 'mvQqoEXSECM' },
  /* 5 */ { id: 'digicard', emoji: '🪪',  title: 'Digital Business Card', subtitle: 'Share Everything in One Tap',    desc: 'Your full profile — social links, portfolio, contact — shared in one tap or QR scan. No app needed to receive.',   from: '#10b981', to: '#0d9488', light: true,  video: null },
  /* 6 */ { id: 'dialpad',  emoji: '📞',  title: 'KC Dialpad',            subtitle: 'Smart Calling',                  desc: 'Smart dialer that shows mutual connections before you call so you are always prepared.',                          from: '#6366f1', to: '#4f46e5', light: true,  video: null, youtube: '9D9fhEadziI' },
  /* 7 */ { id: 'calendar', emoji: '📅',  title: 'Calendar',              subtitle: 'Own Your Schedule',              desc: 'Full schedule visibility — meetings, follow-ups, and appointments in one unified view.',                         from: '#f43f5e', to: '#e11d48', light: true,  video: null },
  /* 8 */ { id: 'minisite', emoji: '🌐',  title: 'Mini Website',          subtitle: 'Your Business Online',           desc: 'Get a professional mini website for your business in minutes. Showcase products, services, and take enquiries.',   from: '#0284c7', to: '#7c3aed', light: true,  video: null, youtube: 'Ol2NHeKtndE' },
  /* 9 */ { id: 'notes',    emoji: '📝',  title: 'Contact Notes',         subtitle: 'Smart Follow-up Notes',          desc: 'Notes tied to specific contacts — not a generic notepad. See context, history, and next steps per person.',        from: '#f59e0b', to: '#d97706', light: true,  video: null, youtube: 'g05SONZeDm4' },
  /* 10 */{ id: 'followup', emoji: '🔄',  title: 'AI Followup',           subtitle: 'Convert Hot Leads',              desc: 'AI analyzes your contacts and tells you exactly when to follow up. Never let a warm prospect go cold.',            from: '#a855f7', to: '#7c3aed', light: true,  video: null, youtube: 'i08gno7VWi4' },
  /* 11 */{ id: 'analytics',emoji: '📊',  title: 'Analytics',             subtitle: 'Track Your Achievements',        desc: 'Activity reports, conversion funnels, and network health score — know exactly where your time is working.',         from: '#22c55e', to: '#15803d', light: true,  video: null, youtube: 'CKjggsdfUXM' },
  /* 12 */{ id: 'webkc',    emoji: '🖥️',  title: 'Web KC',                subtitle: 'Full Power on the Web',          desc: 'Every mobile feature plus lead export, advanced CRM, bulk operations, and deep analytics — on the web.',           from: '#334155', to: '#0f172a', light: true,  video: null, youtube: 'KLPLX-9fLnE' },
  /* 13 */{ id: 'contacts', emoji: '📋',  title: 'Rich Contacts',         subtitle: '50+ Smart Filters',              desc: "Advanced contact filtering your phonebook can't match. Filter by industry, location, last interaction, and more.",  from: '#06b6d4', to: '#0284c7', light: true,  video: null, youtube: 'UmzPVdHZ66A' },
  /* 14 */{ id: 'leads',    emoji: '🎯',  title: 'Leads Management',      subtitle: 'Pipeline CRM Built-In',          desc: 'Turn contacts into managed pipeline. Track stages, set deal values, and close more deals.',                        from: '#ef4444', to: '#be123c', light: true,  video: null, youtube: '65eT0T2Lwn4' },
  /* 15 */{ id: 'appts',    emoji: '⏰',  title: 'Book Appointment',      subtitle: 'Schedule from Anywhere',         desc: 'Share your availability and let anyone book a slot. Auto-syncs to your calendar.',                               from: '#14b8a6', to: '#0f766e', light: true,  video: null, youtube: 'IPzYUFnVsEU' },
  /* 16 */{ id: 'enquiry',  emoji: '📥',  title: 'Enquiries',             subtitle: 'One Inbox. All Sources.',        desc: 'All enquiries from your mini website, digital card, and QR code flow into one organized inbox.',                  from: '#ec4899', to: '#be185d', light: true,  video: null, youtube: 'A2U231Iddrk' },
  /* 17 */{ id: 'meeting',  emoji: '🤝',  title: 'Meeting Schedule',      subtitle: 'One-Click Scheduling',           desc: 'Schedule any meeting from the app. Sends invites, syncs both calendars, and sends reminders automatically.',      from: '#8b5cf6', to: '#6d28d9', light: true,  video: null, youtube: 'k1uyZD5npik' },
];

/* ── Video Modal ── */
function VideoModal({ feature, onClose }) {
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [onClose]);

  const isYT = !!feature.youtube;
  const ytSrc = isYT
    ? `https://www.youtube.com/embed/${feature.youtube}?autoplay=1&loop=1&playlist=${feature.youtube}&mute=1&playsinline=1`
    : null;

  return createPortal(
    <div className={styles.modalOverlay} onClick={onClose} role="dialog" aria-modal="true">
      <div
        className={`${styles.modalBox} ${isYT ? styles.modalBoxShorts : ''}`}
        onClick={e => e.stopPropagation()}
        style={{ '--feat-from': feature.from, '--feat-to': feature.to }}
      >
        <button className={styles.modalClose} onClick={onClose} aria-label="Close">✕</button>
        <div className={styles.modalVideoWrap}>
          {isYT ? (
            <iframe
              src={ytSrc}
              className={styles.modalVideo}
              allow="autoplay; encrypted-media"
              allowFullScreen
              title={feature.title}
            />
          ) : (
            <video
              src={feature.video}
              className={styles.modalVideo}
              autoPlay loop muted playsInline
            />
          )}
        </div>
        <div className={styles.modalFooter}>
          <span className={styles.modalTitle}>{feature.title}</span>
        </div>
      </div>
    </div>,
    document.body
  );
}

function Card({ feature, index, onPlay }) {
  const [ref, visible] = useInView(0.05);
  const delay = Math.min(index * 50, 400);


  return (
    <div
      ref={ref}
      className={`${styles.card} ${styles[`item${index + 1}`]} reveal ${visible ? 'in-view' : ''}`}
      style={{
        '--from': feature.from,
        '--to': feature.to,
        transitionDelay: `${delay}ms`,
      }}
    >
      {feature.tag && <span className={styles.tag}>{feature.tag}</span>}

      {/* Decorative concentric rings */}
      <div className={styles.ring} aria-hidden="true" />

      {/* Glass subtitle chip */}
      <span className={styles.chip}>{feature.subtitle}</span>

      {/* Title + desc pushed to bottom */}
      <div className={styles.cardBottom}>
        <h3 className={styles.cardTitle}>{feature.title}</h3>
        <p className={styles.cardDesc}>{feature.desc}</p>

        {(feature.video || feature.youtube) && (
          <button className={styles.seeInAction} onClick={() => onPlay(feature)}>
            <span className={styles.siaPlay}>▶</span>
            See in Action
          </button>
        )}
      </div>
    </div>
  );
}

function CTACard() {
  const [ref, visible] = useInView(0.05);
  return (
    <div
      ref={ref}
      className={`${styles.ctaCard} ${styles.item18} reveal ${visible ? 'in-view' : ''}`}
      style={{ transitionDelay: '500ms' }}
    >
      <p className={styles.ctaEye}>Get started today</p>
      <h3 className={styles.ctaTitle}>17 features. One app. Zero compromise.</h3>
      <a href="#download" className={styles.ctaBtn}>
        Download Free
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
      </a>
    </div>
  );
}

export default function FeatureBento() {
  const [hRef, hVisible] = useInView(0.1);
  const [activeFeature, setActiveFeature] = useState(null);
  const closeModal = useCallback(() => setActiveFeature(null), []);

  return (
    <section id="features" className={styles.section}>
      <div
        ref={hRef}
        className={`${styles.header} reveal ${hVisible ? 'in-view' : ''}`}
      >
        <p className={styles.eyebrow}>All Features</p>
        <RevealHeading className={styles.title}>Everything. In One App.</RevealHeading>
        <p className={styles.sub}>
          17 professional-grade features, seamlessly connected. No switching apps. No lost context.
        </p>
      </div>

      <div className={styles.bentoWrap}>
        <div className={styles.bento}>
          {features.map((f, i) => <Card key={f.id} feature={f} index={i} onPlay={setActiveFeature} />)}
          <CTACard />
        </div>
      </div>

      {activeFeature && <VideoModal feature={activeFeature} onClose={closeModal} />}
    </section>
  );
}
