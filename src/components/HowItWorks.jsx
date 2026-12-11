import { useEffect, useRef } from 'react';
import styles from './HowItWorks.module.css';
import RevealHeading from './RevealHeading';
import LazyVideo from './LazyVideo';

/* ── Shared iPhone 18-style frame ── */
function IPhoneFrame({ children, id = 'a' }) {
  return (
    <div className={styles.phoneFrame}>
      <svg viewBox="0 0 300 610" className={styles.frameShell} aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id={`titanium-${id}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%"   stopColor="#6b7280" />
            <stop offset="18%"  stopColor="#d1d5db" />
            <stop offset="38%"  stopColor="#9ca3af" />
            <stop offset="60%"  stopColor="#e5e7eb" />
            <stop offset="80%"  stopColor="#9ca3af" />
            <stop offset="100%" stopColor="#6b7280" />
          </linearGradient>
          <linearGradient id={`body-${id}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%"   stopColor="#111827" />
            <stop offset="100%" stopColor="#1f2937" />
          </linearGradient>
          {/* clip the video/content to the screen area */}
          <clipPath id={`screen-clip-${id}`}>
            <rect x="8" y="8" width="284" height="594" rx="38" />
          </clipPath>
        </defs>

        {/* Shared screen cutout mask */}
        <mask id={`frameMask-${id}`}>
          <rect x="0" y="0" width="300" height="610" rx="46" fill="white" />
          <rect x="8" y="8" width="284" height="594" rx="38" fill="black" />
        </mask>
        {/* Outer titanium ring — screen area cut out */}
        <rect x="0" y="0" width="300" height="610" rx="46" fill={`url(#titanium-${id})`} mask={`url(#frameMask-${id})`} />
        {/* Inner body — covers only the frame border (between titanium and screen) */}
        <mask id={`bodyMask-${id}`}>
          <rect x="3.5" y="3.5" width="293" height="603" rx="43" fill="white" />
          <rect x="8" y="8" width="284" height="594" rx="38" fill="black" />
        </mask>
        <rect x="3.5" y="3.5" width="293" height="603" rx="43" fill={`url(#body-${id})`} mask={`url(#bodyMask-${id})`} />
        <defs>
          <linearGradient id="glare" x1="0%" y1="0%" x2="30%" y2="100%">
            <stop offset="0%" stopColor="white" stopOpacity="1" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Dynamic Island */}
        <rect x="107" y="18" width="86" height="28" rx="14" fill="#000" />
        {/* Front camera dot inside Dynamic Island */}
        <circle cx="178" cy="32" r="5.5" fill="#0a0a0a" />
        <circle cx="178" cy="32" r="3" fill="#1a1a2e" opacity="0.8" />

        {/* Left side: Action button (small, top) */}
        <rect x="-2" y="118" width="4.5" height="22" rx="2.5" fill="#9ca3af" />
        {/* Left side: Volume up */}
        <rect x="-2" y="162" width="4.5" height="44" rx="2.5" fill="#9ca3af" />
        {/* Left side: Volume down */}
        <rect x="-2" y="216" width="4.5" height="44" rx="2.5" fill="#9ca3af" />

        {/* Right side: Power/sleep */}
        <rect x="297.5" y="162" width="4.5" height="66" rx="2.5" fill="#9ca3af" />
        {/* Right side: Camera Control (new iPhone 16+) */}
        <rect x="297.5" y="248" width="4.5" height="40" rx="2.5" fill="#9ca3af" />

        {/* Bottom: USB-C cutout */}
        <rect x="123" y="601" width="54" height="9" rx="4.5" fill="#0a0a0a" />
        <rect x="128" y="602" width="44" height="7" rx="3.5" fill="#374151" />

        {/* Bottom speaker dots */}
        {[142,150,158,166].map(x => <circle key={x} cx={x} cy="606" r="1.6" fill="#6b7280" opacity="0.7" />)}
        {[134,142,150,158,166,174].map(x => <circle key={`r${x}`} cx={x+34} cy="606" r="1.6" fill="#6b7280" opacity="0.7" />)}
      </svg>

      {/* Content clipped to screen */}
      <div className={styles.phoneVideoWrap}>
        {children}
      </div>
    </div>
  );
}

