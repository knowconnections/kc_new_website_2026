import { useState } from 'react';
import styles from './Events.module.css';
import SEO from '../components/SEO';

const galleryItems = [
  { id: 1, type: 'image', category: 'conference', src: '/event-1.webp', alt: 'Bengaluru Tech Summit Booth', label: 'Bengaluru Tech Summit 2026' },
  { id: 2, type: 'image', category: 'conference', src: '/event-2.webp', alt: 'KnowConnections Team at BTS 2026', label: 'BTS 2026 — Team KnowConnections' },
  { id: 3, type: 'image', category: 'conference', src: '/event-3.webp', alt: 'KnowConnections Booth at Tech Summit', label: 'KnowConnections Booth — Tech Summit' },
  { id: 4, type: 'image', category: 'conference', src: '/event-4.jpg', alt: 'KnowConnections Booth with Visitors', label: 'KC Booth — Live Demos & Networking' },
  { id: 5, type: 'image', category: 'meetup', src: '/event-5.jpg', alt: 'BNI Bangalore Members Day', label: 'BNI Bangalore Members Day 2026' },
  { id: 6, type: 'image', category: 'meetup', src: '/event-6.webp', alt: 'KC Team Dinner', label: 'KC Team Meetup & Dinner' },
  { id: 7, type: 'image', category: 'conference', src: '/event-7.webp', alt: 'Networking at Bengaluru Tech Summit', label: 'BTS 2026 — Networking Moments' },
  { id: 8, type: 'image', category: 'meetup', src: '/event-8.webp', alt: 'KC Team Birthday Celebration', label: 'Team Birthday Celebration' },
  { id: 9, type: 'image', category: 'meetup', src: '/event-9.webp', alt: 'KC Team Lunch', label: 'Team Lunch Together' },
  { id: 10, type: 'image', category: 'meetup', src: '/event-10.webp', alt: 'KC Team Festive Celebration', label: 'Team Festive Celebration' },
  { id: 11, type: 'image', category: 'meetup', src: '/event-11.webp', alt: 'KC Team Office Celebration', label: 'Office Celebration Moment' },
];

const videos = [
  {
    id: 6,
    title: 'KnowConnections at the Event',
    desc: 'Behind the scenes at a KnowConnections event — live demos, real conversations, and meaningful connections.',
    thumb: '',
    localVideo: '/event-video-1.mp4',
    href: '',
    duration: '',
  },
  {
    id: 7,
    title: 'KC Team Celebration',
    desc: 'A special moment with the KnowConnections team — festive vibes, great energy, and the people behind the product.',
    thumb: '',
    localVideo: '/event-video-2.mp4',
    href: '',
    duration: '',
  },
  {
    id: 1,
    title: 'Bengaluru Tech Summit',
    desc: 'KnowConnections at the Bengaluru Tech Summit — networking, demos, and real connections.',
    thumb: 'https://img.youtube.com/vi/16jvj_v1D4A/maxresdefault.jpg',
    youtubeId: '16jvj_v1D4A',
    href: 'https://www.youtube.com/watch?v=16jvj_v1D4A',
    duration: '',
  },
  {
    id: 5,
    title: 'KnowConnections at Kannadigara Vyapaara Vedike Varshikotsava 2026',
    desc: 'Excited to join an event bringing together entrepreneurs, business owners, and professionals under one roof — visit us at Stall No. 3!',
    thumb: 'https://img.youtube.com/vi/0Ta3vsgBVzI/maxresdefault.jpg',
    youtubeId: '0Ta3vsgBVzI',
    href: 'https://www.youtube.com/watch?v=0Ta3vsgBVzI',
    duration: '0:49',
  },
];

const filters = ['All', 'Meetup', 'Conference', 'Workshop'];

const gradients = [
  'linear-gradient(135deg,#667eea,#764ba2)',
  'linear-gradient(135deg,#f093fb,#f5576c)',
  'linear-gradient(135deg,#4facfe,#00f2fe)',
  'linear-gradient(135deg,#43e97b,#38f9d7)',
  'linear-gradient(135deg,#fa709a,#fee140)',
  'linear-gradient(135deg,#a18cd1,#fbc2eb)',
  'linear-gradient(135deg,#fccb90,#d57eeb)',
  'linear-gradient(135deg,#e0c3fc,#8ec5fc)',
  'linear-gradient(135deg,#f9d423,#ff4e50)',
];

const videoGrads = [
  'linear-gradient(135deg,#1a1a2e,#16213e)',
  'linear-gradient(135deg,#0f0c29,#302b63)',
  'linear-gradient(135deg,#141e30,#243b55)',
  'linear-gradient(135deg,#200122,#6f0000)',
];

