import { useEffect, useRef } from 'react';

export default function useScrollReveal(options = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const delay = getComputedStyle(entry.target).getPropertyValue('--reveal-delay');
            if (delay) {
              setTimeout(() => entry.target.classList.add('is-visible'), parseInt(delay));
            } else {
              entry.target.classList.add('is-visible');
            }
          }
        });
      },
      { threshold: options.threshold || 0.15 }
    );

    const targets = el.querySelectorAll('[data-reveal]');
    targets.forEach((t) => observer.observe(t));

    return () => observer.disconnect();
  }, [options.threshold]);

  return ref;
}
