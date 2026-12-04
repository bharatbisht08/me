import { useEffect, useState } from 'react';

/**
 * Returns the id of the section currently under the upper-middle of the
 * viewport. Scroll-based (rather than IntersectionObserver on mount) so it
 * also tracks sections that mount later, e.g. lazy-loaded ones.
 */
export default function useActiveSection(ids = [], { line = 0.4 } = {}) {
  const [active, setActive] = useState(null);
  const key = ids.join('|');

  useEffect(() => {
    const targets = key.split('|').filter(Boolean);
    let frame = 0;

    const update = () => {
      frame = 0;
      const y = window.innerHeight * line;
      let current = null;
      for (const id of targets) {
        const el = document.getElementById(id);
        if (!el) continue;
        const { top, bottom } = el.getBoundingClientRect();
        if (top <= y && bottom > y) {
          current = id;
          break;
        }
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [key, line]);

  return active;
}
