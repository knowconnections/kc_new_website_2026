import { useInView } from '../hooks/useInView';
import styles from './BetterThan.module.css';
import RevealHeading from './RevealHeading';

const rows = [
  { kc: { label: 'Instant Sharing',        desc: 'Share in one tap via NFC, QR or link' },
    paper: { label: 'Hard to Share',         desc: 'Give physically, easy to lose' } },
  { kc: { label: 'Always Remembered',       desc: 'Details, notes & context saved forever' },
    paper: { label: 'Easily Forgotten',      desc: 'No context remembered' } },
  { kc: { label: 'Auto Follow-ups',          desc: 'Smart reminders on time' },
    paper: { label: 'No Follow-ups',          desc: 'Manual follow-ups, mostly missed' } },
  { kc: { label: 'All-in-One Contact Hub',   desc: 'Organized, searchable, always updated' },
    paper: { label: 'Scattered Contacts',     desc: 'Cards lost, data not organized' } },
  { kc: { label: 'No Reprints. No Waste',    desc: 'Eco-friendly & cost effective' },
    paper: { label: 'Costly & Wasteful',      desc: 'Reprints, paper cost & environment impact' } },
  { kc: { label: 'Track & Measure',          desc: 'Know who viewed, connected & engaged' },
    paper: { label: 'No Tracking',            desc: 'No idea who remembered your card' } },
  { kc: { label: 'Stronger Relationships',   desc: 'Add notes, tags & meeting history' },
    paper: { label: 'Weak Relationships',     desc: 'No notes, no history, no context' } },
];

const CheckIcon = () => (
  <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
    <circle cx="11" cy="11" r="11" fill="#22c55e" opacity="0.18"/>
    <circle cx="11" cy="11" r="7" fill="#22c55e" opacity="0.12"/>
    <path d="M6.5 11.5l3.2 3.2 6-6.5" stroke="#22c55e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const CrossIcon = () => (
  <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
    <circle cx="11" cy="11" r="11" fill="#ef4444" opacity="0.1"/>
    <path d="M7.5 7.5l7 7M14.5 7.5l-7 7" stroke="#ef4444" strokeWidth="1.8" strokeLinecap="round" opacity="0.6"/>
  </svg>
);

export default function BetterThan() {
  const [hRef, hVisible] = useInView(0.08);
  const [gridRef, gridVisible] = useInView(0.05);

  return (
    <section className={styles.section}>
      <div className={styles.aurora} aria-hidden />
      <div className={styles.dotGrid} aria-hidden />

      <div ref={hRef} className={`${styles.header} reveal ${hVisible ? 'in-view' : ''}`}>
        <p className={styles.eyebrow}>Why KC Wins</p>
        <RevealHeading className={styles.title}>
          Why Know Connections Is Better<br />
          <span className={styles.titleAccent}>Than Traditional Business Cards</span>
        </RevealHeading>
        <p className={styles.sub}>
          A modern contact experience built for instant sharing, context, reminders, analytics, and lasting professional relationships.
        </p>
      </div>

      <div
        ref={gridRef}
        className={`${styles.grid} reveal ${gridVisible ? 'in-view' : ''}`}
      >
        {/* KC Column */}
        <div className={styles.kcCard}>
          <div className={styles.kcHeader}>
            <div className={styles.kcBadge}>K</div>
            <div className={styles.kcTitles}>
              <p className={styles.kcName}>Know Connections</p>
              <p className={styles.kcSub}>Smart Digital Cards</p>
            </div>
            <span className={styles.winnerBadge}>⭐ Recommended</span>
          </div>
          <ul className={styles.list}>
            {rows.map((row, i) => (
              <li
                key={i}
                className={styles.kcRow}
                style={{ transitionDelay: gridVisible ? `${i * 60}ms` : '0ms' }}
              >
                <div className={styles.iconWrap}><CheckIcon /></div>
                <div>
                  <p className={styles.rowLabel}>{row.kc.label}</p>
                  <p className={styles.rowDescKc}>{row.kc.desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* VS column */}
        <div className={styles.vsCol}>
          <div className={styles.vsBadge}>VS</div>
          <div className={styles.vsLine} />
        </div>

        {/* Paper Column */}
        <div className={styles.paperCard}>
          <div className={styles.paperHeader}>
            <div className={styles.paperIcon}>📄</div>
            <div>
              <p className={styles.paperName}>Paper Cards</p>
              <p className={styles.paperSub}>Traditional Method</p>
            </div>
          </div>
          <ul className={styles.list}>
            {rows.map((row, i) => (
              <li
                key={i}
                className={styles.paperRow}
                style={{ transitionDelay: gridVisible ? `${i * 60}ms` : '0ms' }}
              >
                <div className={styles.iconWrap}><CrossIcon /></div>
                <div>
                  <p className={styles.rowLabelMuted}>{row.paper.label}</p>
                  <p className={styles.rowDesc}>{row.paper.desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
