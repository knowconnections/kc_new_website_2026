import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useInView } from '../hooks/useInView';
import styles from './About.module.css';
import SEO from '../components/SEO';

/* ── Stats ── */
const stats = [
  { num: '20+',  label: 'Unique Features' },
  { num: '5000+', label: 'Active Cards Sharing' },
  { num: '60%',  label: 'Increase in Business' },
  { num: '100%', label: 'Secured' },
];

/* ── Pillars ── */
const pillars = [
  {
    icon: '🪪',
    title: 'Digital Identity',
    desc: 'Your smart contact card — everything about you, shared in one tap.',
  },
  {
    icon: '📞',
    title: 'Instant Dialpad',
    desc: 'QR & link-based access so anyone can connect with you instantly.',
  },
  {
    icon: '🔔',
    title: 'Smart Reminders',
    desc: 'Timely follow-up prompts so no opportunity ever goes cold.',
  },
  {
    icon: '🔒',
    title: 'Data Security',
    desc: 'Your data stays protected, private, and fully encrypted.',
  },
];

/* ── Values ── */
const values = [
  {
    title: 'Our Vision',
    desc: 'To revolutionize the way people connect and communicate by creating a sustainable, intelligent, and paperless contact-sharing ecosystem. We envision a world where physical business cards are obsolete, and every connection is smart, secure, and environmentally conscious.',
    color: '#7C98F5',
  },
  {
    title: 'Our Mission',
    desc: 'To empower individuals and enterprises with cutting-edge digital identity tools that redefine how connections are made and nurtured. We simplify networking through intelligent contact management and AI-driven follow-ups, ensuring no opportunity is ever missed.',
    color: '#10b981',
  },
  {
    title: 'Our Values',
    desc: 'We believe in integrity — maintaining trust through honesty, transparency, and accountability. Our commitment to user-centric innovation drives us to create tools that are simple, intuitive, and genuinely useful for individuals and enterprises alike.',
    color: '#a855f7',
  },
];

/* ── Testimonials ── */
const testimonials = [
  {
    quote: 'I stopped carrying visiting cards. KC made my business meetings smarter and clutter-free. KC brings networking to the next level.',
    name: 'Vinay Kumar P',
    company: 'Transcentre Logistics',
  },
  {
    quote: "I've used multiple business card apps before. KC is more than a card-sharing app — it's a memory bank, task manager, and CRM packed into a slick interface.",
    name: 'Amruth Kumar V',
    company: 'Plastcon Sand Pvt Ltd',
  },
  {
    quote: "KnowConnections is absolutely different from any other app out there. If you're serious about growing your business and building real networks, this is net-worthy.",
    name: 'Mr. Somnath G',
    company: 'Dezine Shuffle',
  },
  {
    quote: "I don't just store contacts anymore — I build real connections. KC remembers when, where, and why I met someone. That's powerful networking!",
    name: 'Dr. Shiva Kumar',
    company: 'NeuSpine Clinic',
  },
  {
    quote: 'One of the best apps every founder should use. It gives you the option to book immediate meetings and follow-ups.',
    name: 'Penchala Tharun',
    company: 'Wanderfly',
  },
];

/* ── FAQ ── */
const faqs = [
  {
    q: 'What is KnowConnections?',
    a: 'KnowConnections (KC) is a digital business card and contact management app. Create a smart digital card, share it via QR code, link or NFC, and save every contact you meet with notes, tags, and follow-up reminders.',
  },
  {
    q: 'What is the mission of KnowConnections?',
    a: 'To empower individuals and enterprises with digital identity tools that redefine how connections are made and nurtured — simplifying networking through intelligent contact management and AI-driven follow-ups.',
  },
  {
    q: 'Who founded KnowConnections?',
    a: 'KnowConnections was founded in 2025 by Praveen KC Reddy and is based in Bengaluru, India. The company is powered by Vruddhiman Consultants India Private Limited.',
  },
  {
    q: 'Who uses KnowConnections?',
    a: 'Freelancers, job seekers, creative professionals, and entrepreneurs use it individually, while startups and larger organisations use it to give their teams shared digital cards, analytics, and follow-up workflows.',
  },
  {
    q: 'How does KnowConnections reduce paper waste?',
    a: 'Every card shared through KC is a card that does not need to be printed. Digital cards can be updated at any time, so they never need to be reprinted when details change.',
  },
  {
    q: 'Where is KnowConnections located?',
    a: '2nd Floor, S.S Towers, Plot No.160, 2nd Main Rd, East of NGEF Layout, Kasturi Nagar, Bengaluru, Karnataka 560043. Email: info@knowconnections.com · Phone: +91 9742314395 (Mon–Sat, 9:30 AM – 6:30 PM).',
  },
];

function StatCard({ num, label, index }) {
  const [ref, visible] = useInView(0.1);
  return (
    <div ref={ref} className={`${styles.stat} reveal ${visible ? 'in-view' : ''}`} style={{ transitionDelay: `${index * 80}ms` }}>
      <div className={styles.statNum}>{num}</div>
      <div className={styles.statLabel}>{label}</div>
    </div>
  );
}

function FaqItem({ q, a, index }) {
  const [ref, visible] = useInView(0.05);
  return (
    <div ref={ref} className={`${styles.faqItem} reveal ${visible ? 'in-view' : ''}`} style={{ transitionDelay: `${index * 60}ms` }}>
      <div className={styles.faqQ}>{q}</div>
      <div className={styles.faqA}>{a}</div>
    </div>
  );
}

