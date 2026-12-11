import { useState, useRef, useCallback, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { useInView } from '../hooks/useInView';
import styles from './CardPreview.module.css';
import RevealHeading from './RevealHeading';

const COLOR_PALETTE = [
  { label: 'Ocean Blue',   value: '#4a63a0' },
  { label: 'Midnight',     value: '#1e3a5f' },
  { label: 'Charcoal',     value: '#1f2937' },
  { label: 'Violet',       value: '#6d28d9' },
  { label: 'Indigo',       value: '#4338ca' },
  { label: 'Emerald',      value: '#065f46' },
  { label: 'Teal',         value: '#0f766e' },
  { label: 'Rose',         value: '#9f1239' },
  { label: 'Slate',        value: '#334155' },
  { label: 'Gradient Blue', value: 'linear-gradient(135deg,#1e3a5f 0%,#4a63a0 100%)' },
  { label: 'Gradient Violet', value: 'linear-gradient(135deg,#4338ca 0%,#7c3aed 100%)' },
  { label: 'Gradient Dark', value: 'linear-gradient(135deg,#1f2937 0%,#374151 100%)' },
];

const FIELDS = [
  { key: 'name',    label: 'Full Name',     placeholder: 'Kaisher Yezdany',  type: 'text'  },
  { key: 'company', label: 'Company',       placeholder: 'KnowConnections',  type: 'text'  },
  { key: 'title',   label: 'Job Title',     placeholder: 'CTO',              type: 'text'  },
  { key: 'phone1',  label: 'Primary Phone', placeholder: '+91 70614 09421',  type: 'tel'   },
  { key: 'phone2',  label: 'Second Phone',  placeholder: '+91 89832 01474',  type: 'tel'   },
  { key: 'email',   label: 'Email',         placeholder: 'you@company.com',  type: 'email' },
];

const STEPS = ['Identity', 'Company', 'Contact'];

/* ── Icons ── */
const PhoneIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
    <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
  </svg>
);
const MailIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
    <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
  </svg>
);
const WaIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="rgba(255,255,255,0.9)">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
    <path d="M12 0C5.373 0 0 5.373 0 12c0 2.625.846 5.059 2.284 7.034L.787 23.46l4.552-1.457A11.945 11.945 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 01-5.273-1.527l-.379-.225-3.927 1.03.998-3.831-.247-.394A9.818 9.818 0 012.182 12C2.182 6.566 6.566 2.182 12 2.182S21.818 6.566 21.818 12 17.434 21.818 12 21.818z"/>
  </svg>
);
const IgIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="rgba(255,255,255,0.9)">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
  </svg>
);
const LiIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="rgba(255,255,255,0.9)">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);

/* ── Default logo placeholder ── */
function DefaultLogo() {
  return (
    <svg width="52" height="52" viewBox="0 0 52 52" fill="none">
      <rect width="52" height="52" rx="4" fill="white"/>
      <text x="5" y="36" fontSize="28" fontWeight="900" fill="#4a63a0" fontFamily="Arial,sans-serif">K</text>
      <rect x="30" y="10" width="3" height="14" rx="1.5" fill="#4a63a0" opacity="0.6"/>
      <rect x="36" y="16" width="10" height="3" rx="1.5" fill="#4a63a0" opacity="0.6"/>
      <circle cx="46" cy="17.5" r="3" fill="#4a63a0" opacity="0.6"/>
      <rect x="30" y="28" width="3" height="14" rx="1.5" fill="#4a63a0" opacity="0.4"/>
      <rect x="36" y="34" width="10" height="3" rx="1.5" fill="#4a63a0" opacity="0.4"/>
      <circle cx="46" cy="35.5" r="3" fill="#4a63a0" opacity="0.4"/>
    </svg>
  );
}

