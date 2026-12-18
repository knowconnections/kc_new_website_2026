import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useInView } from '../hooks/useInView';
import { blogs } from '../data/blogs';
import styles from './Blogs.module.css';
import SEO from '../components/SEO';

const categoryColors = {
  Business: { bg: 'rgba(124,152,245,0.12)', color: '#7C98F5' },
  Technology: { bg: 'rgba(16,185,129,0.12)', color: '#10b981' },
};

function BlogCard({ blog, index }) {
  const [ref, visible] = useInView(0.08);
  const cat = categoryColors[blog.category] || categoryColors.Business;
  return (
    <Link
      to={`/blogs/${blog.slug}`}
      ref={ref}
      className={`${styles.card} reveal ${visible ? 'in-view' : ''}`}
      style={{ transitionDelay: `${(index % 3) * 80}ms` }}
    >
      {blog.image && (
        <div className={styles.cardThumb}>
          <img src={blog.image} alt={blog.title} className={styles.cardThumbImg} />
        </div>
      )}
      <div className={styles.cardTop}>
        <span className={styles.cardCat} style={{ background: cat.bg, color: cat.color }}>{blog.category}</span>
        <span className={styles.cardRead}>{blog.readTime}</span>
      </div>
      <h2 className={styles.cardTitle}>{blog.title}</h2>
      <p className={styles.cardExcerpt}>{blog.excerpt}</p>
      <div className={styles.cardFooter}>
        <div className={styles.cardAuthor}>
          <div className={styles.cardAvatar}>{blog.author.charAt(0)}</div>
          <div>
            <div className={styles.cardAuthorName}>{blog.author}</div>
            <div className={styles.cardDate}>{blog.date}</div>
          </div>
        </div>
        <span className={styles.cardArrow}>→</span>
      </div>
    </Link>
  );
}

export default function Blogs() {
  const [heroRef, heroVisible] = useInView(0.1);
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className={styles.page}>
      <SEO
        title="Blog — Networking Tips & Digital Card Guides"
        description="Read practical guides on digital business cards, AI follow-ups, NFC sharing, QR codes, and real KnowConnect user stories. Stay ahead in professional networking."
        canonical="/blogs"
        keywords="digital business card blog, networking tips, AI follow-up guide, NFC card tips, KnowConnect blog"
      />
      <section className={styles.hero}>
        <div className={styles.heroBg} />
        <div ref={heroRef} className={`${styles.heroInner} reveal ${heroVisible ? 'in-view' : ''}`}>
          <p className={styles.eyebrow}>The KC Blog</p>
          <h1 className={styles.heroTitle}>Latest <span className={styles.accent}>Blogs</span></h1>
          <p className={styles.heroSub}>Explore practical guides on digital business cards, AI follow-up reminders, NFC and QR sharing, and real KnowConnections client stories.</p>
        </div>
      </section>

      <section className={styles.grid}>
        <div className={styles.gridInner}>
          {blogs.map((blog, i) => <BlogCard key={blog.slug} blog={blog} index={i} />)}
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
