import styles from './Features.module.css';

const features = [
  {
    icon: '🎯',
    title: 'AI-Powered Matching',
    desc: 'Our model analyzes your profile, goals, and past interactions to surface connections with real potential — not just mutual followers.',
    highlight: true,
  },
  {
    icon: '🔗',
    title: 'Warm Introductions',
    desc: 'See exactly who can introduce you to who. One tap sends a personalized note through a mutual connection.',
  },
  {
    icon: '📍',
    title: 'Event Intelligence',
    desc: 'Attending a conference? KnowConnect shows you who else is going and helps you schedule meetings before you land.',
  },
  {
    icon: '🔒',
    title: 'Privacy-First',
    desc: "You control what's visible and to whom. No cold messages from strangers unless you opt in.",
  },
  {
    icon: '📊',
    title: 'Network Health Score',
    desc: 'Track your network diversity, engagement depth, and coverage gaps with a clear weekly report.',
  },
  {
    icon: '⚡',
    title: 'Lightning Fast',
    desc: 'Built native for iOS and Android. Sub-100ms interactions. Works offline. Syncs instantly.',
  },
];

export default function Features() {
  return (
    <section id="features" className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.header}>
          <p className={styles.eyebrow}>Features</p>
          <h2 className={styles.title}>Everything your network needs</h2>
          <p className={styles.sub}>Networking tools built around how real relationships actually form.</p>
        </div>
        <div className={styles.grid}>
          {features.map(f => (
            <div key={f.title} className={`${styles.card} ${f.highlight ? styles.highlight : ''}`}>
              <span className={styles.icon}>{f.icon}</span>
              <h3 className={styles.cardTitle}>{f.title}</h3>
              <p className={styles.cardDesc}>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
