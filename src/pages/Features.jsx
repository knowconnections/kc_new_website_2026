import { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { useInView } from '../hooks/useInView';
import styles from './Features.module.css';
import SEO from '../components/SEO';

/* ── Feature cards ── */
const features = [
  {
    emoji: '🎨',
    title: 'Design Your Identity',
    desc: 'Showcase your personal or brand identity with full control. Customise every element of your digital card to reflect who you are.',
    color: '#7C98F5',
  },
  {
    emoji: '📊',
    title: 'Real-Time Analytics',
    desc: 'Get instant insights on how many times your card is viewed, shared, or scanned. Know exactly when and how your profile is reaching people.',
    color: '#10b981',
  },
  {
    emoji: '🗂️',
    title: 'Multi-Cards Creation',
    desc: 'Maintain multiple cards per your businesses effortlessly. Keep separate identities for each role, brand, or venture you manage.',
    color: '#f59e0b',
  },
  {
    emoji: '📅',
    title: 'Integrated Virtual Meetings',
    desc: 'Schedule or join Google Meet, Zoom, or Microsoft Teams meetings directly from the app — without switching between tools.',
    color: '#0ea5e9',
  },
  {
    emoji: '📱',
    title: 'Dynamic QR Code',
    desc: 'Your profile, one scan away. Get a unique QR code for your profile and share it instantly — anyone can scan it, app or no app.',
    color: '#a855f7',
  },
  {
    emoji: '📲',
    title: 'Tap. Share. Connect.',
    desc: 'Share your digital card via WhatsApp, Message, or NFC-enabled devices. No app install required for the receiver.',
    color: '#f43f5e',
  },
  {
    emoji: '📞',
    title: 'Dial & Save',
    desc: 'Dial any phone number and instantly save the details in your categorised contact book. Every interaction, neatly organised.',
    color: '#6366f1',
  },
  {
    emoji: '🤖',
    title: 'AI Follow-ups',
    desc: 'AI analyses your contacts and tells you exactly when to follow up. Auto-draft personalised messages so no warm lead goes cold.',
    color: '#ec4899',
  },
];

/* ── Comparison table ── */
const compare = [
  { feature: 'Sharing', kc: 'One tap or scan via NFC, QR code or link', paper: 'Handed over physically; easy to lose' },
  { feature: 'Updating details', kc: 'Update anytime, no reprinting', paper: 'Every change needs a new print run' },
  { feature: 'Notes & context', kc: 'Notes, tags and meeting history saved per contact', paper: 'None; details must be re-entered by hand' },
  { feature: 'Follow-ups', kc: 'Smart reminders and AI nudges', paper: 'Manual' },
  { feature: 'Analytics', kc: 'Views, shares and scans are tracked', paper: 'Not measurable' },
  { feature: 'Cost & waste', kc: 'No reprints, eco-friendly', paper: 'Reprinted whenever details change' },
];


/* ── FAQ ── */
const faqs = [
  {
    q: 'What is KnowConnections?',
    a: 'KC is a digital business card and contact management app. Create a smart digital card, share it via QR code, link or NFC, and save every contact with notes, tags and follow-up reminders.',
  },
  {
    q: 'How do I share my KC card?',
    a: 'Share via dynamic QR code, a direct link, WhatsApp, text message, or NFC. The receiver does not need to install the app to view your card.',
  },
  {
    q: 'Can I create more than one digital card?',
    a: 'Yes. Multi-card creation lets you keep separate cards for different businesses or roles, each with its own design.',
  },
  {
    q: 'Can I see who viewed my card?',
    a: 'Yes. Real-time analytics show views, shares, and scans. Enterprise mode also shows who viewed it, when, and from where.',
  },
  {
    q: 'Can I schedule meetings inside KC?',
    a: 'Yes. KC integrates with Google Meet, Zoom, and Microsoft Teams so you can schedule or join meetings directly from the app.',
  },
  {
    q: 'Do I need NFC to use KC?',
    a: 'No. You can share your card via QR code, direct link, or the KC app without any NFC hardware.',
  },
  {
    q: 'Can I save contacts who do not use KC?',
    a: 'Yes. You can save and manage contacts from both KC and non-KC users, and add tags, notes, reminders, and the source of the introduction.',
  },
];

/* ── Testimonials ── */
const testimonials = [
  { quote: 'I stopped carrying visiting cards. KC made my business meetings smarter and clutter-free. KC brings networking to the next level.', name: 'Vinay Kumar P', company: 'Transcentre Logistics' },
  { quote: "KC is more than a card-sharing app — it's a memory bank, task manager, and CRM packed into a slick interface.", name: 'Amruth Kumar V', company: 'Plastcon Sand Pvt Ltd' },
  { quote: "KnowConnections is absolutely different from any other app. If you're serious about growing your business, this is net-worthy.", name: 'Mr. Somnath G', company: 'Dezine Shuffle' },
  { quote: "I don't just store contacts anymore — I build real connections. KC remembers when, where, and why I met someone.", name: 'Dr. Shiva Kumar', company: 'NeuSpine Clinic' },
];

/* ── Sub-components ── */
function FeatureCard({ f, index }) {
  const [ref, visible] = useInView(0.08);
  return (
    <div
      ref={ref}
      className={`${styles.fCard} reveal ${visible ? 'in-view' : ''}`}
      style={{ '--fc': f.color, transitionDelay: `${(index % 4) * 80}ms` }}
    >
      <h3 className={styles.fTitle}>{f.title}</h3>
      <p className={styles.fDesc}>{f.desc}</p>
    </div>
  );
}

function FaqItem({ q, a, open, onToggle }) {
  return (
    <div className={`${styles.faqItem} ${open ? styles.faqOpen : ''}`} onClick={onToggle}>
      <div className={styles.faqRow}>
        <span className={styles.faqQ}>{q}</span>
        <span className={styles.faqToggle}>{open ? '−' : '+'}</span>
      </div>
      <div className={styles.faqAnswer}>
        <div className={styles.faqAnswerInner}>{a}</div>
      </div>
    </div>
  );
}

const PLAN_API = 'https://api.knowconnections.com/api/v1/subscription-plan';

function formatPrice(raw) {
  const n = Number(raw);
  return n === 0 ? 'Free' : '₹' + n.toLocaleString('en-IN');
}

function mapPlan(p) {
  const isEnt = p.type === 'Enterprise';
  return {
    id: p._id,
    name: p.name,
    type: p.type,
    price: formatPrice(p.price?.$numberDecimal ?? p.price ?? 0),
    billing: p.isLifetime ? 'Lifetime · incl. GST' : `per ${p.duration} days · incl. GST`,
    badge: isEnt ? 'Recommended' : null,
    cta: isEnt ? 'Contact Sales' : 'Choose Plan',
    features: p.features ?? [],
    desc: isEnt
      ? 'For teams who need shared contacts, monitoring and advanced analytics.'
      : 'For professionals managing their own network and pipeline.',
  };
}

export default function Features() {
  const [openFaq, setOpenFaq] = useState(null);
  const [heroRef, heroVisible] = useInView(0.1);
  const [cmpRef, cmpVisible] = useInView(0.05);
  const [tmRef, tmVisible] = useInView(0.05);
  const [plans, setPlans] = useState([]);
  const [plansLoading, setPlansLoading] = useState(true);

  useEffect(() => {
    fetch(PLAN_API)
      .then(r => r.json())
      .then(data => {
        const active = (data.SubscriptionPlans ?? [])
          .filter(p => p.status === 'active')
          .map(mapPlan)
          .sort((a, b) => (a.type === 'Individual' ? -1 : 1));
        setPlans(active);
      })
      .catch(() => {})
      .finally(() => setPlansLoading(false));
  }, []);

  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className={styles.page}>
      <SEO
        title="Features — 17 Powerful Networking Tools"
        description="Explore all 17 KnowConnect features: Digital Business Card, AI Scanner, NFC sharing, AI Follow-ups, Analytics, Leads Management, Mini Website, and more."
        canonical="/features"
        keywords="KnowConnect features, digital business card features, AI follow-up, NFC card, contact analytics, leads management app"
      />

      {/* ── Hero ── */}
      <section className={styles.hero}>
        <div className={styles.heroBg} />
        <div ref={heroRef} className={`${styles.heroInner} reveal ${heroVisible ? 'in-view' : ''}`}>
          <p className={styles.eyebrow}>All Features</p>
          <h1 className={styles.heroTitle}>
            Connect, share, and grow your network —<br />
            <span className={styles.accent}>all from a single digital app</span>
          </h1>
          <p className={styles.heroSub}>
            KnowConnections brings together digital cards, AI follow-ups, smart contact management, analytics, and meeting integrations — all in one place.
          </p>
          <div className={styles.heroCtas}>
            <a
              href="https://play.google.com/store/apps/details?id=apps.knowconnections.com&hl=en&pli=1"
              target="_blank" rel="noopener noreferrer"
              className={styles.btnPrimary}
            >
              Try It Free Now
            </a>
            <Link to="/about" className={styles.btnOutline}>Learn About Us</Link>
          </div>
        </div>
      </section>

      {/* ── Feature grid ── */}
      <section className={styles.featuresSection}>
        <div className={styles.sectionHead}>
          <p className={styles.sectionEyebrow}>What You Get</p>
          <h2 className={styles.sectionTitle}>Tap a feature to explore it in the app</h2>
        </div>
        <div className={styles.featureGrid}>
          {features.map((f, i) => <FeatureCard key={f.title} f={f} index={i} />)}
        </div>
      </section>

      {/* ── Build Better section ── */}
      <section className={styles.buildSection}>
        <div className={styles.buildInner}>
          <div className={styles.buildText}>
            <p className={styles.sectionEyebrow}>Built for Growth</p>
            <h2 className={styles.sectionTitle}>Build Better Business Connections</h2>
            <p className={styles.buildDesc}>
              KnowConnections is a smart networking and business growth platform designed for professionals, entrepreneurs, consultants, and business owners. Manage your contacts, share your digital profile, and build meaningful professional relationships — all in one place.
            </p>
            <ul className={styles.buildList}>
              {['Digital Business Card Sharing', 'Smart Contact Management', 'Notes & Reminders', 'Follow-Ups & More'].map(item => (
                <li key={item} className={styles.buildItem}>
                  <span className={styles.buildCheck}>✓</span>
                  {item}
                </li>
              ))}
            </ul>
            <a
              href="https://play.google.com/store/apps/details?id=apps.knowconnections.com&hl=en&pli=1"
              target="_blank" rel="noopener noreferrer"
              className={styles.btnPrimary}
            >
              Connect Smarter. Grow Faster.
            </a>
          </div>
          <div className={styles.buildCards}>
            {[
              { icon: '📇', label: 'Digital Card', val: 'Shared in 1 tap' },
              { icon: '📊', label: 'Analytics', val: 'Real-time views' },
              { icon: '🤖', label: 'AI Follow-up', val: 'Never miss a lead' },
              { icon: '📅', label: 'Meetings', val: 'Meet, Zoom, Teams' },
            ].map(c => (
              <div key={c.label} className={styles.buildMiniCard}>
                <div className={styles.buildMiniLabel}>{c.label}</div>
                <div className={styles.buildMiniVal}>{c.val}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Pricing ── */}
      <section className={styles.pricingSection}>
        <div className={styles.sectionHead}>
          <p className={styles.sectionEyebrow}>Pricing</p>
          <h2 className={styles.sectionTitle}>Flexible plans built to scale</h2>
          <p className={styles.pricingSub}>From personal use to enterprise needs. No hidden fees, no surprises.</p>
        </div>
        <div className={styles.pricingGrid}>
          {plansLoading
            ? [1, 2].map(i => <div key={i} className={`${styles.pricingCard} ${styles.pricingSkeleton}`} />)
            : plans.map(plan => (
            <div key={plan.id} className={`${styles.pricingCard} ${plan.badge ? styles.pricingCardFeatured : ''}`}>
              {plan.badge && <div className={styles.pricingBadge}>{plan.badge}</div>}
              <h3 className={styles.pricingName}>{plan.name}</h3>
              <p className={styles.pricingDesc}>{plan.desc}</p>
              <div className={styles.pricingAmount}>
                <span className={styles.pricingNum}>{plan.price}</span>
              </div>
              <p className={styles.pricingPer}>{plan.billing}</p>
              <ul className={styles.pricingFeatures}>
                {plan.features.map(f => (
                  <li key={f} className={styles.pricingFeature}>
                    <span className={styles.pricingCheck}>✓</span>
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href="https://play.google.com/store/apps/details?id=apps.knowconnections.com&hl=en&pli=1"
                target="_blank" rel="noopener noreferrer"
                className={styles.pricingCta}
              >
                {plan.cta}
              </a>
            </div>
          ))}
        </div>
        <p className={styles.pricingTerms}>No setup fee · Cancel anytime · 14-day money-back guarantee · Secure payments</p>
      </section>

      {/* ── Compare table ── */}
      <section className={styles.compareSection}>
        <div className={styles.sectionHead}>
          <p className={styles.sectionEyebrow}>Why Digital</p>
          <h2 className={styles.sectionTitle}>KC vs Paper Business Cards</h2>
        </div>
        <div
          ref={cmpRef}
          className={`${styles.tableWrap} reveal ${cmpVisible ? 'in-view' : ''}`}
        >
          <table className={styles.table}>
            <thead>
              <tr>
                <th className={styles.thFeature}>Feature</th>
                <th className={styles.thKc}>
                  <span className={styles.kcBadge}>KnowConnections ✓</span>
                </th>
                <th className={styles.thPaper}>Paper card</th>
              </tr>
            </thead>
            <tbody>
              {compare.map((row, i) => (
                <tr key={row.feature} className={i % 2 === 0 ? styles.trEven : ''}>
                  <td className={styles.tdFeature}>{row.feature}</td>
                  <td className={styles.tdKc}>{row.kc}</td>
                  <td className={styles.tdPaper}>{row.paper}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className={styles.tmSection}>
        <div className={styles.sectionHead}>
          <p className={styles.sectionEyebrow}>Trusted by Professionals</p>
          <h2 className={styles.sectionTitle}>What Our Users Say</h2>
        </div>
        <div ref={tmRef} className={styles.tmGrid}>
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              className={`${styles.tmCard} reveal ${tmVisible ? 'in-view' : ''}`}
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <div className={styles.tmQuote}>"{t.quote}"</div>
              <div className={styles.tmAuthor}>
                <div className={styles.tmAvatar}>{t.name.charAt(0)}</div>
                <div>
                  <div className={styles.tmName}>{t.name}</div>
                  <div className={styles.tmCompany}>{t.company}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className={styles.faqSection}>
        <div className={styles.sectionHead}>
          <p className={styles.sectionEyebrow}>FAQ</p>
          <h2 className={styles.sectionTitle}>Frequently Asked Questions</h2>
        </div>
        <div className={styles.faqList}>
          {faqs.map((f, i) => (
            <FaqItem
              key={f.q}
              q={f.q}
              a={f.a}
              open={openFaq === i}
              onToggle={() => setOpenFaq(openFaq === i ? null : i)}
            />
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <section className={styles.ctaSection}>
        <div className={styles.ctaInner}>
          <h2 className={styles.ctaTitle}>Explore KnowConnections and turn your contacts into opportunities</h2>
          <p className={styles.ctaDesc}>Connect smarter. Grow faster. Start free today.</p>
          <div className={styles.ctaBtns}>
            <a href="https://apps.apple.com/in/app/know-connections/id6741457754" target="_blank" rel="noopener noreferrer" className={styles.btnPrimary}>Download on App Store</a>
            <a href="https://play.google.com/store/apps/details?id=apps.knowconnections.com&hl=en&pli=1" target="_blank" rel="noopener noreferrer" className={styles.btnOutline}>Get it on Google Play</a>
          </div>
        </div>
      </section>
    </div>
  );
}
