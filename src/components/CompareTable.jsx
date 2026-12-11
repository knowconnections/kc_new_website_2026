import { useState, useEffect } from 'react';
import { useInView } from '../hooks/useInView';
import styles from './CompareTable.module.css';
import RevealHeading from './RevealHeading';

const PLAN_API = 'https://api.knowconnections.com/api/v1/subscription-plan';

function formatPrice(raw) {
  const n = Number(raw);
  return n === 0 ? 'Free' : '₹' + n.toLocaleString('en-IN');
}

const Check = () => (
  <svg className={styles.iconCheck} viewBox="0 0 20 20" fill="none">
    <circle cx="10" cy="10" r="10" fill="currentColor" opacity="0.12"/>
    <path d="M5.5 10.5l3 3 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const Cross = () => (
  <svg className={styles.iconCross} viewBox="0 0 20 20" fill="none">
    <circle cx="10" cy="10" r="10" fill="currentColor" opacity="0.1"/>
    <path d="M7 7l6 6M13 7l-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
  </svg>
);

const ChevronIcon = ({ open }) => (
  <svg className={`${styles.chevron} ${open ? styles.chevronOpen : ''}`} viewBox="0 0 20 20" fill="none">
    <path d="M5 7.5l5 5 5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const groups = [
  {
    label: 'Core Features',
    icon: '◈',
    summary: '9 features · both plans',
    defaultOpen: true,
    rows: [
      { feature: 'Digital Business Profile',      ind: true,              ent: true },
      { feature: 'NFC Card (Tap & Share)',         ind: true,              ent: true },
      { feature: 'Digital Business Card',          ind: true,              ent: true },
      { feature: 'AI Card Scanner',                ind: true,              ent: true },
      { feature: 'Messages (Enterprise Chat)',     ind: true,              ent: true },
      { feature: 'Rich Contacts (50+ filters)',    ind: 'Personal',        ent: 'Team + Shared' },
      { feature: 'Contact Sharing',               ind: 'Personal',        ent: 'Across team' },
      { feature: 'Contact Notes',                 ind: true,              ent: true },
      { feature: 'Mini Website',                  ind: true,              ent: true },
    ],
  },
  {
    label: 'AI & Automation',
    icon: '◆',
    summary: '4 features · both plans',
    defaultOpen: false,
    rows: [
      { feature: 'Ask AI Assistant',              ind: true,              ent: true,  tag: 'Flagship' },
      { feature: 'AI Follow-up Suggestions',      ind: true,              ent: true },
      { feature: 'Contact Enrichment',            ind: 'Basic',           ent: 'Advanced' },
      { feature: 'Smart Dialer (KC Dialpad)',      ind: true,              ent: true },
    ],
  },
  {
    label: 'Scheduling',
    icon: '◉',
    summary: '4 features · both plans',
    defaultOpen: false,
    rows: [
      { feature: 'Calendar',                      ind: true,              ent: true },
      { feature: 'Book Appointment',              ind: true,              ent: true },
      { feature: 'Meeting Schedule',              ind: 'Personal',        ent: 'Team-wide' },
      { feature: 'Meeting Management',            ind: 'Personal',        ent: 'Team-wide' },
    ],
  },
  {
    label: 'Sales & Pipeline',
    icon: '◎',
    summary: '3 features · both plans',
    defaultOpen: false,
    rows: [
      { feature: 'Leads Management (CRM)',        ind: true,              ent: true },
      { feature: 'Enquiries Inbox',               ind: true,              ent: true },
      { feature: 'Contact Analytics',             ind: 'Personal',        ent: 'Team visibility' },
    ],
  },
  {
    label: 'Analytics & Reports',
    icon: '◐',
    summary: '4 features · Enterprise upgraded',
    defaultOpen: false,
    rows: [
      { feature: 'Analytics Dashboard',           ind: 'Personal',        ent: 'Full team' },
      { feature: 'Activity Reports',              ind: 'Personal',        ent: 'Team + Export' },
      { feature: 'Team Performance Monitoring',   ind: false,             ent: true },
      { feature: 'Advanced Reports & Cohort',     ind: false,             ent: true },
    ],
  },
  {
    label: 'Enterprise Tools',
    icon: '◑',
    summary: '10 features · Enterprise only',
    defaultOpen: false,
    rows: [
      { feature: 'Multiple User Management',      ind: false,             ent: true },
      { feature: 'Location Tracking',             ind: false,             ent: true },
      { feature: 'Client Visit Tracking',         ind: false,             ent: true },
      { feature: 'Activity Monitoring',           ind: false,             ent: true },
      { feature: 'Employee Exit Data Protection', ind: false,             ent: true },
      { feature: 'Web KC (Browser App)',          ind: true,              ent: true },
      { feature: 'Bulk Export (CSV / Excel)',     ind: true,              ent: true },
      { feature: 'CRM Integrations (40+)',        ind: true,              ent: true },
      { feature: 'Team Dashboard',               ind: false,             ent: true },
      { feature: 'SSO & Role-Based Access',       ind: false,             ent: true },
    ],
  },
];

