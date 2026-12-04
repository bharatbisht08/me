/**
 * Smooth-scroll helpers built on the browser's native smooth scrolling.
 * (Native scrolling cooperates with `scroll-behavior: smooth` on <html>;
 * JS-driven step animations fight with it and land short on long jumps.)
 */

/** Height of the fixed navbar; scroll targets land just below it. */
export const NAV_HEIGHT = 72;

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

const behavior = () => (prefersReducedMotion() ? 'auto' : 'smooth');

/**
 * Smooth-scroll to a section by its element id (e.g. "projects").
 * Returns false when the section isn't rendered (sections are added incrementally).
 */
export function scrollToSection(id) {
  const el = id && document.getElementById(id);
  if (!el) return false;
  const top = el.getBoundingClientRect().top + window.scrollY - NAV_HEIGHT;
  window.scrollTo({ top: Math.max(0, top), behavior: behavior() });
  history.replaceState(null, '', `#${id}`);
  return true;
}

/** Smooth-scroll to the top of the page. */
export function scrollToTop() {
  window.scrollTo({ top: 0, behavior: behavior() });
  history.replaceState(null, '', window.location.pathname + window.location.search);
}
