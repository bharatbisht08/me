import { useEffect, useRef } from 'react';
import { animate, useReducedMotion } from 'framer-motion';

/**
 * Animates smoothly from the previous value to the new one (e.g. a live
 * price total). Writes to the DOM directly — no re-render per frame.
 * Screen readers get the final value once, via a polite live region.
 */
export default function AnimatedNumber({ value, format = (n) => String(Math.round(n)), className, duration = 0.5 }) {
  const ref = useRef(null);
  const previous = useRef(value);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;
    const from = previous.current;
    previous.current = value;
    if (reduceMotion || from === value) {
      node.textContent = format(value);
      return undefined;
    }
    const controls = animate(from, value, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        node.textContent = format(v);
      },
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, reduceMotion]);

  return (
    <span className={className}>
      <span ref={ref} aria-hidden="true" className="tabular-nums">
        {format(value)}
      </span>
      <span className="sr-only" aria-live="polite">
        {format(value)}
      </span>
    </span>
  );
}
