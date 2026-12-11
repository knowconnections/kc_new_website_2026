import { useEffect, useRef } from 'react';
import styles from './Testimonials.module.css';
import RevealHeading from './RevealHeading';

/* ── Review data ── */
const GP = 'playstore';   // Google Play
const AS = 'appstore';    // App Store

const REVIEWS = [
  /* — Google Play — */
  {
    source: GP,
    author: 'Penchala Tharun',
    stars: 5,
    title: 'Best app for founders & networkers',
    body: 'One of the best apps every founder or anyone interested in networking should use. Book immediate meetings, follow up, and automate your outreach — all in one place.',
  },
  {
    source: GP,
    author: 'Ayushi Mehta',
    stars: 5,
    title: 'Excellent for professionals',
    body: 'Excellent networking app for professionals and entrepreneurs. The digital business card feature is smooth, and managing contacts has become much easier. Highly recommended!',
  },
  {
    source: GP,
    author: 'Somnath G',
    stars: 5,
    title: 'Absolutely different from others',
    body: "KC is absolutely different from any other app out there. If you're serious about growing your business and building real networks, this is net-worthy for sure.",
  },
  {
    source: GP,
    author: 'Praveen KC',
    stars: 5,
    title: 'Seamless contact sharing',
    body: "Seamless contact sharing, follow-ups and meetings along with inbuilt quick chat. It's a cherry on the cake for all people who are networking and handling sales teams.",
  },
  {
    source: GP,
    author: 'AMRUTHA K',
    stars: 5,
    title: 'Simple, modern & effective',
    body: 'KC makes networking simple and modern. I really liked the smart reminders and clean user interface. Great app for business connections.',
  },
  {
    source: GP,
    author: 'Raghvendra',
    stars: 5,
    title: 'Great for business contacts',
    body: 'Very helpful to manage my business contacts and meetings. The app keeps everything organised in one place — love it.',
  },
  {
    source: GP,
    author: 'SRIDHARA S',
    stars: 5,
    title: 'Easy to access & use',
    body: 'Very easy to access data and I like the option of mutual contacts. Great for staying on top of your growing network.',
  },
  {
    source: GP,
    author: 'VTE',
    stars: 5,
    title: 'Much needed for entrepreneurs',
    body: 'Much needed for entrepreneurs. Highly recommend! Great app for anyone serious about growing their professional network.',
  },
  /* — App Store — */
  {
    source: AS,
    author: 'Pramod R',
    stars: 5,
    title: 'Must-have app in the digital age',
    body: 'Must have app — we tend to forget where we kept those business cards in necessary times. This app keeps track of all contacts, easy to share with any business contact we come across. Kudos to the developer team!',
  },
  {
    source: AS,
    author: 'Ranji Singh',
    stars: 5,
    title: 'Reliable digital infrastructure',
    body: 'Our team relies heavily on consistent digital connectivity for client communication and remote collaboration. This has exceeded our expectations in both reliability and speed. A vital part of our day-to-day operations.',
  },
  {
    source: AS,
    author: 'Tanmay Hegde',
    stars: 5,
    title: 'Right app to declutter connections',
    body: 'Right app I found finally to declutter connections. Very simple to use — only share and receive important details with a few clicks. Easy to maintain, simple to manage and find contacts.',
  },
  {
    source: AS,
    author: 'Child doc Sunil',
    stars: 5,
    title: 'Superb application',
    body: "Got to know about this app through a friend. It's a must-have app if you want to build professional contacts hassle free, plan meetings, and increase your credibility.",
  },
];

/* Interleave GP + AS for visual variety, duplicate for seamless loop */
const ROW1_BASE = [
  REVIEWS[0], REVIEWS[8],  REVIEWS[1], REVIEWS[9],
  REVIEWS[2], REVIEWS[10], REVIEWS[3], REVIEWS[11],
];
const ROW2_BASE = [
  REVIEWS[4], REVIEWS[8],  REVIEWS[5], REVIEWS[9],
  REVIEWS[6], REVIEWS[10], REVIEWS[7], REVIEWS[11],
];
const ROW1 = [...ROW1_BASE, ...ROW1_BASE];
const ROW2 = [...ROW2_BASE, ...ROW2_BASE];

/* Star icon */
function Star({ filled = true }) {
  return (
    <svg viewBox="0 0 24 24" className={styles.starIcon} aria-hidden="true" fill={filled ? 'currentColor' : 'none'} stroke="currentColor">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  );
}

/* Quote decoration */
function QuoteIcon() {
  return (
    <svg viewBox="0 0 24 24" className={styles.quoteIcon} aria-hidden="true" fill="currentColor">
      <path d="M9.983 3v7.391c0 5.704-3.731 9.57-8.983 10.609l-.995-2.151c2.432-.917 3.995-3.293 3.995-5.849h-4v-10h9.983zm14.017 0v7.391c0 5.704-3.731 9.57-8.983 10.609l-.995-2.151c2.432-.917 3.995-3.293 3.995-5.849h-4v-10h9.983z" />
    </svg>
  );
}

