import { useEffect, useRef, useState } from 'react';

/**
 * Scroll-triggered reveal wrapper (progressive enhancement).
 * - Content remains visible by default if IntersectionObserver is unavailable
 *   or if the user prefers reduced motion.
 * - Uses compositor-friendly transform + opacity transitions only.
 */
export default function Reveal({
  as: Component = 'div',
  variant = 'fade-up',
  delay = 0,
  threshold = 0.12,
  className = '',
  children,
  ...rest
}) {
  const ref = useRef(null);
  const [state, setState] = useState('idle'); // 'idle' | 'pending' | 'visible'

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof window === 'undefined') return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      setState('visible');
      return;
    }

    // If element is already in or above the viewport on mount, reveal immediately
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.96) {
      setState('visible');
      return;
    }

    setState('pending');

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setState('visible');
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold, rootMargin: '0px 0px -36px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  const stateClass =
    state === 'pending'
      ? 'reveal-pending'
      : state === 'visible'
      ? 'reveal-visible'
      : '';

  return (
    <Component
      ref={ref}
      data-reveal={variant}
      style={delay ? { '--reveal-delay': `${delay}ms` } : undefined}
      className={`reveal-item ${stateClass} ${className}`.trim()}
      {...rest}
    >
      {children}
    </Component>
  );
}
