import { useState } from 'react';
import { useInView } from '../hooks/useInView';
import styles from './FeatureExplorer.module.css';

const tabs = [
  {
    id: 'connect',
    label: 'Connect & Share',
    color: '#10b981',
    features: [
      { id: 'dialpad',  icon: 'ðŸ“ž', title: 'KC Dialpad', subtitle: 'Smart calling with mutual connect', desc: "See mutual connections the moment you dial. The KC Dialpad shows you who you both know before the call connects â€” so you're always prepared and the conversation starts warm.", points: ['Mutual connection display on every call', 'One-tap call logging to contact history', 'Smart caller ID with KC profile data'] },
      { id: 'scanner',  icon: 'ðŸ“·', title: 'AI Scanner', subtitle: 'Scan any card in under 3 seconds', desc: "Point your camera at any visiting card. Our AI reads every field â€” name, company, phone, email, social â€” and adds a fully enriched contact to your network instantly.", points: ['Works in any language and font', 'Auto-enriches with public profile data', 'Instant duplicate detection'] },
      { id: 'digicard', icon: 'ðŸªª', title: 'Digital Business Card', subtitle: 'Your full story in one share', desc: "Share your complete professional profile â€” photo, designation, company, links, portfolio â€” with a single tap or QR scan. The recipient gets everything, no app download needed.", points: ['Custom-branded card with your colors', 'Track who viewed and saved your card', 'No app needed for the recipient'] },
      { id: 'nfc',      icon: 'ðŸ“¡', title: 'NFC Card', subtitle: 'Tap to share. Nothing else.', desc: "A sleek physical card with embedded NFC. Tap it to any modern phone and your full digital profile appears instantly. Update your info anytime â€” the card never changes.", points: ['Works with any NFC-enabled phone', 'Update your profile, same card forever', 'Elegant metal or PVC options'] },
      { id: 'minisite', icon: 'ðŸŒ', title: 'Mini Website', subtitle: 'Your business presence, online in minutes', desc: "Get a clean, professional mini website for your business â€” without a developer. Show your services, products, team, and add an inquiry form that feeds directly into your KC inbox.", points: ['Custom URL for your business', 'Product and service showcase', 'Enquiry form connects to KC inbox'] },
    ],
  },
  {
    id: 'communicate',
    label: 'Communicate',
    color: '#0ea5e9',
    features: [
      { id: 'messages',  icon: 'ðŸ’¬', title: 'Messages', subtitle: 'Enterprise messaging done right', desc: "Built for business professionals. End-to-end encrypted conversations, organized by contact and project, with voice notes, file sharing, and read receipts. Far more structured than WhatsApp.", points: ['E2E encrypted business conversations', 'Organized by contact, project, and team', 'Voice notes, files, images, and links'] },
      { id: 'notes',     icon: 'ðŸ“', title: 'Contact Notes', subtitle: 'Context-aware notes per contact', desc: "Every note you take is tied to a specific contact. When you open that person's profile, you see all your notes, key points from meetings, and what you promised to follow up on.", points: ['Notes attached to individual contacts', 'Timeline view of all interactions', 'Set reminders directly in the note'] },
      { id: 'followup',  icon: 'ðŸ”„', title: 'AI Followup', subtitle: 'Convert hot leads with AI precision', desc: "AI analyzes your contact interactions â€” messages, meetings, notes â€” and surfaces exactly who needs a follow-up and when. With smart message suggestions so you always send the right thing.", points: ['AI-prioritized follow-up queue', 'Message suggestions for each context', 'Converts warm contacts to paying clients'] },
      { id: 'appts',     icon: 'ðŸ•', title: 'Book Appointment', subtitle: 'Let contacts schedule themselves', desc: "Share your booking link and let anyone schedule a slot that works for both of you. Auto-confirmed, synced to your calendar, with reminder messages sent automatically.", points: ['Public booking link to share anywhere', 'Real-time calendar sync', 'Automated confirmation and reminders'] },
    ],
  },
  {
    id: 'manage',
    label: 'Manage & Track',
    color: '#f59e0b',
    features: [
      { id: 'calendar',   icon: 'ðŸ“…', title: 'Calendar', subtitle: 'Own your time completely', desc: "Your unified scheduling hub. Every meeting, follow-up appointment, and task lives here. Color-coded by type, with one-click join for video calls.", points: ['Unified view across all KC activities', 'Color-coded meetings and follow-ups', 'One-click video call join'] },
      { id: 'leads',      icon: 'ðŸŽ¯', title: 'Leads Management', subtitle: 'Pipeline CRM built into KC', desc: "Turn your contacts into a managed sales pipeline. Move leads through stages, assign deal values, track win rates, and see real-time alerts when you need to act.", points: ['Visual kanban pipeline', 'Deal value and probability tracking', 'Real-time hot-lead alerts'] },
      { id: 'enquiries',  icon: 'ðŸ“¥', title: 'Enquiries', subtitle: 'One inbox. Every source.', desc: "All inquiries â€” from your mini website, digital card, QR code, and NFC tap â€” land in one organized inbox. Respond, assign, or convert to a lead in seconds.", points: ['Single inbox from all channels', 'One-click lead conversion', 'Source tracking per enquiry'] },
      { id: 'contacts',   icon: 'ðŸ“’', title: 'Rich Contacts', subtitle: '50+ filters. Total clarity.', desc: "Your phonebook can filter by name. KC filters by 50+ attributes: industry, location, last interaction, lead status, tags, source, and anything you define.", points: ['50+ smart filter attributes', 'Custom tags and segment groups', 'Full interaction history per contact'] },
      { id: 'meeting',    icon: 'ðŸ¤', title: 'Meeting Schedule', subtitle: 'Scheduling in one tap', desc: "Schedule a meeting with any contact directly from KC. It drafts the invite, syncs both calendars, and sends automated reminders â€” you just confirm and go.", points: ['In-app scheduling with any contact', 'Dual calendar sync (Google & Outlook)', 'Automated pre-meeting reminders'] },
    ],
  },
  {
    id: 'ai',
    label: 'AI & Analytics',
    color: '#7C98F5',
    features: [
      { id: 'askai',     icon: 'âœ¦', title: 'Ask AI', subtitle: 'Your all-in-one AI assistant', desc: "Ask anything. \"Schedule a meeting with Priya for Friday.\" \"Who are my hottest leads this week?\" \"Draft a follow-up for Marco.\" KC AI controls every feature through natural conversation.", points: ['Natural language control of all features', 'Cross-feature intelligence and insights', 'Proactive suggestions based on your activity'] },
      { id: 'analytics', icon: 'ðŸ“Š', title: 'Analytics', subtitle: 'Know exactly what is working', desc: "Activity reports, lead conversion funnels, connection growth curves, and message engagement â€” all in one dashboard. Know exactly which activities are generating business.", points: ['Weekly activity and achievement reports', 'Lead conversion funnel visualization', 'Network growth and health tracking'] },
      { id: 'webkc',     icon: 'ðŸ–¥ï¸', title: 'Web KC', subtitle: 'All features. Bigger screen.', desc: "The complete KC experience on your browser â€” with additional power tools built for the web: bulk contact import/export, advanced CRM workflows, team collaboration, and more.", points: ['All 17 mobile features on web', 'Bulk lead export (CSV, Excel)', 'Team dashboard and collaboration tools'] },
    ],
  },
];

