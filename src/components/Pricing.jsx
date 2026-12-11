import { useState } from 'react';
import styles from './Pricing.module.css';

const plans = [
  {
    name: 'Free',
    price: { monthly: 0, yearly: 0 },
    desc: 'For individuals exploring professional networking.',
    features: [
      '5 AI matches per week',
      'Basic profile',
      'Community access',
      'Event discovery',
    ],
    cta: 'Get started free',
    ghost: true,
  },
  {
    name: 'Pro',
    price: { monthly: 12, yearly: 9 },
    desc: 'For active professionals building their network intentionally.',
    features: [
      'Unlimited AI matches',
      'Warm intro flow',
      'Network health score',
      'Event intelligence',
      'Priority support',
      'Export your network',
    ],
    cta: 'Start 14-day trial',
    highlight: true,
    badge: 'Most popular',
  },
  {
    name: 'Team',
    price: { monthly: 49, yearly: 39 },
    desc: 'For teams of up to 20 who grow together.',
    features: [
      'Everything in Pro',
      'Team network graph',
      'Shared introductions',
      'Admin dashboard',
      'SSO & SCIM',
      'Dedicated CSM',
    ],
    cta: 'Talk to sales',
    ghost: true,
    perSeat: true,
  },
];

export default function Pricing() {
  const [yearly, setYearly] = useState(false);

  return (
    <section id="pricing" className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.header}>
          <p className={styles.eyebrow}>Pricing</p>
          <h2 className={styles.title}>Simple, transparent pricing</h2>
          <p className={styles.sub}>Cancel anytime. No credit card required for free plan.</p>
          <div className={styles.toggle}>
            <span className={!yearly ? styles.active : ''}>Monthly</span>
            <button
              className={styles.toggleSwitch}
              onClick={() => setYearly(v => !v)}
              aria-label="Toggle billing period"
            >
              <span className={`${styles.thumb} ${yearly ? styles.right : ''}`} />
            </button>
            <span className={yearly ? styles.active : ''}>
              Yearly <span className={styles.saveBadge}>Save 25%</span>
            </span>
          </div>
        </div>
        <div className={styles.grid}>
          {plans.map(p => (
            <div key={p.name} className={`${styles.card} ${p.highlight ? styles.highlight : ''}`}>
              {p.badge && <span className={styles.badge}>{p.badge}</span>}
              <div className={styles.planHeader}>
                <h3 className={styles.planName}>{p.name}</h3>
                <p className={styles.planDesc}>{p.desc}</p>
              </div>
              <div className={styles.price}>
                <span className={styles.dollar}>$</span>
                <span className={styles.amount}>
                  {yearly ? p.price.yearly : p.price.monthly}
                </span>
                <span className={styles.period}>
                  / mo{p.perSeat ? ' per seat' : ''}
                </span>
              </div>
              <ul className={styles.features}>
                {p.features.map(f => (
                  <li key={f} className={styles.feature}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href="#download"
                className={p.highlight ? styles.ctaPrimary : styles.ctaGhost}
              >
                {p.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