function Cell({ value }) {
  if (value === true)  return <Check />;
  if (value === false) return <Cross />;
  return <span className={styles.cellText}>{value}</span>;
}

function Group({ group, index }) {
  const [open, setOpen] = useState(group.defaultOpen);
  const [ref, visible] = useInView(0.08);

  return (
    <div
      ref={ref}
      className={`${styles.groupCard} reveal ${visible ? 'in-view' : ''}`}
      style={{ transitionDelay: `${index * 80}ms` }}
    >
      {/* Accordion header */}
      <button className={`${styles.groupHeader} ${open ? styles.groupHeaderOpen : ''}`} onClick={() => setOpen(o => !o)}>
        <div className={styles.groupLeft}>
          <span className={styles.groupIcon}>{group.icon}</span>
          <span className={styles.groupLabel}>{group.label}</span>
          <span className={styles.groupSummary}>{group.summary}</span>
        </div>
        <div className={styles.groupMini}>
          <div className={styles.miniCell}>Ind</div>
          <div className={styles.miniCell}>Ent</div>
          <ChevronIcon open={open} />
        </div>
      </button>

      {/* Rows — animated height */}
      <div className={`${styles.groupBody} ${open ? styles.groupBodyOpen : ''}`}>
        <div className={styles.groupRows}>
          {/* Sub-header */}
          <div className={styles.subHeader}>
            <div className={styles.subFeat} />
            <div className={styles.subCol}>Individual</div>
            <div className={`${styles.subCol} ${styles.subColEnt}`}>Enterprise</div>
          </div>
          {group.rows.map((row, i) => (
            <div key={row.feature} className={`${styles.row} ${i % 2 === 0 ? styles.rowAlt : ''}`}>
              <div className={styles.feat}>
                {row.feature}
                {row.tag && <span className={styles.rowTag}>{row.tag}</span>}
              </div>
              <div className={styles.cellInd}><Cell value={row.ind} /></div>
              <div className={styles.cellEnt}><Cell value={row.ent} /></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function CompareTable() {
  const [hRef, hVisible] = useInView(0.1);
  const [prices, setPrices] = useState({ ind: null, ent: null });

  useEffect(() => {
    fetch(PLAN_API)
      .then(r => r.json())
      .then(data => {
        const active = (data.SubscriptionPlans ?? []).filter(p => p.status === 'active');
        const ind = active.find(p => p.type === 'Individual');
        const ent = active.find(p => p.type === 'Enterprise');
        setPrices({
          ind: ind ? formatPrice(ind.price?.$numberDecimal ?? ind.price) : '₹2,500',
          ent: ent ? formatPrice(ent.price?.$numberDecimal ?? ent.price) : '₹10,500',
        });
      })
      .catch(() => {});
  }, []);

  return (
    <section className={styles.section}>
      <div className={styles.bgGlow} aria-hidden />

      <div ref={hRef} className={`${styles.header} reveal ${hVisible ? 'in-view' : ''}`}>
        <p className={styles.eyebrow}>Compare Plans</p>
        <RevealHeading className={styles.title}>Individual <span className={styles.vs}>vs</span> Enterprise</RevealHeading>
        <p className={styles.sub}>Everything you need as a professional — plus powerful team tools when you scale.</p>
      </div>

      <div className={styles.tableWrap}>
        {/* Plan headers */}
        <div className={styles.colHeader}>
          <div className={styles.colFeature}>
            <p className={styles.forTitle}>Who is this for?</p>
            <div className={styles.forCard}>
              <span className={styles.forPlan}>Individual</span>
              <p className={styles.forDesc}>Solo sales reps, founders, consultants. One user. Personal network and pipeline.</p>
            </div>
            <div className={styles.forCard}>
              <span className={styles.forPlan}>Enterprise</span>
              <p className={styles.forDesc}>Sales teams, managers, business owners. Multi-user with shared contacts, activity monitoring, and team analytics.</p>
            </div>
          </div>
          <div className={styles.colInd}>
            <p className={styles.planName}>Individual</p>
            <p className={styles.planPrice}>{prices.ind ?? '…'}</p>
            <p className={styles.planPriceSub}>per year</p>
            <a href="#download" className={styles.planBtn}>Get Started</a>
          </div>
          <div className={styles.colEnt}>
            <span className={styles.popularBadge}>Most Popular</span>
            <p className={styles.planName}>Enterprise</p>
            <p className={styles.planPrice}>{prices.ent ?? '…'}</p>
            <p className={styles.planPriceSub}>per year</p>
            <a href="#download" className={styles.planBtnEnt}>Contact Sales</a>
          </div>
        </div>

        {/* Collapsible group cards */}
        <div className={styles.groupList}>
          {groups.map((g, i) => <Group key={g.label} group={g} index={i} />)}
        </div>
      </div>
    </section>
  );
}