function FeatureDetail({ feature }) {
  return (
    <div className={styles.detail}>
      <h3 className={styles.detailTitle}>{feature.title}</h3>
      <p className={styles.detailSub}>{feature.subtitle}</p>
      <p className={styles.detailDesc}>{feature.desc}</p>
      <ul className={styles.points}>
        {feature.points.map(p => (
          <li key={p} className={styles.point}>
            <span className={styles.check}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
            </span>
            {p}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function FeatureExplorer() {
  const [activeTab, setActiveTab] = useState(0);
  const [activeFeature, setActiveFeature] = useState(0);
  const [ref, visible] = useInView(0.05);

  const tab = tabs[activeTab];
  const feature = tab.features[Math.min(activeFeature, tab.features.length - 1)];

  const handleTab = (i) => {
    setActiveTab(i);
    setActiveFeature(0);
  };

  return (
    <section id="explore" className={styles.section}>
      <div
        ref={ref}
        className={`${styles.inner} reveal ${visible ? 'in-view' : ''}`}
      >
        <div className={styles.header}>
          <p className={styles.eyebrow}>Feature Explorer</p>
          <h2 className={styles.title}>Explore every capability</h2>
          <p className={styles.sub}>Click any category to dive deeper into each feature.</p>
        </div>

        {/* Tab nav */}
        <div className={styles.tabs} role="tablist">
          {tabs.map((t, i) => (
            <button
              key={t.id}
              role="tab"
              aria-selected={i === activeTab}
              className={`${styles.tab} ${i === activeTab ? styles.tabActive : ''}`}
              style={{ '--tab-color': t.color }}
              onClick={() => handleTab(i)}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Explorer body */}
        <div className={styles.explorer}>
          {/* Feature list */}
          <div className={styles.list}>
            {tab.features.map((f, i) => (
              <button
                key={f.id}
                className={`${styles.listItem} ${i === activeFeature ? styles.listItemActive : ''}`}
                style={{ '--tab-color': tab.color }}
                onClick={() => setActiveFeature(i)}
              >
                <span className={styles.listIcon}>{f.icon}</span>
                <div className={styles.listText}>
                  <span className={styles.listTitle}>{f.title}</span>
                  <span className={styles.listSub}>{f.subtitle}</span>
                </div>
                <svg className={styles.listArrow} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6"/></svg>
              </button>
            ))}
          </div>

          {/* Feature detail */}
          <div className={styles.detailWrap} key={`${activeTab}-${activeFeature}`}>
            <FeatureDetail feature={feature} />
          </div>
        </div>
      </div>
    </section>
  );
}