/* ── Digital card (reused for inline + modal) ── */
function DigitalCard({ data, logo, large, cardColor }) {
  const hasAny = Object.values(data).some(Boolean) || !!logo;
  const bg = cardColor || '#4a63a0';
  const isGradient = bg.startsWith('linear-gradient');
  const solidColor = isGradient ? '#4a63a0' : bg;
  const cardStyle = {
    background: bg,
    boxShadow: `0 20px 60px ${solidColor}66, 0 8px 24px rgba(0,0,0,0.18)`,
  };
  return (
    <div className={`${styles.card} ${hasAny ? styles.cardActive : ''} ${large ? styles.cardLarge : ''}`} style={cardStyle}>
      <div className={styles.cardUpper}>
        {/* Logo circle */}
        <div className={styles.cardLogo}>
          {logo
            ? <img src={logo} alt="logo" className={styles.logoImg} />
            : <DefaultLogo />}
        </div>

        {/* Right column */}
        <div className={styles.cardRight}>
          <div className={styles.cardSocialRow}>
            <span className={styles.cardSocialIcon}><WaIcon /></span>
            <span className={styles.cardSocialIcon}><IgIcon /></span>
            <span className={styles.cardSocialIcon}><LiIcon /></span>
            <div className={styles.primaryBadge}>
              PRIMARY <span className={styles.primaryArrow}>▾</span>
              <InfoTip text="If you have multiple cards for a company, you can select one as the Primary Card using the Primary tag. Only the selected card will be shared." />
            </div>
          </div>
          <div className={styles.cardCompanyName}>
            {data.company || <span className={styles.cardPlaceholder}>Your Company</span>}
          </div>
          <div className={styles.cardJobTitle}>
            {data.title || <span className={styles.cardPlaceholder}>Job Title</span>}
          </div>
        </div>
      </div>

      <div className={styles.cardDivider} />

      <div className={styles.cardName}>
        {data.name || <span className={styles.cardPlaceholder}>Your Full Name</span>}
      </div>
      <div className={styles.cardPhonesRow}>
        <span className={styles.cardContact}><PhoneIcon />{data.phone1 || '0000000000'}</span>
        <span className={styles.cardContact}><PhoneIcon />{data.phone2 || '0000000000'}</span>
      </div>
      <div className={styles.cardContact} style={{ marginTop: '0.3rem' }}>
        <MailIcon />
        {data.email || <span className={styles.cardPlaceholder}>you@company.com</span>}
      </div>
    </div>
  );
}

/* ── Plant growth visual ── */
function PlantGrowth({ pct }) {
  if (pct === 0) {
    return (
      <div className={styles.plantWrap}>
        <img src="/seed.png" alt="Start filling your card" className={styles.seedImg} />
        <span className={styles.plantTitle}>Your card is a seed!</span>
        <span className={styles.plantCaption}>Fill in your details to watch it grow 🌱</span>
      </div>
    );
  }

  const stage = pct <= 16 ? 1 : pct <= 33 ? 2 : pct <= 50 ? 3 : pct <= 66 ? 4 : pct <= 83 ? 5 : 6;

  return (
    <div className={styles.plantWrap}>
      <svg viewBox="0 0 120 140" className={styles.treeSvg} xmlns="http://www.w3.org/2000/svg">
        {/* Ground */}
        <ellipse cx="60" cy="135" rx="30" ry="5" fill="rgba(124,152,245,0.15)" />

        {/* Trunk */}
        <rect x="56" y={140 - (stage * 14 + 10)} width="8" height={stage * 14 + 10} rx="4" fill="#92400e" />

        {/* Stage 1: tiny sprout leaves */}
        {stage >= 1 && (
          <ellipse cx="60" cy={140 - (stage * 14 + 14)} rx="10" ry="7" fill="#16a34a" className={styles.treeLeaf} style={{ '--d': '0s' }} />
        )}

        {/* Stage 2: first side branches */}
        {stage >= 2 && (
          <>
            <line x1="60" y1="110" x2="40" y2="98" stroke="#92400e" strokeWidth="4" strokeLinecap="round" />
            <ellipse cx="37" cy="94" rx="10" ry="7" fill="#16a34a" className={styles.treeLeaf} style={{ '--d': '0.1s' }} />
          </>
        )}

        {/* Stage 3: right branch */}
        {stage >= 3 && (
          <>
            <line x1="60" y1="100" x2="82" y2="88" stroke="#92400e" strokeWidth="4" strokeLinecap="round" />
            <ellipse cx="85" cy="84" rx="10" ry="7" fill="#22c55e" className={styles.treeLeaf} style={{ '--d': '0.15s' }} />
          </>
        )}

        {/* Stage 4: more foliage */}
        {stage >= 4 && (
          <>
            <ellipse cx="50" cy="78" rx="13" ry="10" fill="#16a34a" className={styles.treeLeaf} style={{ '--d': '0.2s' }} />
            <ellipse cx="72" cy="74" rx="13" ry="10" fill="#15803d" className={styles.treeLeaf} style={{ '--d': '0.25s' }} />
          </>
        )}

        {/* Stage 5: canopy filling out */}
        {stage >= 5 && (
          <>
            <circle cx="60" cy="62" r="18" fill="#16a34a" className={styles.treeLeaf} style={{ '--d': '0.3s' }} />
            <circle cx="42" cy="68" r="13" fill="#15803d" className={styles.treeLeaf} style={{ '--d': '0.35s' }} />
            <circle cx="78" cy="68" r="13" fill="#22c55e" className={styles.treeLeaf} style={{ '--d': '0.35s' }} />
          </>
        )}

        {/* Stage 6: full lush tree */}
        {stage >= 6 && (
          <>
            <circle cx="60" cy="50" r="22" fill="#16a34a" className={styles.treeLeaf} style={{ '--d': '0.4s' }} />
            <circle cx="38" cy="58" r="16" fill="#15803d" className={styles.treeLeaf} style={{ '--d': '0.45s' }} />
            <circle cx="82" cy="58" r="16" fill="#22c55e" className={styles.treeLeaf} style={{ '--d': '0.45s' }} />
            {/* Little fruit dots */}
            <circle cx="52" cy="46" r="4" fill="#ef4444" className={styles.treeLeaf} style={{ '--d': '0.55s' }} />
            <circle cx="68" cy="52" r="4" fill="#ef4444" className={styles.treeLeaf} style={{ '--d': '0.6s' }} />
            <circle cx="60" cy="38" r="3.5" fill="#f97316" className={styles.treeLeaf} style={{ '--d': '0.65s' }} />
          </>
        )}
      </svg>
      <span className={styles.plantTitle}>
        {pct < 100 ? 'Growing…' : '🎉 Fully grown!'}
      </span>
      <span className={styles.plantCaption}>
        {pct < 100 ? `${pct}% complete — keep going!` : 'Your card is ready to share!'}
      </span>
    </div>
  );
}

