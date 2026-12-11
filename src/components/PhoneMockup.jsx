import styles from './PhoneMockup.module.css';

const connections = [
  { initials: 'AK', name: 'Aisha Khan', role: 'Product Lead · Stripe', color: '#e879f9', match: 96 },
  { initials: 'MS', name: 'Marco Silva', role: 'Eng Director · Figma', color: '#38bdf8', match: 91 },
  { initials: 'YL', name: 'Yuna Lee', role: 'VC Partner · a16z', color: '#34d399', match: 88 },
];

export default function PhoneMockup() {
  return (
    <div className={styles.phone}>
      <div className={styles.notch} />
      <div className={styles.screen}>
        <div className={styles.statusBar}>
          <span>9:41</span>
          <span className={styles.icons}>
            <svg width="14" height="10" viewBox="0 0 14 10" fill="currentColor"><rect x="0" y="4" width="2" height="6" rx="1"/><rect x="3" y="2" width="2" height="8" rx="1"/><rect x="6" y="0" width="2" height="10" rx="1"/><rect x="9" y="1" width="2" height="9" rx="1" opacity=".3"/><rect x="12" y="2" width="2" height="8" rx="1" opacity=".3"/></svg>
            <svg width="15" height="10" viewBox="0 0 24 16" fill="none" stroke="currentColor" strokeWidth="2"><rect x="0" y="0" width="21" height="14" rx="3"/><path d="M21 4h2a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1h-2"/><rect x="1" y="1" width="19" height="12" rx="2" fill="currentColor" opacity=".3"/></svg>
          </span>
        </div>

        <div className={styles.appHeader}>
          <div>
            <p className={styles.greeting}>Good morning, Jordan</p>
            <h3 className={styles.appTitle}>Your Connections</h3>
          </div>
          <div className={styles.bell}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
            <span className={styles.bellDot} />
          </div>
        </div>

        <div className={styles.searchBar}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
          Search connections…
        </div>

        <div className={styles.section}>
          <div className={styles.sectionHeader}>
            <span>Suggested for you</span>
            <span className={styles.seeAll}>See all</span>
          </div>
          <div className={styles.cards}>
            {connections.map(c => (
              <div key={c.name} className={styles.card}>
                <div className={styles.cardAvatar} style={{ background: c.color }}>
                  {c.initials}
                </div>
                <div className={styles.cardInfo}>
                  <p className={styles.cardName}>{c.name}</p>
                  <p className={styles.cardRole}>{c.role}</p>
                </div>
                <div className={styles.matchBadge}>{c.match}%</div>
                <button className={styles.connectBtn}>Connect</button>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.section}>
          <div className={styles.sectionHeader}>
            <span>Activity</span>
          </div>
          <div className={styles.activity}>
            <div className={styles.activityItem}>
              <span className={styles.activityDot} style={{ background: '#e879f9' }} />
              <span className={styles.activityText}><strong>Aisha</strong> accepted your request</span>
              <span className={styles.activityTime}>2m</span>
            </div>
            <div className={styles.activityItem}>
              <span className={styles.activityDot} style={{ background: '#38bdf8' }} />
              <span className={styles.activityText}><strong>3 new</strong> matches today</span>
              <span className={styles.activityTime}>1h</span>
            </div>
          </div>
        </div>

        <div className={styles.tabBar}>
          {[
            { icon: 'M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z', label: 'Home', active: true },
            { icon: 'M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm14 8v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75', label: 'Network' },
            { icon: 'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z', label: 'Messages' },
            { icon: 'M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z', label: 'Profile' },
          ].map(({ icon, label, active }) => (
            <button key={label} className={`${styles.tab} ${active ? styles.tabActive : ''}`}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d={icon}/>
              </svg>
              <span>{label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
