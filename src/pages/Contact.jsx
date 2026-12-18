import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useInView } from '../hooks/useInView';
import styles from './Contact.module.css';
import SEO from '../components/SEO';

const socials = [
  { label: 'LinkedIn',  href: 'https://www.linkedin.com/company/know-connections/', icon: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
  )},
  { label: 'Instagram', href: 'https://www.instagram.com/know_connections/', icon: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
  )},
  { label: 'YouTube', href: 'https://www.youtube.com/@KnowConnections', icon: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M23.495 6.205a3.007 3.007 0 00-2.088-2.088c-1.87-.501-9.396-.501-9.396-.501s-7.507-.01-9.396.501A3.007 3.007 0 00.527 6.205a31.247 31.247 0 00-.522 5.805 31.247 31.247 0 00.522 5.783 3.007 3.007 0 002.088 2.088c1.868.502 9.396.502 9.396.502s7.506 0 9.396-.502a3.007 3.007 0 002.088-2.088 31.247 31.247 0 00.5-5.783 31.247 31.247 0 00-.5-5.805zM9.609 15.601V8.408l6.264 3.602z"/></svg>
  )},
  { label: 'Facebook', href: 'https://www.facebook.com/knowconnections7', icon: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
  )},
];

const subjects = ['Quick Query', 'Report an Issue', 'Request New Feature', 'Others'];

