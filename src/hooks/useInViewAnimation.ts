import { useEffect, useRef, useState } from 'react';

/**
 * Fires a one-time IntersectionObserver so an element animates the first time
 * it scrolls into view. Returns a ref to attach to the element and a boolean
 * describing whether it is (or has ever been) in view.
 *
 * Usage:
 *   const { ref, inView } = useInViewAnimation();
 *   <div ref={ref} className={inView ? 'animate-fade-in-up' : 'opacity-0'} />
 */
export function useInViewAnimation<T extends HTMLElement = HTMLDivElement>(
  threshold = 0.1,
) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setInView(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, inView };
}
