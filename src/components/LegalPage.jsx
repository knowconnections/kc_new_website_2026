import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import styles from './LegalPage.module.css';
import SEO from './SEO';

export default function LegalPage({ title, subtitle, sections, seo }) {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className={styles.page}>
      {seo && <SEO {...seo} />}
      <header className={styles.hero}>
        <div className={styles.heroBg} />
        <div className={styles.heroInner}>
          <div className={styles.breadcrumb}>
            <Link to="/">Home</Link> <span>/</span> <span>{title}</span>
          </div>
          <h1 className={styles.heroTitle}>{title}</h1>
          {subtitle && <p className={styles.heroSub}>{subtitle}</p>}
        </div>
      </header>

      <div className={styles.layout}>
        <article className={styles.content}>
          {sections.map((sec, i) => (
            <section key={i} className={styles.section}>
              {sec.heading && <h2 className={styles.h2}>{sec.heading}</h2>}
              {sec.intro && <p className={styles.p}>{sec.intro}</p>}
              {sec.paragraphs?.map((p, j) => <p key={j} className={styles.p}>{p}</p>)}
              {sec.bullets && (
                <ul className={styles.list}>
                  {sec.bullets.map((b, j) => (
                    <li key={j}>{typeof b === 'string' ? b : <><strong>{b.bold}</strong>{b.text ? ' — ' + b.text : ''}</>}</li>
                  ))}
                </ul>
              )}
              {sec.subsections?.map((sub, j) => (
                <div key={j} className={styles.subsection}>
                  <h3 className={styles.h3}>{sub.heading}</h3>
                  {sub.paragraphs?.map((p, k) => <p key={k} className={styles.p}>{p}</p>)}
                  {sub.bullets && (
                    <ul className={styles.list}>
                      {sub.bullets.map((b, k) => (
                        <li key={k}>{typeof b === 'string' ? b : <><strong>{b.bold}</strong>{b.text ? ' — ' + b.text : ''}</>}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
              {sec.contact && (
                <div className={styles.contactBlock}>
                  {sec.contact.email && <p className={styles.contactItem}><strong>Email:</strong> <a href={`mailto:${sec.contact.email}`}>{sec.contact.email}</a></p>}
                  {sec.contact.phone && <p className={styles.contactItem}><strong>Phone:</strong> <a href={`tel:${sec.contact.phone}`}>{sec.contact.phone}</a></p>}
                  {sec.contact.address && <p className={styles.contactItem}><strong>Address:</strong> {sec.contact.address}</p>}
                </div>
              )}
            </section>
          ))}
        </article>

        <aside className={styles.sidebar}>
          <div className={styles.sideCard}>
            <p className={styles.sideLabel}>Try KnowConnections</p>
            <p className={styles.sideDesc}>One app for every business connection — digital cards, AI follow-ups, and smart networking.</p>
            <a href="https://play.google.com/store/apps/details?id=apps.knowconnections.com&hl=en&pli=1" target="_blank" rel="noopener noreferrer" className={styles.sideCta}>Download Free</a>
          </div>
          <div className={styles.sideLinks}>
            <p className={styles.sideLinkTitle}>Legal</p>
            <Link to="/terms" className={styles.sideLink}>Terms & Conditions</Link>
            <Link to="/privacy" className={styles.sideLink}>Privacy Policy</Link>
            <Link to="/cancellation-refund" className={styles.sideLink}>Cancellation & Refund</Link>
            <Link to="/shipping-delivery" className={styles.sideLink}>Shipping & Delivery</Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
