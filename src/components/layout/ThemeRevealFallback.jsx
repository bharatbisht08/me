import { useEffect, useRef } from 'react';

/**
 * Circular theme reveal for browsers without the View Transitions API.
 * A full-screen layer painted in the NEW theme's background (via the `.light`
 * / `.dark` class, so colours come from the same CSS variables) grows from the
 * toggle as a clip-path circle. Once it covers the screen, `onCovered` switches
 * the theme underneath; the layer then fades out and `onDone` cleans up.
 */
export default function ThemeRevealFallback({ reveal, duration, easing, onCovered, onDone }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !reveal) return undefined;
    const { x, y, radius } = reveal;
    let active = true;
    let covered = false;

    const cover = () => {
      if (!covered) {
        covered = true;
        onCovered();
      }
    };

    el.animate(
      { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
      { duration, easing, fill: 'forwards' },
    )
      .finished.then(() => {
        if (!active) return undefined;
        cover();
        return el.animate({ opacity: [1, 0] }, { duration: 250, easing: 'ease-out', fill: 'forwards' }).finished;
      })
      .then(() => active && onDone())
      .catch(() => {
        if (!active) return;
        cover();
        onDone();
      });

    return () => {
      active = false;
    };
    // Each reveal runs once, keyed by its id.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reveal?.id]);

  if (!reveal) return null;

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`${reveal.to} pointer-events-none fixed inset-0 z-[94] bg-bg`}
      style={{ clipPath: `circle(0px at ${reveal.x}px ${reveal.y}px)` }}
    />
  );
}