const testimonials = [
  { quote: 'I stopped carrying visiting cards. KC made my business meetings smarter and clutter-free.', name: 'Vinay Kumar P', company: 'Transcentre Logistics' },
  { quote: "KC is more than a card-sharing app — it's a memory bank, task manager, and CRM packed into a slick interface.", name: 'Amruth Kumar V', company: 'Plastcon Sand Pvt Ltd' },
  { quote: "KnowConnections is absolutely different from any other app. If you're serious about growing your business, this is net-worthy.", name: 'Mr. Somnath G', company: 'Dezine Shuffle' },
  { quote: "I don't just store contacts anymore — I build real connections. KC remembers when, where, and why I met someone.", name: 'Dr. Shiva Kumar', company: 'NeuSpine Clinic' },
  { quote: "Penchala Tharun — KC changed how I network at every event. It's fast, smart, and unforgettable.", name: 'Penchala Tharun', company: 'Wanderfly' },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '', agree: false });
  const [submitted, setSubmitted] = useState(false);
  const [heroRef, heroVisible] = useInView(0.1);
  const [tmRef, tmVisible] = useInView(0.05);

  useEffect(() => { window.scrollTo(0, 0); }, []);

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setForm(f => ({ ...f, [name]: type === 'checkbox' ? checked : value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <div className={styles.page}>
      <SEO
        title="Contact Us"
        description="Get in touch with the KnowConnect team. Book a demo, ask a question, or reach out via WhatsApp, email, or phone. We're here to help."
        canonical="/contact"
        keywords="contact KnowConnect, book demo, KnowConnections support, networking app contact"
      />

      {/* ── Hero ── */}
      <section className={styles.hero}>
        <div className={styles.heroBg} />
        <div ref={heroRef} className={`${styles.heroInner} reveal ${heroVisible ? 'in-view' : ''}`}>
          <p className={styles.eyebrow}>Get in Touch</p>
          <h1 className={styles.heroTitle}>Reach Out <span className={styles.accent}>To Us</span></h1>
          <p className={styles.heroSub}>Have questions about KnowConnections? Our team is ready to help you connect, collaborate, and grow.</p>
          <div className={styles.featureStrip}>
            {['Fast Response', 'Enterprise Support', 'Secure Communication', 'Dedicated Team'].map(f => (
              <span key={f} className={styles.featurePill}>
                <span className={styles.pillCheck}>✓</span> {f}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── Main grid ── */}
      <section className={styles.mainSection}>
        <div className={styles.mainGrid}>

          {/* Contact info */}
          <div className={styles.infoCol}>
            <h2 className={styles.infoTitle}>Contact Information</h2>
            <p className={styles.infoDesc}>Reach us directly or fill out the form and we'll respond within 24 hours.</p>

            <div className={styles.infoItems}>
              <a href="mailto:info@knowconnections.com" className={styles.infoItem}>
                <span className={styles.infoIcon}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                </span>
                <div>
                  <div className={styles.infoLabel}>Email</div>
                  <div className={styles.infoValue}>info@knowconnections.com</div>
                </div>
              </a>

              <a href="tel:+919742314395" className={styles.infoItem}>
                <span className={styles.infoIcon}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.65 3.44 2 2 0 0 1 3.62 1.27h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 9.08a16 16 0 0 0 6 6l1.21-1.21a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                </span>
                <div>
                  <div className={styles.infoLabel}>Phone</div>
                  <div className={styles.infoValue}>+91 97423 14395</div>
                </div>
              </a>

              <a href="https://maps.app.goo.gl/RmSaoKz4NFJt4WrQ9" target="_blank" rel="noopener noreferrer" className={styles.infoItem}>
                <span className={styles.infoIcon}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
                </span>
                <div>
                  <div className={styles.infoLabel}>Address</div>
                  <div className={styles.infoValue}>2nd Floor, S.S Towers, Plot No.160, 2nd Main Rd, East of NGEF Layout, Kasturi Nagar, Bengaluru, Karnataka 560043</div>
                </div>
              </a>

              <div className={styles.infoItem}>
                <span className={styles.infoIcon}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                </span>
                <div>
                  <div className={styles.infoLabel}>Business Hours</div>
                  <div className={styles.infoValue}>Mon – Sat · 9:30 AM – 6:30 PM</div>
                  <div className={styles.infoMuted}>Sunday & Holidays: Closed</div>
                </div>
              </div>
            </div>

            <div className={styles.socials}>
              <p className={styles.socialsLabel}>Follow Us</p>
              <div className={styles.socialLinks}>
                {socials.map(s => (
                  <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className={styles.socialBtn} aria-label={s.label}>
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Contact form */}
          <div className={styles.formCol}>
            <h2 className={styles.formTitle}>Send us a message</h2>
            <p className={styles.formDesc}>Fill out the form and our team will respond within 24 hours.</p>

            {submitted ? (
              <div className={styles.successBox}>
                <div className={styles.successIcon}>✓</div>
                <h3 className={styles.successTitle}>Message Sent!</h3>
                <p className={styles.successDesc}>Thanks for reaching out. We'll get back to you within 24 hours.</p>
                <button className={styles.successBtn} onClick={() => { setSubmitted(false); setForm({ name: '', email: '', phone: '', subject: '', message: '', agree: false }); }}>Send Another</button>
              </div>
            ) : (
              <form className={styles.form} onSubmit={handleSubmit}>
                <div className={styles.formRow}>
                  <div className={styles.formGroup}>
                    <label className={styles.label}>Full Name <span className={styles.req}>*</span></label>
                    <input className={styles.input} type="text" name="name" value={form.name} onChange={handleChange} placeholder="Your full name" required />
                  </div>
                  <div className={styles.formGroup}>
                    <label className={styles.label}>Email Address <span className={styles.req}>*</span></label>
                    <input className={styles.input} type="email" name="email" value={form.email} onChange={handleChange} placeholder="you@example.com" required />
                  </div>
                </div>
                <div className={styles.formRow}>
                  <div className={styles.formGroup}>
                    <label className={styles.label}>Phone Number <span className={styles.req}>*</span></label>
                    <input className={styles.input} type="tel" name="phone" value={form.phone} onChange={handleChange} placeholder="+91 00000 00000" required />
                  </div>
                  <div className={styles.formGroup}>
                    <label className={styles.label}>Subject <span className={styles.req}>*</span></label>
                    <select className={styles.select} name="subject" value={form.subject} onChange={handleChange} required>
                      <option value="" disabled>Select Subject</option>
                      {subjects.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                </div>
                <div className={styles.formGroup}>
                  <label className={styles.label}>Your Message <span className={styles.req}>*</span></label>
                  <textarea className={styles.textarea} name="message" value={form.message} onChange={handleChange} placeholder="Tell us how we can help…" rows={5} required />
                </div>
                <label className={styles.checkLabel}>
                  <input type="checkbox" name="agree" checked={form.agree} onChange={handleChange} required className={styles.checkbox} />
                  <span>I agree with KnowConnections <Link to="/terms" className={styles.checkLink}>Terms &amp; Conditions</Link></span>
                </label>
                <button type="submit" className={styles.submitBtn}>Send Message</button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className={styles.tmSection}>
        <div className={styles.sectionHead}>
          <p className={styles.sectionEyebrow}>Trusted by Professionals</p>
          <h2 className={styles.sectionTitle}>Discover how we've helped individuals and teams connect smarter</h2>
        </div>
        <div ref={tmRef} className={styles.tmGrid}>
          {testimonials.map((t, i) => (
            <div key={t.name} className={`${styles.tmCard} reveal ${tmVisible ? 'in-view' : ''}`} style={{ transitionDelay: `${i * 70}ms` }}>
              <p className={styles.tmQuote}>"{t.quote}"</p>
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

      {/* ── CTA ── */}
      <section className={styles.ctaSection}>
        <div className={styles.ctaInner}>
          <h2 className={styles.ctaTitle}>Join us in Transforming Professional Networking</h2>
          <p className={styles.ctaDesc}>Get to KC now — connect smarter, grow faster.</p>
          <div className={styles.ctaBtns}>
            <a href="https://apps.apple.com/in/app/know-connections/id6741457754" target="_blank" rel="noopener noreferrer" className={styles.btnPrimary}>Download on App Store</a>
            <a href="https://play.google.com/store/apps/details?id=apps.knowconnections.com&hl=en&pli=1" target="_blank" rel="noopener noreferrer" className={styles.btnOutline}>Get it on Google Play</a>
          </div>
        </div>
      </section>
    </div>
  );
}
