import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useInView } from '../hooks/useInView';
import { usecases } from '../data/usecases';
import styles from './UseCasesPage.module.css';
import SEO from '../components/SEO';

const CATEGORIES = ['All', 'Digital Identity', 'Smart Networking', 'Contact Management', 'Business'];

function UseCaseCard({ uc, index }) {
  const [ref, visible] = useInView(0.08);
  return (
    <Link
      to={`/use-cases/${uc.slug}`}
      ref={ref}
      className={`${styles.card} reveal ${visible ? 'in-view' : ''}`}
      style={{ transitionDelay: `${(index % 3) * 70}ms` }}
    >
      <img src="/logo.png" alt="KnowConnections" className={styles.cardLogo} />
      <div className={styles.cardTop}>
        <span className={styles.cardCat} style={{ background: `${uc.accentColor}18`, color: uc.accentColor }}>
          {uc.category}
        </span>
        <span className={styles.cardRead}>{uc.readTime} read</span>
      </div>
      <h2 className={styles.cardTitle}>{uc.title}</h2>
      <p className={styles.cardExcerpt}>{uc.excerpt}</p>
      <div className={styles.cardFooter}>
        <span className={styles.cardFeature}>via {uc.feature}</span>
        <span className={styles.cardArrow} style={{ color: uc.accentColor }}>→</span>
      </div>
    </Link>
  );
}

export default function UseCasesPage() {
  const [heroRef, heroVisible] = useInView(0.1);
  const [activeCategory, setActiveCategory] = useState('All');
  useEffect(() => { window.scrollTo(0, 0); }, []);

  const filtered = activeCategory === 'All'
    ? usecases
    : usecases.filter(u => u.category === activeCategory);

  return (
    <div className={styles.page}>
      <SEO
        title="Use Cases — How Professionals Use KnowConnect"
        description="Discover how sales reps, founders, consultants, and enterprise teams use KnowConnect to network smarter, follow up faster, and close more deals."
        canonical="/use-cases"
        keywords="KnowConnect use cases, digital card for sales, networking for founders, enterprise networking app, smart follow-up"
      />
      <section className={styles.hero}>
        <div className={styles.heroBg} />
        <div ref={heroRef} className={`${styles.heroInner} reveal ${heroVisible ? 'in-view' : ''}`}>
          <p className={styles.eyebrow}>Use Cases</p>
          <h1 className={styles.heroTitle}>How professionals use <span className={styles.accent}>KnowConnections</span></h1>
          <p className={styles.heroSub}>Real-world workflows powered by digital cards, AI follow-up, smart calling, and contact intelligence.</p>
        </div>
      </section>

      <div className={styles.filterRow}>
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            className={`${styles.filterBtn} ${activeCategory === cat ? styles.filterActive : ''}`}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <section className={styles.grid}>
        <div className={styles.gridInner}>
          {filtered.map((uc, i) => <UseCaseCard key={uc.slug} uc={uc} index={i} />)}
        </div>
      </section>

      <section className={styles.ctaSection}>
        <div className={styles.ctaInner}>
          <h2 className={styles.ctaTitle}>Ready to network smarter?</h2>
          <p className={styles.ctaDesc}>Join 5K+ professionals using KnowConnections to build real relationships.</p>
          <div className={styles.ctaBtns}>
            <a href="https://apps.apple.com/in/app/know-connections/id6741457754" target="_blank" rel="noopener noreferrer" className={styles.btnPrimary}>Download on App Store</a>
            <a href="https://play.google.com/store/apps/details?id=apps.knowconnections.com&hl=en&pli=1" target="_blank" rel="noopener noreferrer" className={styles.btnOutline}>Get it on Google Play</a>
          </div>
        </div>
      </section>
    </div>
  );
}
