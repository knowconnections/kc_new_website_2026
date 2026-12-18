import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { getBlogBySlug, blogs } from '../data/blogs';
import styles from './BlogPost.module.css';
import SEO from '../components/SEO';

const categoryColors = {
  Business: { bg: 'rgba(124,152,245,0.12)', color: '#7C98F5' },
  Technology: { bg: 'rgba(16,185,129,0.12)', color: '#10b981' },
};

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
      {section.subsections?.map((sub, i) => (
        <div key={i} className={styles.subsection}>
          <h3 className={styles.h3}>{sub.heading}</h3>
          <p className={styles.p}>{sub.content}</p>
        </div>
      ))}
      {section.bullets && (
        <ul className={styles.list}>
          {section.bullets.map((b, i) => (
            <li key={i}>{b.bold ? <><strong>{b.bold}</strong>{b.text ? ' ' + b.text : ''}</> : b}</li>
          ))}
        </ul>
      )}
      {section.numbered && (
        <ol className={styles.ordered}>
          {section.numbered.map((item, i) => (
            <li key={i}><strong>{item.bold}</strong> {item.text}</li>
          ))}
        </ol>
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

export default function BlogPost() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const blog = getBlogBySlug(slug);

  useEffect(() => { window.scrollTo(0, 0); }, [slug]);

  if (!blog) {
    return (
      <div className={styles.notFound}>
        <h1>Post not found</h1>
        <Link to="/blogs" className={styles.backLink}>← Back to Blogs</Link>
      </div>
    );
  }

  const cat = categoryColors[blog.category] || categoryColors.Business;
  const currentIndex = blogs.findIndex(b => b.slug === slug);
  const prev = blogs[currentIndex - 1];
  const next = blogs[currentIndex + 1];
  const related = blogs.filter(b => b.slug !== slug && b.category === blog.category).slice(0, 2);

  return (
    <div className={styles.page}>
      <SEO
        title={blog.title}
        description={blog.excerpt}
        canonical={`/blogs/${blog.slug}`}
        image={blog.image}
        type="article"
        keywords={`${blog.category}, digital business card, KnowConnect blog, professional networking`}
      />
      {/* ── Hero ── */}
      <header className={styles.hero}>
        <div className={styles.heroBg} />
        <div className={styles.heroInner}>
          <div className={styles.breadcrumb}>
            <Link to="/">Home</Link> <span>/</span>
            <Link to="/blogs">Blogs</Link> <span>/</span>
            <span>{blog.title.slice(0, 40)}…</span>
          </div>
          <div className={styles.heroMeta}>
            <span className={styles.cat} style={{ background: cat.bg, color: cat.color }}>{blog.category}</span>
            <span className={styles.readTime}>{blog.readTime}</span>
          </div>
          <h1 className={styles.heroTitle}>{blog.title}</h1>
          <p className={styles.heroSubtitle}>{blog.subtitle}</p>
          <div className={styles.authorRow}>
            <div className={styles.avatar}>{blog.author.charAt(0)}</div>
            <div>
              <div className={styles.authorName}>{blog.author}</div>
              <div className={styles.authorMeta}>{blog.authorRole} · {blog.date}</div>
            </div>
          </div>
        </div>
      </header>

      {/* ── Hero Image ── */}
      {blog.image && (
        <div className={styles.heroImageWrap}>
          <img src={blog.image} alt={blog.title} className={styles.heroImage} />
        </div>
      )}

      {/* ── Content ── */}
      <div className={styles.layout}>
        <article className={styles.article}>
          {blog.sections.map((section, i) => <Section key={i} section={section} />)}
        </article>

        {/* ── Sidebar ── */}
        <aside className={styles.sidebar}>
          <div className={styles.sideCard}>
            <p className={styles.sideLabel}>Try KnowConnections</p>
            <p className={styles.sideDesc}>Connect smarter with digital cards, AI follow-ups, and smart contact management.</p>
            <a href="https://play.google.com/store/apps/details?id=apps.knowconnections.com&hl=en&pli=1" target="_blank" rel="noopener noreferrer" className={styles.sideCta}>Download Free</a>
          </div>

          {related.length > 0 && (
            <div className={styles.sideRelated}>
              <p className={styles.sideLabel}>Related Posts</p>
              {related.map(r => (
                <Link key={r.slug} to={`/blogs/${r.slug}`} className={styles.relatedCard}>
                  <span className={styles.relatedCat} style={{ background: (categoryColors[r.category] || categoryColors.Business).bg, color: (categoryColors[r.category] || categoryColors.Business).color }}>{r.category}</span>
                  <p className={styles.relatedTitle}>{r.title}</p>
                  <span className={styles.relatedRead}>{r.readTime}</span>
                </Link>
              ))}
            </div>
          )}
        </aside>
      </div>

      {/* ── Prev / Next ── */}
      <nav className={styles.postNav}>
        {prev ? (
          <Link to={`/blogs/${prev.slug}`} className={styles.navCard}>
            <span className={styles.navDir}>← Previous</span>
            <span className={styles.navTitle}>{prev.title}</span>
          </Link>
        ) : <div />}
        {next ? (
          <Link to={`/blogs/${next.slug}`} className={`${styles.navCard} ${styles.navRight}`}>
            <span className={styles.navDir}>Next →</span>
            <span className={styles.navTitle}>{next.title}</span>
          </Link>
        ) : <div />}
      </nav>
    </div>
  );
}
