import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { scrollToSection } from '@/utils/scroll';

/**
 * Smooth-scrolls to the URL hash (e.g. /#contact or /?plan=…#contact) once the
 * lazy-loaded sections have mounted. Rendered after them inside <Suspense>.
 * A second pass corrects for late layout shifts (images, fonts).
 */
export default function ScrollToHash() {
  const { hash, key } = useLocation();

  useEffect(() => {
    const id = decodeURIComponent(hash.slice(1));
    if (!id) return undefined;
    const first = requestAnimationFrame(() => scrollToSection(id));
    const settle = setTimeout(() => {
      const el = document.getElementById(id);
      if (el && Math.abs(el.getBoundingClientRect().top - 72) > 12) scrollToSection(id);
    }, 900);
    return () => {
      cancelAnimationFrame(first);
      clearTimeout(settle);
    };
  }, [hash, key]);

  return null;
}