/* ── Progress bar ── */
function ProgressBar({ filled, total }) {
  const pct = Math.round((filled / total) * 100);
  return (
    <div className={styles.progressWrap}>
      <div className={styles.progressHeader}>
        <span className={styles.progressLabel}>Card completion</span>
        <span className={styles.progressPct}>{pct}%</span>
      </div>
      <div className={styles.progressTrack}>
        <div className={styles.progressFill} style={{ width: `${pct}%` }} />
      </div>
      <div className={styles.progressSteps}>
        {STEPS.map((s, i) => {
          const done = filled >= (i + 1) * 2;
          return (
            <div key={s} className={`${styles.stepDot} ${done ? styles.stepDone : ''}`}>
              <span className={styles.stepCircle}>{done ? '✓' : i + 1}</span>
              <span className={styles.stepLabel}>{s}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ── Full-screen preview modal ── */
function PreviewModal({ data, logo, cardColor, onClose }) {
  return (
    <div className={styles.modalBackdrop} onClick={onClose}>
      <div className={styles.modalBox} onClick={e => e.stopPropagation()}>
        <button className={styles.modalClose} onClick={onClose} aria-label="Close">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        </button>
        <p className={styles.modalLabel}>
          <span className={styles.cardLabelDot} style={{ display: 'inline-block', marginRight: '0.4rem' }} />
          Your KC Digital Card
        </p>
        <DigitalCard data={data} logo={logo} cardColor={cardColor} large />
        <p className={styles.modalSub}>This is exactly how your card appears to contacts in the KC app.</p>
        <a href="#download" className={styles.modalCta} onClick={onClose}>
          Download KC to share this card →
        </a>
      </div>
    </div>
  );
}

/* ── Info tip button ── */
function InfoTip({ text }) {
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState({ top: 0, left: 0 });
  const btnRef = useRef(null);
  const wrapRef = useRef(null);

  const calcPos = () => {
    const r = btnRef.current?.getBoundingClientRect();
    if (!r) return;
    setPos({ top: r.bottom + 8, left: Math.min(r.right - 240, window.innerWidth - 248) });
  };

  useEffect(() => {
    if (!open) return;
    const handler = (e) => { if (!wrapRef.current?.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [open]);

  return (
    <span ref={wrapRef} className={styles.infoTipWrap}>
      <button
        ref={btnRef}
        className={styles.infoBtn}
        aria-label="More information"
        onClick={(e) => { e.stopPropagation(); calcPos(); setOpen(o => !o); }}
        type="button"
      >
        i
      </button>
      {open && createPortal(
        <span
          className={styles.infoPopover}
          role="tooltip"
          style={{ top: pos.top, left: pos.left }}
        >
          {text}
        </span>,
        document.body
      )}
    </span>
  );
}

/* ── Main export ── */
export default function CardPreview() {
  const [ref, visible] = useInView(0.1);
  const [data, setData] = useState({ name: '', company: '', title: '', phone1: '', phone2: '', email: '' });
  const [focused, setFocused] = useState(null);
  const [done, setDone] = useState(false);
  const [logo, setLogo] = useState(null);
  const [logoName, setLogoName] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [cardColor, setCardColor] = useState(COLOR_PALETTE[0].value);
  const [hexInput, setHexInput] = useState('#4a63a0');
  const colorInputRef = useRef(null);

  const applyHex = (val) => {
    const clean = val.startsWith('#') ? val : `#${val}`;
    setHexInput(clean);
    if (/^#[0-9a-fA-F]{6}$/.test(clean)) setCardColor(clean);
  };
  const fileInputRef = useRef(null);

  const filled = FIELDS.filter(f => data[f.key]?.trim()).length;

  const handleChange = (key, val) => {
    const next = { ...data, [key]: val };
    setData(next);
    if (FIELDS.every(f => next[f.key]?.trim())) setDone(true);
  };

  const loadFile = useCallback((file) => {
    if (!file || !file.type.startsWith('image/')) return;
    const url = URL.createObjectURL(file);
    setLogo(url);
    setLogoName(file.name);
  }, []);

  const handleFileChange = (e) => loadFile(e.target.files[0]);

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    loadFile(e.dataTransfer.files[0]);
  };

  const removeLogo = () => {
    if (logo) URL.revokeObjectURL(logo);
    setLogo(null);
    setLogoName('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <section id="card-builder" className={styles.section}>
      <div className={styles.bgGlow1} aria-hidden="true" />
      <div className={styles.bgGlow2} aria-hidden="true" />

      <div className={styles.sectionHead}>
        <div className={styles.badge}>
          <span className={styles.badgeDot} />
          Digital Business Card
        </div>
        <RevealHeading className={styles.title}>
          Your card, <span className={styles.accent}>built in seconds</span>
        </RevealHeading>
        <p className={styles.sub}>
          Fill in your details, upload your logo, and watch your KC digital card come to life — the same card your contacts will tap to save instantly.
        </p>
      </div>

      <div ref={ref} className={`${styles.layout} reveal ${visible ? 'in-view' : ''}`}>

        {/* ── Left: form ── */}
        <div className={styles.formSide}>
          <ProgressBar filled={filled} total={FIELDS.length} />

          {/* Logo upload */}
          <div
            className={`${styles.logoUpload} ${isDragging ? styles.logoUploadDrag : ''} ${logo ? styles.logoUploadDone : ''}`}
            onDragOver={e => { e.preventDefault(); setIsDragging(true); }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
            onClick={() => !logo && fileInputRef.current?.click()}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className={styles.fileInputHidden}
              onChange={handleFileChange}
            />
            {logo ? (
              <div className={styles.logoPreviewRow}>
                <img src={logo} alt="logo" className={styles.logoThumb} />
                <div className={styles.logoMeta}>
                  <span className={styles.logoFileName}>{logoName}</span>
                  <span className={styles.logoFileOk}>✓ Logo uploaded</span>
                </div>
                <button className={styles.logoRemove} onClick={e => { e.stopPropagation(); removeLogo(); }} aria-label="Remove logo">✕</button>
              </div>
            ) : (
              <div className={styles.logoUploadEmpty}>
                <div className={styles.logoUploadIcon}>
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="3" width="18" height="18" rx="2"/>
                    <circle cx="8.5" cy="8.5" r="1.5"/>
                    <polyline points="21 15 16 10 5 21"/>
                  </svg>
                </div>
                <div className={styles.logoUploadText}>
                  <strong>Upload your logo</strong>
                  <span>PNG, JPG or SVG · drag & drop or click</span>
                </div>
              </div>
            )}
          </div>

          {/* Fields */}
          <div className={styles.fields}>
            {FIELDS.map((f, i) => {
              const isFilled = !!data[f.key]?.trim();
              return (
                <div
                  key={f.key}
                  className={`${styles.fieldRow} ${isFilled ? styles.fieldDone : ''} ${focused === f.key ? styles.fieldFocused : ''}`}
                  style={{ transitionDelay: `${i * 40}ms` }}
                >
                  <label className={styles.fieldLabel}>
                    {f.label}
                    {isFilled && <span className={styles.checkmark}>✓</span>}
                  </label>
                  <input
                    className={styles.fieldInput}
                    type={f.type}
                    placeholder={f.placeholder}
                    value={data[f.key]}
                    onChange={e => handleChange(f.key, e.target.value)}
                    onFocus={() => setFocused(f.key)}
                    onBlur={() => setFocused(null)}
                  />
                </div>
              );
            })}
          </div>

          {done && (
            <div className={styles.successBanner}>
              Your KC card is ready!
              <a href="#download" className={styles.successCta}>Get KC Free →</a>
            </div>
          )}
        </div>

        {/* ── Right: live card ── */}
        <div className={styles.cardSide}>
          <div className={styles.cardLabel}>
            <span className={styles.cardLabelDot} />
            Live Preview
          </div>

          <div className={styles.cardScene}>
            <DigitalCard data={data} logo={logo} cardColor={cardColor} />
          </div>

          {/* Plant growth */}
          <PlantGrowth pct={Math.round((filled / FIELDS.length) * 100)} />

          {/* Color picker */}
          <div className={styles.colorPickerWrap}>
            <span className={styles.colorPickerLabel}>Card Color</span>
            <div className={styles.colorSwatches}>
              {COLOR_PALETTE.map((c) => {
                const isActive = cardColor === c.value;
                return (
                  <button
                    key={c.value}
                    className={`${styles.colorSwatch} ${isActive ? styles.colorSwatchActive : ''}`}
                    style={{ background: c.value }}
                    onClick={() => { setCardColor(c.value); if (!c.value.startsWith('linear')) setHexInput(c.value); }}
                    title={c.label}
                    aria-label={c.label}
                    aria-pressed={isActive}
                  />
                );
              })}
            </div>

            {/* Custom color row */}
            <div className={styles.customColorRow}>
              <div className={styles.customColorSwatch} onClick={() => colorInputRef.current?.click()} title="Pick custom color">
                <div className={styles.customColorPreview} style={{ background: cardColor.startsWith('linear') ? cardColor : cardColor }} />
                <input
                  ref={colorInputRef}
                  type="color"
                  className={styles.colorNativeInput}
                  value={hexInput.startsWith('#') && /^#[0-9a-fA-F]{6}$/.test(hexInput) ? hexInput : '#4a63a0'}
                  onChange={e => applyHex(e.target.value)}
                />
              </div>
              <input
                className={styles.hexInput}
                type="text"
                maxLength={7}
                placeholder="#4a63a0"
                value={hexInput}
                onChange={e => applyHex(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && applyHex(hexInput)}
                spellCheck={false}
              />
            </div>
          </div>

          <p className={styles.cardHint}>
            {filled === 0 && !logo && 'Start typing or upload a logo →'}
            {(filled > 0 || logo) && filled < FIELDS.length && `${FIELDS.length - filled} field${FIELDS.length - filled !== 1 ? 's' : ''} left`}
            {filled === FIELDS.length && 'Card complete — tap to share!'}
          </p>

          {/* Preview button */}
          <button className={styles.previewBtn} onClick={() => setShowModal(true)}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
            Preview Full Card
          </button>

          {/* NFC tap */}
          <div className={styles.nfcHint}>
            <div className={styles.nfcRing} />
            <div className={`${styles.nfcRing} ${styles.nfcRing2}`} />
            <span className={styles.nfcText}>NFC Tap to Share</span>
          </div>
        </div>
      </div>

      {showModal && <PreviewModal data={data} logo={logo} cardColor={cardColor} onClose={() => setShowModal(false)} />}
    </section>
  );
}
