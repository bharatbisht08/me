import { animateScroll, scroller } from 'react-scroll';

/** Height of the fixed navbar, used to offset scroll targets. */
export const NAV_OFFSET = -72;

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

/** Options shared by every react-scroll call so scrolling feels consistent. */
export const scrollOptions = () => ({
  smooth: prefersReducedMotion() ? false : 'easeInOutQuart',
  duration: prefersReducedMotion() ? 0 : 700,
  offset: NAV_OFFSET,
});

/** Smooth-scroll to a section by its element id (e.g. "projects"). */
export function scrollToSection(id) {
  // Sections are added incrementally; ignore targets that aren't rendered yet.
  if (!id || !document.getElementById(id)) return;
  scroller.scrollTo(id, scrollOptions());
}

/** Smooth-scroll to the top of the page. */
export function scrollToTop() {
  const { smooth, duration } = scrollOptions();
  animateScroll.scrollToTop({ smooth, duration });
}
