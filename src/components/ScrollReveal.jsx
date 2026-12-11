import { useEffect, useRef } from 'react';
import styles from './ScrollReveal.module.css';

export default function ScrollReveal({ children, delay = 0, direction = 'up', className = '' }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.style.transitionDelay = `${delay}ms`;
          el.classList.add(styles.visible);
          observer.unobserve(el);
        }
      },
      { threshold: 0.08 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [delay]);

  const dirClass = {
    up: styles.fromUp,
    down: styles.fromDown,
    left: styles.fromLeft,
    right: styles.fromRight,
  }[direction] || styles.fromUp;

  return (
    <div ref={ref} className={`${styles.reveal} ${dirClass} ${className}`}>
      {children}
    </div>
  );
}
