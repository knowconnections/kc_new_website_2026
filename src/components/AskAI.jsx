import { useState, useEffect } from 'react';
import { useInView } from '../hooks/useInView';
import styles from './AskAI.module.css';
import RevealHeading from './RevealHeading';

const prompts = [
  { q: "Who should I follow up with this week?",           a: "You have 3 hot leads: Priya (last contact 5 days), Ravi (demo pending), and Sarah (proposal sent). Want me to draft messages for each?" },
  { q: "Schedule a meeting with Marco for Friday at 3pm",  a: "Done! Meeting with Marco Silva (Figma) scheduled for Friday 3:00 PM. Calendar invite sent. I added context from your last conversation about the design system project." },
  { q: "Show me leads from the fintech industry",          a: "Found 12 fintech leads. Top 3 by engagement: Aisha Khan (94% match, Stripe), David Park (Revolut, interested), Mia Tan (Wise, warm). Open pipeline?" },
  { q: "Scan this visiting card and add to contacts",      a: "Scanned! Added: James Okafor, CTO at Watershed, +91 98201 XXXXX. Enriched with LinkedIn. Set a follow-up reminder?" },
];

const capabilities = [
  { text: 'Schedule meetings with any contact instantly' },
  { text: 'Surface hot leads that need your attention' },
  { text: 'Draft personalized follow-up messages' },
  { text: 'Generate activity and pipeline reports' },
  { text: 'Search and filter contacts with natural language' },
  { text: 'Manage follow-up queue across all contacts' },
];

export default function AskAI() {
  const [active, setActive] = useState(0);
  const [typing, setTyping] = useState(true);
  const [ref, visible] = useInView(0.1);

  useEffect(() => {
    setTyping(true);
    const t = setTimeout(() => setTyping(false), 1200);
    return () => clearTimeout(t);
  }, [active]);

  useEffect(() => {
    if (!visible) return;
    setActive(0);
    const interval = setInterval(() => {
      setActive(p => (p + 1) % prompts.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [visible]);

  return (
    <section id="ai" className={styles.section}>
      <div className={styles.glow} aria-hidden="true" />
      <div
        ref={ref}
        className={`${styles.inner} reveal ${visible ? 'in-view' : ''}`}
      >
        <div className={styles.content}>
          <p className={styles.eyebrow}>Ask AI</p>
          <RevealHeading className={styles.title}>
            One AI to rule<br />
            <span className={styles.gradient}>all 17 features</span>
          </RevealHeading>
          <p className={styles.desc}>
            Ask KC AI anything in plain language. It understands your contacts, your calendar, your leads, and your history — and takes action on your behalf.
          </p>
          <ul className={styles.caps}>
            {capabilities.map(c => (
              <li key={c.text} className={styles.cap}>
                {c.text}
              </li>
            ))}
          </ul>
          <div className={styles.tabs}>
            {prompts.map((p, i) => (
              <button
                key={i}
                className={`${styles.promptTab} ${i === active ? styles.promptTabActive : ''}`}
                onClick={() => setActive(i)}
                aria-label={`Example ${i + 1}`}
              />
            ))}
          </div>
        </div>

        <div className={styles.chat}>
          <div className={styles.chatHeader}>
            <span className={styles.chatDot} style={{ background: '#ef4444' }} />
            <span className={styles.chatDot} style={{ background: '#f59e0b' }} />
            <span className={styles.chatDot} style={{ background: '#22c55e' }} />
            <span className={styles.chatTitle}>Ask AI</span>
            <span className={styles.chatBadge}>Live</span>
          </div>

          <div className={styles.chatBody}>
            <div className={styles.chatHistory}>
              {prompts.slice(0, active).map((p, i) => (
                <div key={i} className={styles.chatPair}>
                  <div className={styles.userMsg}>{p.q}</div>
                  <div className={styles.aiMsg}>{p.a}</div>
                </div>
              ))}
            </div>

            <div className={styles.chatCurrent} key={active}>
              <div className={styles.userMsg}>{prompts[active].q}</div>
              {typing ? (
                <div className={styles.typing}>
                  <span /><span /><span />
                </div>
              ) : (
                <div className={`${styles.aiMsg} ${styles.aiMsgNew}`}>
                  {prompts[active].a}
                </div>
              )}
            </div>
          </div>

          <div className={styles.chatInput}>
            <input
              type="text"
              placeholder="Ask AI anything about your business..."
              className={styles.input}
              readOnly
            />
            <button className={styles.sendBtn} aria-label="Send">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/></svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