/* Platform badge icons */
function GPIcon() {
  return (
    <svg viewBox="0 0 512 512" className={styles.platformIcon} aria-label="Google Play" role="img">
      <path d="M325.3 234.3L104.6 13l280.8 161.2-60.1 60.1zM47 0C34 6.8 25.3 19.2 25.3 35.3v441.3c0 16.1 8.7 28.5 21.7 35.3l252.6-256L47 0zm425.9 219.8L382.4 164 316.9 230l65.5 65.5 91.3-52.4c11.2-6.5 11.2-20.6-.8-23.3zM104.6 499l220.7-220.7 60.1 60.1L104.6 499z" fill="#34A853"/>
    </svg>
  );
}

function ASIcon() {
  return (
    <img src="/appstore-icon.png" className={styles.platformIcon} alt="App Store" width="22" height="22" />
  );
}

/* Individual review card */
function ReviewCard({ review }) {
  return (
    <article className={styles.card}>
      <QuoteIcon />
      <div className={styles.cardTop}>
        <div className={styles.stars} role="img" aria-label={`${review.stars} out of 5 stars`}>
          {Array.from({ length: 5 }, (_, i) => (
            <Star key={i} filled={i < review.stars} />
          ))}
        </div>
      </div>
      <p className={styles.cardTitle}>"{review.title}"</p>
      <p className={styles.cardBody}>{review.body}</p>
      <div className={styles.cardFooter}>
        <span className={styles.authorName}>{review.author}</span>
        {review.source === 'appstore' ? <ASIcon /> : <GPIcon />}
      </div>
    </article>
  );
}

/* Scroll-reveal for the header box */
function useReveal(ref) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { el.classList.add(styles.isIn); obs.unobserve(el); } },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [ref]);
}

export default function Testimonials() {
  const headerRef = useRef(null);
  useReveal(headerRef);

  return (
    <section className={styles.section}>
      {/* Mesh blobs */}
      <div className={`${styles.blob} ${styles.blobLeft}`} aria-hidden="true" />
      <div className={`${styles.blob} ${styles.blobRight}`} aria-hidden="true" />

      {/* Header */}
      <div className={styles.inner}>
        <div ref={headerRef} className={styles.header}>
          {/* Eyebrow */}
          <span className={styles.eyebrow}>
            <svg viewBox="0 0 24 24" className={styles.heartIcon} fill="currentColor" aria-hidden="true">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
            </svg>
            Loved by Customers
          </span>

          {/* Two-col layout: heading + stats */}
          <div className={styles.headingRow}>
            <RevealHeading className={styles.headline} delay={0}>
              Real Feedback.<br />
              <span className={styles.headlineItalic}>Real Impact.</span>
            </RevealHeading>

            <div className={styles.statsCol}>
              <p className={styles.statsDesc}>
                Real reviews from Google Play and the App Store, in the reviewers' own words.
              </p>
              <div className={styles.ratingsRow}>
                <div className={styles.ratingBox} role="img" aria-label="Rated 4.7 out of 5 on Google Play across 30 reviews">
                  <span className={styles.ratingNum}>4.7</span>
                  <span className={styles.ratingMeta}>
                    <span className={styles.starsRow} aria-hidden="true">
                      {[...Array(5)].map((_, i) => <Star key={i} />)}
                    </span>
                    <span className={styles.ratingLabel}><GPIcon /> Google Play · 30 reviews</span>
                  </span>
                </div>
                <div className={styles.ratingBox} role="img" aria-label="Rated 5.0 out of 5 on App Store across 6 reviews">
                  <span className={styles.ratingNum}>5.0</span>
                  <span className={styles.ratingMeta}>
                    <span className={styles.starsRow} aria-hidden="true">
                      {[...Array(5)].map((_, i) => <Star key={i} />)}
                    </span>
                    <span className={styles.ratingLabel}><ASIcon /> App Store · 6 reviews</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Marquee rows */}
      <div className={styles.marqueeArea}>
        {/* Row 1 — left scroll */}
        <div className={styles.marqueeRow}>
          <div className={`${styles.strip} ${styles.strip1}`}>
            {ROW1.map((r, i) => <ReviewCard key={i} review={r} />)}
          </div>
        </div>

        {/* Row 2 — right scroll */}
        <div className={styles.marqueeRow}>
          <div className={`${styles.strip} ${styles.strip2}`}>
            {ROW2.map((r, i) => <ReviewCard key={i} review={r} />)}
          </div>
        </div>
      </div>
    </section>
  );
}
