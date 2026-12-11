import { useInView } from '../hooks/useInView';
import styles from './WebKC.module.css';

const features = [
  { title: 'Bulk Export', desc: 'Export contacts, leads, and analytics to CSV or Excel with one click.' },
  { title: 'CRM Integrations', desc: 'Connect to Salesforce, HubSpot, Zoho, and 40+ CRM tools via native integrations.' },
  { title: 'Team Dashboard', desc: 'See your entire team\'s activity, pipeline, and performance in a single view.' },
  { title: 'Bulk Operations', desc: 'Tag, assign, move, or message hundreds of contacts or leads at once.' },
  { title: 'Advanced Reports', desc: 'Custom date-range reports, cohort analysis, and exportable dashboards.' },
  { title: 'Enterprise Security', desc: 'SSO, 2FA, role-based access control, and audit logs for your org.' },
];

const browserTabs = ['Dashboard', 'Leads Pipeline', 'Contacts', 'Analytics'];

export default function WebKC() {
  const [ref, visible] = useInView(0.1);
  const [hRef, hVisible] = useInView(0.1);

  return (
    <section id="web" className={styles.section}>
      <div
        ref={hRef}
        className={`${styles.header} reveal ${hVisible ? 'in-view' : ''}`}
      >
        <p className={styles.eyebrow}>Web KC</p>
        <h2 className={styles.title}>All 17 features on a bigger canvas</h2>
        <p className={styles.sub}>
          The full KnowConnect experience on your browser — plus web-only power tools built for teams and enterprises.
        </p>
      </div>

      <div
        ref={ref}
        className={`${styles.inner} reveal ${visible ? 'in-view' : ''}`}
      >
        {/* Browser mockup */}
        <div className={styles.browser}>
          <div className={styles.browserBar}>
            <div className={styles.dots}>
              <span style={{ background: '#ef4444' }} />
              <span style={{ background: '#f59e0b' }} />
              <span style={{ background: '#22c55e' }} />
            </div>
            <div className={styles.urlBar}>
              web.knowconnections.com
            </div>
          </div>

          <div className={styles.browserTabs}>
            {browserTabs.map((t, i) => (
              <div key={t} className={`${styles.bTab} ${i === 1 ? styles.bTabActive : ''}`}>{t}</div>
            ))}
          </div>

          <div className={styles.browserBody}>
            {/* Sidebar */}
            <div className={styles.sidebar}>
              {['Home', 'Team', 'Leads', 'Stats', 'Chat', 'Cal', 'Cfg'].map((label, i) => (
                <div key={i} className={`${styles.sideIcon} ${i === 2 ? styles.sideIconActive : ''}`}>{label[0]}</div>
              ))}
            </div>

            {/* Main content */}
            <div className={styles.main}>
              <div className={styles.mainHeader}>
                <h3 className={styles.mainTitle}>Leads Pipeline</h3>
                <div className={styles.mainActions}>
                  <div className={styles.pill}>Export CSV</div>
                  <div className={styles.pill}>+ Add Lead</div>
                </div>
              </div>

              {/* Kanban columns */}
              <div className={styles.kanban}>
                {[
                  { label: 'New', color: '#6366f1', count: 12, items: ['Aisha Khan', 'David Park'] },
                  { label: 'Qualified', color: '#f59e0b', count: 8, items: ['Marco Silva', 'Priya Rao'] },
                  { label: 'Proposal', color: '#0ea5e9', count: 5, items: ['Yuna Lee'] },
                  { label: 'Won', color: '#22c55e', count: 3, items: ['James O.'] },
                ].map(col => (
                  <div key={col.label} className={styles.kCol}>
                    <div className={styles.kHeader}>
                      <span className={styles.kDot} style={{ background: col.color }} />
                      <span className={styles.kLabel}>{col.label}</span>
                      <span className={styles.kCount}>{col.count}</span>
                    </div>
                    {col.items.map(name => (
                      <div key={name} className={styles.kCard}>
                        <div className={styles.kAvatar}>{name[0]}</div>
                        <div>
                          <div className={styles.kName}>{name}</div>
                          <div className={styles.kSub}>Hot lead</div>
                        </div>
                      </div>
                    ))}
                    <div className={styles.kAdd}>+ Add card</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Feature list */}
        <div className={styles.features}>
          <p className={styles.featLabel}>Web-exclusive power tools</p>
          <ul className={styles.featList}>
            {features.map(f => (
              <li key={f.title} className={styles.featItem}>
                <div>
                  <strong className={styles.featTitle}>{f.title}</strong>
                  <span className={styles.featDesc}>{f.desc}</span>
                </div>
              </li>
            ))}
          </ul>
          <a href="#download" className={styles.cta}>
            Open Web App
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3"/></svg>
          </a>
        </div>
      </div>
    </section>
  );
}