export default function About() {
  const [heroRef, heroVisible] = useInView(0.1);
  const [valRef, valVisible] = useInView(0.08);
  const [tmRef, tmVisible] = useInView(0.05);

  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className={styles.page}>
      <SEO
        title="About Us"
        description="Learn about KnowConnect — the team building India's smartest digital business card and professional networking platform. Our mission, values, and story."
        canonical="/about"
        keywords="about KnowConnect, KnowConnections team, digital networking India, smart business card company"
      />

      {/* ── Hero ── */}
      <section className={styles.hero}>
        <div className={styles.heroBg} />
        <div
          ref={heroRef}
          className={`${styles.heroInner} reveal ${heroVisible ? 'in-view' : ''}`}
        >
          <p className={styles.eyebrow}>About KnowConnections</p>
          <h1 className={styles.heroTitle}>
            Changing the Way the World<br />
            <span className={styles.accent}>Exchanges Contacts</span>
          </h1>
          <p className={styles.heroSub}>
            A digital networking company based in Bengaluru, India — building smart, secure, paperless contact sharing and AI-driven follow-ups so no professional opportunity is ever missed.
          </p>
          <div className={styles.heroCtas}>
            <a href="#download" className={styles.btnPrimary}>Download Free</a>
            <a href="#contact" className={styles.btnOutline}>Contact Us</a>
          </div>
        </div>
      </section>

      {/* ── Stats ── */}
      <section className={styles.statsSection}>
        <div className={styles.statsGrid}>
          {stats.map((s, i) => <StatCard key={s.label} num={s.num} label={s.label} index={i} />)}
        </div>
      </section>

      {/* ── Who we are ── */}
      <section className={styles.whoSection}>
        <div className={styles.whoInner}>
          <div className={styles.whoText}>
            <p className={styles.sectionEyebrow}>Who We Are</p>
            <h2 className={styles.sectionTitle}>Built in Bengaluru.<br />Built for the World.</h2>
            <p className={styles.whoDesc}>
              KnowConnections is a digital networking company founded in 2025 by <strong>Praveen KC Reddy</strong>. Our mission is to help individuals and enterprises connect through smart, secure, paperless contact sharing and AI-driven follow-ups — so that no professional opportunity is ever missed.
            </p>
            <p className={styles.whoDesc}>
              Powered by <strong>Vruddhiman Consultants India Private Limited</strong>, we believe the future of networking is intelligent, environmentally conscious, and built around real relationships.
            </p>
            <a
              href="https://www.linkedin.com/in/praveen-k-c-reddy-1214a2a8/"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.founderLink}
            >
              Connect with our Founder on LinkedIn →
            </a>
          </div>
          <div className={styles.pillars}>
            {pillars.map((p, i) => (
              <div key={p.title} className={styles.pillar} style={{ transitionDelay: `${i * 80}ms` }}>
                <span className={styles.pillarIcon}>{p.icon}</span>
                <div>
                  <div className={styles.pillarTitle}>{p.title}</div>
                  <div className={styles.pillarDesc}>{p.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Vision / Mission / Values ── */}
      <section className={styles.valuesSection}>
        <div className={styles.valuesHead}>
          <p className={styles.sectionEyebrow}>What Drives Us</p>
          <h2 className={styles.sectionTitle}>Vision, Mission & Values</h2>
        </div>
        <div
          ref={valRef}
          className={`${styles.valuesGrid} reveal ${valVisible ? 'in-view' : ''}`}
        >
          {values.map((v, i) => (
            <div key={v.title} className={styles.valueCard} style={{ '--v-color': v.color, transitionDelay: `${i * 100}ms` }}>
              <div className={styles.valueBar} />
              <h3 className={styles.valueTitle}>{v.title}</h3>
              <p className={styles.valueDesc}>{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Eco badge ── */}
      <section className={styles.ecoSection}>
        <div className={styles.ecoInner}>
          <div className={styles.ecoIcon}>🌿</div>
          <div>
            <h3 className={styles.ecoTitle}>Every card shared saves a tree.</h3>
            <p className={styles.ecoDesc}>Every KC card shared is a physical card that never needed to be printed. We're building towards a paperless professional world.</p>
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className={styles.tmSection}>
        <div className={styles.tmHead}>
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
        <div className={styles.faqHead}>
          <p className={styles.sectionEyebrow}>FAQ</p>
          <h2 className={styles.sectionTitle}>Frequently Asked Questions</h2>
        </div>
        <div className={styles.faqGrid}>
          {faqs.map((f, i) => <FaqItem key={f.q} q={f.q} a={f.a} index={i} />)}
        </div>
      </section>

      {/* ── CTA ── */}
      <section id="contact" className={styles.ctaSection}>
        <div className={styles.ctaInner}>
          <h2 className={styles.ctaTitle}>Join us in Transforming Professional Networking</h2>
          <p className={styles.ctaDesc}>Your all-in-one business contact management solution. Effortlessly organise, share and stay connected.</p>
          <div className={styles.ctaBtns}>
            <a href="#download" className={styles.btnPrimary}>Get Started Free</a>
            <a href="mailto:info@knowconnections.com" className={styles.btnOutline}>info@knowconnections.com</a>
          </div>
          <p className={styles.ctaAddress}>
            2nd Floor, S.S Towers, Kasturi Nagar, Bengaluru, Karnataka 560043<br />
            📞 +91 9742314395 &nbsp;·&nbsp; Mon–Sat 9:30 AM – 6:30 PM
          </p>
        </div>
      </section>
    </div>
  );
}