export default function Events() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [lightbox, setLightbox] = useState(null);
  const [activeVideo, setActiveVideo] = useState(null);

  const filtered = activeFilter === 'All'
    ? galleryItems
    : galleryItems.filter(g => g.category === activeFilter.toLowerCase());

  return (
    <div className={styles.page}>
      <SEO
        title="Events — KnowConnect at Tech & Business Summits"
        description="See KnowConnect in action at leading tech conferences, business summits, and networking events across India. Photos, videos, and highlights."
        canonical="/events"
        keywords="KnowConnect events, networking events India, tech summit, business conference, digital card event"
      />

      {/* ── Hero ── */}
      <section className={styles.hero}>
        <div className={styles.heroBg} />
        <div className={styles.heroContent}>
          <span className={styles.heroTag}>Events & Gallery</span>
          <h1 className={styles.heroTitle}>Where Connections<br /><span className={styles.heroAccent}>Come to Life</span></h1>
          <p className={styles.heroSub}>From community meetups to industry summits — relive every moment, watch our videos, and be part of the next one.</p>
          <a href="https://www.youtube.com/@KnowConnections" target="_blank" rel="noopener noreferrer" className={styles.heroCta}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
            Watch on YouTube
          </a>
        </div>
        <div className={styles.heroOrbs}>
          <div className={styles.orb1} />
          <div className={styles.orb2} />
          <div className={styles.orb3} />
        </div>
      </section>

      {/* ── Gallery ── */}
      <section className={styles.section}>
        <div className={styles.inner}>
          <div className={styles.sectionHead}>
            <h2 className={styles.sectionTitle}>Photo Gallery</h2>
            <p className={styles.sectionSub}>Moments from our events across India</p>
          </div>

          <div className={styles.filters}>
            {filters.map(f => (
              <button
                key={f}
                className={`${styles.filterBtn} ${activeFilter === f ? styles.filterActive : ''}`}
                onClick={() => setActiveFilter(f)}
              >{f}</button>
            ))}
          </div>

          <div className={styles.gallery}>
            {filtered.map((item, i) => (
              <div
                key={item.id}
                className={styles.galleryCard}
                onClick={() => setLightbox(item)}
                style={{ animationDelay: `${i * 0.07}s` }}
              >
                <div className={styles.galleryImg} style={{ background: gradients[item.id - 1] }}>
                  {item.src && (
                    <img src={item.src} alt={item.alt} onError={e => { e.target.style.display = 'none'; }} />
                  )}
                  <div className={styles.galleryOverlay}>
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/><path d="M11 8v6M8 11h6"/></svg>
                  </div>
                </div>
                <div className={styles.galleryLabel}>
                  <span className={styles.galleryTag}>{item.category}</span>
                  <p>{item.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Videos ── */}
      <section className={`${styles.section} ${styles.sectionDark}`}>
        <div className={styles.inner}>
          <div className={styles.sectionHead}>
            <h2 className={styles.sectionTitle}>Videos</h2>
            <p className={styles.sectionSub}>Watch demos, event recaps, and feature explainers</p>
          </div>

          <div className={styles.videos}>
            {videos.map((v, i) => (
              <div
                key={v.id}
                className={styles.videoCard}
                style={{ animationDelay: `${i * 0.1}s` }}
                onClick={() => (v.youtubeId || v.localVideo) ? setActiveVideo(v) : window.open(v.href, '_blank')}
              >
                <div className={styles.videoThumb} style={{ background: videoGrads[i % videoGrads.length] }}>
                  {v.thumb && (
                    <img src={v.thumb} alt={v.title} onError={e => { e.target.style.display = 'none'; }} />
                  )}
                  <div className={styles.playBtn}>
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
                  </div>
                  <span className={styles.duration}>{v.duration}</span>
                </div>
                <div className={styles.videoInfo}>
                  <h3 className={styles.videoTitle}>{v.title}</h3>
                  <p className={styles.videoDesc}>{v.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className={styles.ytCta}>
            <a href="https://www.youtube.com/@KnowConnections" target="_blank" rel="noopener noreferrer" className={styles.ytBtn}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
              See All Videos on YouTube
            </a>
          </div>
        </div>
      </section>

      {/* ── Video Modal ── */}
      {activeVideo && (
        <div className={styles.lightbox} onClick={() => setActiveVideo(null)}>
          <button className={styles.lightboxClose} onClick={() => setActiveVideo(null)}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M18 6 6 18M6 6l12 12"/></svg>
          </button>
          <div className={styles.videoModal} onClick={e => e.stopPropagation()}>
            {activeVideo.localVideo ? (
              <video
                src={activeVideo.localVideo}
                autoPlay
                controls
                className={styles.videoIframe}
              />
            ) : (
              <iframe
                src={`https://www.youtube.com/embed/${activeVideo.youtubeId}?autoplay=1`}
                title={activeVideo.title}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className={styles.videoIframe}
              />
            )}
            <div className={styles.lightboxCaption}>
              <p>{activeVideo.title}</p>
            </div>
          </div>
        </div>
      )}

      {/* ── Lightbox ── */}
      {lightbox && (
        <div className={styles.lightbox} onClick={() => setLightbox(null)}>
          <button className={styles.lightboxClose} onClick={() => setLightbox(null)}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M18 6 6 18M6 6l12 12"/></svg>
          </button>
          <div className={styles.lightboxImg} style={{ background: gradients[lightbox.id - 1] }} onClick={e => e.stopPropagation()}>
            {lightbox.src && (
              <img src={lightbox.src} alt={lightbox.alt} onError={e => { e.target.style.display = 'none'; }} />
            )}
            <div className={styles.lightboxCaption}>
              <span className={styles.galleryTag}>{lightbox.category}</span>
              <p>{lightbox.label}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
