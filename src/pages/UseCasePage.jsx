import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getUseCaseBySlug, usecases } from '../data/usecases';
import styles from './UseCasePage.module.css';
import SEO from '../components/SEO';

function Section({ section }) {
  if (section.type === 'callout') {
    return (
      <div className={styles.callout}>
        <p className={styles.calloutLabel}>{section.label}</p>
        {section.items.length === 1
          ? <p className={styles.calloutText}>{section.items[0]}</p>
          : <ul className={styles.calloutList}>{section.items.map((item, i) => <li key={i}>{item}</li>)}</ul>
        }
      </div>
    );
  }

  if (section.type === 'faq') {
    return <FaqBlock heading={section.heading} items={section.items} />;
  }

  return (
    <div className={styles.section}>
      {section.heading && <h2 className={styles.h2}>{section.heading}</h2>}
      {section.content?.map((p, i) => <p key={i} className={styles.p}>{p}</p>)}
      {section.bullets && (
        <ul className={styles.list}>
          {section.bullets.map((b, i) => (
            <li key={i}><strong>{b.bold}</strong>{b.text ? ' ' + b.text : ''}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

function FaqBlock({ heading, items }) {
  const [open, setOpen] = useState(null);
  return (
    <div className={styles.faqBlock}>
      <h2 className={styles.h2}>{heading}</h2>
      {items.map((item, i) => (
        <div key={i} className={`${styles.faqItem} ${open === i ? styles.faqOpen : ''}`} onClick={() => setOpen(open === i ? null : i)}>
          <div className={styles.faqRow}>
            <span className={styles.faqQ}>{item.q}</span>
            <span className={styles.faqToggle}>{open === i ? '−' : '+'}</span>
          </div>
          <div className={styles.faqAnswer}>
            <div className={styles.faqAnswerInner}>{item.a}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function UseCasePage() {
  const { slug } = useParams();
  const uc = getUseCaseBySlug(slug);

  useEffect(() => { window.scrollTo(0, 0); }, [slug]);

  if (!uc) {
    return (
      <div className={styles.notFound}>
        <h1>Use case not found</h1>
        <Link to="/use-cases" className={styles.backLink}>← Back to Use Cases</Link>
      </div>
    );
  }

  const currentIndex = usecases.findIndex(u => u.slug === slug);
  const prev = usecases[currentIndex - 1];
  const next = usecases[currentIndex + 1];
  const related = usecases.filter(u => u.slug !== slug && u.category === uc.category).slice(0, 2);

  return (
    <div className={styles.page}>
      <SEO
        title={uc.title}
        description={uc.excerpt}
        canonical={`/use-cases/${uc.slug}`}
        keywords={`${uc.category}, KnowConnect use case, ${uc.feature}, professional networking`}
      />
      {/* ── Hero ── */}
      <header className={styles.hero} style={{ '--uc-accent': uc.accentColor }}>
        <div className={styles.heroBg} style={{ background: `radial-gradient(ellipse 80% 60% at 50% 0%, ${uc.accentColor}1a 0%, transparent 70%)` }} />
        <div className={styles.heroInner}>
          <div className={styles.breadcrumb}>
            <Link to="/">Home</Link> <span>/</span>
            <Link to="/use-cases">Use Cases</Link> <span>/</span>
            <span>{uc.title}</span>
          </div>
          <div className={styles.heroIcon} style={{ background: `${uc.accentColor}18` }}>
            <span>{uc.icon}</span>
          </div>
          <div className={styles.heroMeta}>
            <span className={styles.cat} style={{ background: `${uc.accentColor}18`, color: uc.accentColor }}>{uc.category}</span>
            <span className={styles.readTime}>{uc.readTime} read</span>
          </div>
          <h1 className={styles.heroTitle}>{uc.title}</h1>
          <p className={styles.heroSubtitle}>{uc.subtitle}</p>
          <div className={styles.featureTag}>
            <span className={styles.featureTagLabel}>KC Feature:</span>
            <span className={styles.featureTagName} style={{ color: uc.accentColor }}>{uc.feature}</span>
          </div>
        </div>
      </header>

      {/* ── Content ── */}
      <div className={styles.layout}>
        <article className={styles.article}>
          {uc.sections.map((section, i) => <Section key={i} section={section} />)}
        </article>

        {/* ── Sidebar ── */}
        <aside className={styles.sidebar}>
          <div className={styles.sideCard} style={{ borderColor: `${uc.accentColor}40` }}>
            <img src="/logo.png" alt="KnowConnections" className={styles.sideLogo} />
            <p className={styles.sideLabel}>Try {uc.feature}</p>
            <p className={styles.sideDesc}>Available on iOS, Android, and the web. Free to get started.</p>
            <a href="https://play.google.com/store/apps/details?id=apps.knowconnections.com&hl=en&pli=1" target="_blank" rel="noopener noreferrer" className={styles.sideCta} style={{ background: uc.accentColor }}>Download Free</a>
            <a href="https://apps.apple.com/in/app/know-connections/id6741457754" target="_blank" rel="noopener noreferrer" className={styles.sideCtaOutline}>App Store</a>
          </div>

          {related.length > 0 && (
            <div className={styles.sideRelated}>
              <p className={styles.sideLabel}>Related Use Cases</p>
              {related.map(r => (
                <Link key={r.slug} to={`/use-cases/${r.slug}`} className={styles.relatedCard}>
                  <span className={styles.relatedIcon}>{r.icon}</span>
                  <div>
                    <span className={styles.relatedCat} style={{ color: r.accentColor }}>{r.category}</span>
                    <p className={styles.relatedTitle}>{r.title}</p>
                  </div>
                </Link>
              ))}
            </div>
          )}

          <Link to="/use-cases" className={styles.sideBack}>← All Use Cases</Link>
        </aside>
      </div>

      {/* ── Prev / Next ── */}
      {(prev || next) && (
        <nav className={styles.postNav}>
          {prev ? (
            <Link to={`/use-cases/${prev.slug}`} className={styles.navCard}>
              <span className={styles.navDir}>← Previous</span>
              <span className={styles.navTitle}>{prev.icon} {prev.title}</span>
            </Link>
          ) : <div />}
          {next ? (
            <Link to={`/use-cases/${next.slug}`} className={`${styles.navCard} ${styles.navRight}`}>
              <span className={styles.navDir}>Next →</span>
              <span className={styles.navTitle}>{next.icon} {next.title}</span>
            </Link>
          ) : <div />}
        </nav>
      )}
    </div>
  );
}
