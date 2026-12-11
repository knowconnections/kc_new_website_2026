import { useEffect, useRef } from 'react';
import styles from './RevealHeading.module.css';

/**
 * Splits heading text into per-word spans that slide up on scroll entry,
 * matching the connectmachine.ai word-reveal pattern exactly:
 *   - translateY(100%) → translateY(0)
 *   - 0.9s cubic-bezier(.16,1,.3,1)
 *   - staggered delay: baseDelay + index * 45ms
 *
 * Usage:
 *   <RevealHeading>Some heading text</RevealHeading>
 *   <RevealHeading as="h3" delay={100}>Text with <em>styled</em> words</RevealHeading>
 */
export default function RevealHeading({
  as: Tag = 'h2',
  children,
  className = '',
  delay = 0,       // base delay in ms before first word
}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add(styles.isIn);
          obs.unobserve(el);
        }
      },
      { threshold: 0.25 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  /* ── Split children into per-word spans ── */
  let wordIndex = 0;

  const wrapWord = (text, key) =>
    text
      .split(/(\s+)/)
      .map((chunk, ci) => {
        if (/^\s+$/.test(chunk)) return chunk; // keep whitespace as-is
        const i = wordIndex++;
        return (
          <span
            key={`${key}-${ci}`}
            className={styles.word}
            style={{ '--i': i, '--base': `${delay}ms` }}
          >
            {chunk}
          </span>
        );
      });

  const renderChildren = (nodes) => {
    if (typeof nodes === 'string') return wrapWord(nodes, 'root');
    if (!Array.isArray(nodes)) nodes = [nodes];
    return nodes.map((node, ni) => {
      if (typeof node === 'string') return wrapWord(node, ni);
      // <br /> passes through without consuming a word index
      if (node?.type === 'br') return <br key={ni} />;
      // JSX element (e.g. <em>, <strong>, <span>) — wrap as one animated word
      const i = wordIndex++;
      return (
        <span
          key={ni}
          className={styles.word}
          style={{ '--i': i, '--base': `${delay}ms` }}
        >
          {node}
        </span>
      );
    });
  };

  return (
    <Tag ref={ref} className={`${styles.heading} ${className}`}>
      {renderChildren(children)}
    </Tag>
  );
}
