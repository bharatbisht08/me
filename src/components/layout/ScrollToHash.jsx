import { useEffect } from 'react';
import { scrollToSection } from '@/utils/scroll';

/**
 * Lazy-loaded sections aren't in the DOM when the browser first tries to jump
 * to a URL hash (e.g. /#projects). Rendered after them, this retries once
 * they have mounted.
 */
export default function ScrollToHash() {
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (id) requestAnimationFrame(() => scrollToSection(id));
  }, []);
  return null;
}