/* ── Phone mockups ── */
function StepOneVisual() {
  return (
    <div className={styles.visual}>
      <div className={styles.phoneWrapper}>
        <IPhoneFrame id="s1">
          <LazyVideo src="/step1.mp4" className={styles.phoneVideo} />
        </IPhoneFrame>

        {/* NFC card floating near the phone */}
        <svg
          viewBox="0 0 320 190"
          className={styles.nfcCard}
          aria-hidden="true"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="nfcBg" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0f172a" />
              <stop offset="100%" stopColor="#1a3254" />
            </linearGradient>
            <linearGradient id="chipGold" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#b8942a" />
              <stop offset="50%" stopColor="#f0c040" />
              <stop offset="100%" stopColor="#c9a84c" />
            </linearGradient>
          </defs>

          {/* Card body */}
          <rect width="320" height="190" rx="18" fill="url(#nfcBg)" />

          {/* Top accent stripe */}
          <rect x="0" y="0" width="320" height="5" rx="2.5" fill="#1D9BF0" />

          {/* Subtle diagonal highlight */}
          <rect x="0" y="0" width="320" height="190" rx="18"
            fill="url(#cardSheen)" opacity="0.08" />
          <defs>
            <linearGradient id="cardSheen" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="white" stopOpacity="1" />
              <stop offset="60%" stopColor="white" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* KC Logo box */}
          <rect x="20" y="20" width="44" height="44" rx="10" fill="#1D9BF0" />
          <text x="42" y="48" textAnchor="middle" fill="white"
            fontSize="17" fontWeight="800" fontFamily="Montserrat,sans-serif">KC</text>

          {/* Name & subtitle */}
          <text x="20" y="90" fill="white"
            fontSize="15" fontWeight="700" fontFamily="Montserrat,sans-serif">KnowConnections</text>
          <text x="20" y="110" fill="#94a3b8"
            fontSize="10" fontFamily="Montserrat,sans-serif">Smart NFC Business Card</text>

          {/* NFC chip (gold) */}
          <rect x="20" y="136" width="40" height="30" rx="5" fill="url(#chipGold)" />
          <line x1="20" y1="147" x2="60" y2="147" stroke="#8a6a1a" strokeWidth="1.2" opacity="0.5" />
          <line x1="20" y1="157" x2="60" y2="157" stroke="#8a6a1a" strokeWidth="1.2" opacity="0.5" />
          <line x1="32" y1="136" x2="32" y2="166" stroke="#8a6a1a" strokeWidth="1.2" opacity="0.5" />
          <line x1="47" y1="136" x2="47" y2="166" stroke="#8a6a1a" strokeWidth="1.2" opacity="0.5" />

          {/* NFC signal arcs */}
          <path d="M264 42 Q278 55 264 68" fill="none" stroke="#1D9BF0" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M255 33 Q282 55 255 77" fill="none" stroke="#1D9BF0" strokeWidth="2.8" strokeLinecap="round" opacity="0.65" />
          <path d="M246 24 Q286 55 246 86" fill="none" stroke="#1D9BF0" strokeWidth="2" strokeLinecap="round" opacity="0.35" />

          {/* URL bottom-right */}
          <text x="300" y="174" textAnchor="end" fill="#475569"
            fontSize="9" fontFamily="Montserrat,sans-serif">knowconnections.com</text>
        </svg>
      </div>
    </div>
  );
}

function StepTwoVisual() {
  return (
    <div className={styles.visual}>
      <IPhoneFrame id="s2">
        <LazyVideo src="/step2.mp4" className={styles.phoneVideo} />
      </IPhoneFrame>
    </div>
  );
}

function StepThreeVisual() {
  return (
    <div className={styles.visual}>
      <IPhoneFrame id="s3">
        <LazyVideo src="/step3.mp4" className={styles.phoneVideo} />
      </IPhoneFrame>
    </div>
  );
}

const steps = [
  {
    num: '01',
    label: 'STEP 01',
    title: 'Connect.',
    body: 'Open KnowConnections and present your smart NFC card. They simply tap or scan to connect instantly, access your professional profile, and save your contact details. No app download, no manual number entry — just a seamless connection in seconds.',
    tags: ['QR code', 'NFC tap', 'Link share'],
    visual: <StepOneVisual />,
  },
  {
    num: '02',
    label: 'STEP 02',
    title: 'Grow.',
    body: 'Turn every new connection into a meaningful opportunity. Stay connected, follow up with AI-powered reminders, nurture professional relationships, and discover new business opportunities. Build stronger networks and grow your business with KnowConnections.',
    tags: ['Place', 'Time', 'Voice note'],
    visual: <StepTwoVisual />,
  },
  {
    num: '03',
    label: 'STEP 03',
    title: 'Contact Enrichment',
    body: 'A platform that helps professionals build meaningful relationships, discover opportunities, and turn connections into business outcomes.',
    tags: ['AI draft', 'Smart nudge', 'Right timing'],
    visual: <StepThreeVisual />,
  },
];

/* Fade-up reveal on scroll — matches connectmachine.ai exactly */
function useReveal(ref) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add(styles.isIn);
          obs.unobserve(el);
        }
      },
      { threshold: 0.12 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [ref]);
}

function StepCard({ step, index }) {
  const ref = useRef(null);
  useReveal(ref);

  return (
    <div
      ref={ref}
      className={styles.card}
      style={{ '--reveal-delay': `${index * 0.05}s` }}
    >
      {/* Text panel */}
      <div className={styles.textPanel}>
        {/* Ghost number top-right */}
        <span className={styles.ghost} aria-hidden="true">{step.num}</span>

        <div className={styles.textInner}>
          <p className={styles.stepLabel}>{step.label}</p>
          <h3 className={styles.stepTitle}>{step.title}</h3>
          <p className={styles.stepBody}>{step.body}</p>
          <div className={styles.tags}>
            {step.tags.map(t => (
              <span key={t} className={styles.tag}>{t}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Visual panel */}
      <div className={styles.visualPanel}>
        {step.visual}
      </div>
    </div>
  );
}

export default function HowItWorks() {
  const headerRef = useRef(null);
  useReveal(headerRef);

  /* Navbar in KnowConnect is ~72px; each card peeks 26px below the previous */
  const NAVBAR = 72;
  const PEEK   = 26;

  return (
    <section className={styles.section}>
      <div className={styles.inner}>

        {/* Header */}
        <div ref={headerRef} className={styles.header}>
          <span className={styles.eyebrow}>How it works</span>
          <RevealHeading className={styles.headline}>
            <span className={styles.hlConnect}>Connect.</span>{' '}
            <span className={styles.hlGrow}>Grow.</span>{' '}
            <span className={styles.hlRepeat}>Repeat.</span>
          </RevealHeading>
          <p className={styles.sub}>
            Build meaningful connections, turn relationships into opportunities, and grow your network continuously with KnowConnections.
          </p>
        </div>

        {/* Sticky-stacking cards */}
        <div className={styles.steps}>
          {steps.map((step, i) => (
            <div
              key={step.num}
              className={styles.stepWrap}
              style={{ top: `${NAVBAR + i * PEEK}px` }}
            >
              <StepCard step={step} index={i} />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
