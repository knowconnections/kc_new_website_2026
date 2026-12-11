import { useInView } from '../hooks/useInView';
import styles from './UseCases.module.css';
import RevealHeading from './RevealHeading';

const cases = [
  {
    color: '#6366f1',
    grad: 'linear-gradient(135deg, #6366f1 0%, #818cf8 100%)',
    emoji: '🤝',
    title: 'Networking Events',
    problem: 'You meet 20+ people, exchange paper cards, go home with a pile — and forget 90% of them within a week.',
    solution: 'AI Scanner digitises every card in seconds. Contact Notes locks in context per person. AI Follow-up builds a priority queue before the week starts.',
    outcome: 'Closed 2 deals within 3 weeks of a single conference.',
  },
  {
    color: '#10b981',
    grad: 'linear-gradient(135deg, #059669 0%, #10b981 100%)',
    emoji: '📞',
    title: 'Cold Calling',
    problem: 'Cold calls fail because there\'s no context. 80% of sales need 5+ follow-ups but most reps quit after 2.',
    solution: 'KC Dialpad shows mutual connections before you dial. Book the meeting directly from the same call with the in-app Calendar — no app switching.',
    outcome: 'Booked 7 meetings in one week vs 2 the previous month.',
  },
  {
    color: '#f97316',
    grad: 'linear-gradient(135deg, #ea580c 0%, #f97316 100%)',
    emoji: '🤖',
    title: 'Lead Follow-ups',
    problem: '60+ warm contacts going cold — no system to know who to call, when to reach out, or what to say.',
    solution: 'AI Follow-up scans interaction history, flags contacts approaching silence, and auto-drafts personalised messages timed to land before the lead goes cold.',
    outcome: '₹14L in new revenue in the first quarter using KC AI follow-ups.',
  },
  {
    color: '#0ea5e9',
    grad: 'linear-gradient(135deg, #0284c7 0%, #0ea5e9 100%)',
    emoji: '🌐',
    title: 'Building Inbound Presence',
    problem: 'No website, no CRM — just a business card and a spreadsheet. Leads come in and disappear with no way to track them.',
    solution: 'Mini Website live in 20 minutes. Digital Card QR shared via email and LinkedIn. Every enquiry lands in one organised inbox automatically.',
    outcome: 'Replaced 3 paid tools with KC. Saves ₹4,200/month.',
  },
  {
    color: '#a855f7',
    grad: 'linear-gradient(135deg, #9333ea 0%, #a855f7 100%)',
    emoji: '🎯',
    title: 'Pipeline Management',
    problem: 'Hot leads sit in WhatsApp and spreadsheets with no stage visibility. Deals die silently while you\'re busy elsewhere.',
    solution: 'Leads Management turns contacts into a live pipeline with stages and deal values. Analytics surfaces your conversion rate and shows exactly where deals stall.',
    outcome: 'Pipeline conversion rate improved by 40% in 60 days.',
  },
  {
    color: '#f43f5e',
    grad: 'linear-gradient(135deg, #e11d48 0%, #f43f5e 100%)',
    emoji: '🪪',
    title: 'Sharing Your Profile',
    problem: 'Paper cards get lost. QR codes go to a plain LinkedIn. There\'s no single link that shares your full professional identity.',
    solution: 'Digital Business Card packs your contact, social links, portfolio, and company into one tap or scan — no app needed to receive it.',
    outcome: '213 saves on average per month per active KC user.',
  },
];


function CaseCard({ c, index }) {
  const [ref, visible] = useInView(0.08);

  return (
    <div
      ref={ref}
      className={`${styles.card} reveal ${visible ? 'in-view' : ''}`}
      style={{ transitionDelay: `${index * 90}ms`, '--case-color': c.color, '--case-grad': c.grad }}
    >
      <div className={styles.cardGlow} />

      {/* Header */}
      <div className={styles.cardHeader}>
        <div className={styles.headerTop}>
          <span className={styles.cardNum}>0{index + 1}</span>
        </div>
        <h3 className={styles.cTitle}>{c.title}</h3>
      </div>

      {/* Body */}
      <div className={styles.cardBody}>

        <div className={styles.block}>
          <div className={styles.blockLabel} data-type="problem">Problem</div>
          <p className={styles.blockText}>{c.problem}</p>
        </div>

        <div className={styles.divider} />

        <div className={styles.block}>
          <div className={styles.blockLabel} data-type="solution">Solution</div>
          <p className={styles.blockText}>{c.solution}</p>
        </div>

        <div className={styles.outcome}>
          <span className={styles.outcomeText}>{c.outcome}</span>
        </div>

      </div>
    </div>
  );
}

export default function UseCases() {
  const [hRef, hVisible] = useInView(0.1);

  return (
    <section id="usecases" className={styles.section}>
      <div ref={hRef} className={`${styles.header} reveal ${hVisible ? 'in-view' : ''}`}>
        <p className={styles.eyebrow}>Real Stories</p>
        <RevealHeading className={styles.title}>Built for how business actually happens</RevealHeading>
        <p className={styles.sub}>
          Every feature solves a real problem. Here's what that looks like on the ground.
        </p>
      </div>

      <div className={styles.grid}>
        {cases.map((c, i) => <CaseCard key={c.title} c={c} index={i} />)}
      </div>
    </section>
  );
}
