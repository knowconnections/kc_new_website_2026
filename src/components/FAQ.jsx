import { useState } from 'react';
import { useInView } from '../hooks/useInView';
import styles from './FAQ.module.css';
import RevealHeading from './RevealHeading';

const faqs = [
  {
    q: 'What is a 3D Digital Card and how is it different from a regular contact card?',
    a: 'A 3D Digital Card is an interactive, visually rich version of your business card. Unlike traditional flat contacts, it includes live links, location, social profiles, and updates in real-time — offering a complete and engaging way to introduce yourself.',
  },
  {
    q: 'Can I save contacts who are not using the KC app?',
    a: 'Yes! You can save and manage contacts from both KC and non-KC users. For non-KC users, you can add details like tags, notes, reminders, and even reference sources — keeping everything organized in one place.',
  },
  {
    q: 'How does the app remind me to follow up with contacts?',
    a: 'Our built-in AI nudges gently remind you about follow-ups based on your interaction history. You can set custom reminders or let the system suggest actions based on tags and notes.',
  },
  {
    q: 'Is my contact and communication data secure?',
    a: 'Absolutely. We use advanced encryption and multi-layer security to ensure all your personal and professional data remains protected and private at all times.',
  },
  {
    q: 'What happens if someone views or shares my card?',
    a: 'You get notified when your card is viewed or shared. In enterprise mode, you can see detailed analytics such as who viewed it, when, and from where — empowering smarter relationship tracking.',
  },
];

export default function FAQ() {
  const [open, setOpen] = useState(0);
  const [leftRef, leftVisible] = useInView(0.1);
  const [rightRef, rightVisible] = useInView(0.05);

  return (
    <section className={styles.section}>
      <div className={styles.inner}>

        {/* ── Left panel ── */}
        <div ref={leftRef} className={`${styles.left} reveal ${leftVisible ? 'in-view' : ''}`}>
          <span className={styles.eyebrow}>FAQ</span>
          <RevealHeading className={styles.heading}>
            Got questions?<br />
            <span className={styles.headingAccent}>We've got answers.</span>
          </RevealHeading>
          <p className={styles.desc}>
            Everything you need to know about Know Connections. Can't find what you're looking for? Reach out to our team.
          </p>
          <a href="mailto:support@knowconnections.com" className={styles.contactCard}>
            <span className={styles.contactIcon}>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M2.5 5.5A1.5 1.5 0 014 4h12a1.5 1.5 0 011.5 1.5v9A1.5 1.5 0 0116 16H4a1.5 1.5 0 01-1.5-1.5v-9zm1.5 0v.511l6 3.6 6-3.6V5.5a.5.5 0 00-.5-.5H4a.5.5 0 00-.5.5zm0 1.822V14.5a.5.5 0 00.5.5h12a.5.5 0 00.5-.5V7.322l-5.78 3.468a.75.75 0 01-.78 0L4 7.322z" fill="currentColor"/>
              </svg>
            </span>
            <div>
              <p className={styles.contactLabel}>Still have questions?</p>
              <p className={styles.contactEmail}>support@knowconnections.com</p>
            </div>
            <span className={styles.contactArrow}>→</span>
          </a>
        </div>

        {/* ── Right accordion ── */}
        <div ref={rightRef} className={`${styles.right} reveal ${rightVisible ? 'in-view' : ''}`}>
          {faqs.map((faq, i) => {
            const isOpen = open === i;
            return (
              <div key={i} className={`${styles.item} ${isOpen ? styles.itemOpen : ''}`}>
                <button
                  className={styles.question}
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                >
                  <span className={styles.qText}>{faq.q}</span>
                  <span className={styles.toggle} aria-hidden>
                    {isOpen
                      ? <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M3 9h12" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round"/></svg>
                      : <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M9 3v12M3 9h12" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round"/></svg>
                    }
                  </span>
                </button>
                <div className={styles.answerWrap}>
                  <p className={styles.answer}>{faq.a}</p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
