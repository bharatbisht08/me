import { useEffect, useRef } from 'react';
import { animate, useInView, useReducedMotion } from 'framer-motion';

/**
 * Counts from 0 up to `value` the first time it scrolls into view.
 * Writes to the DOM directly so a count-up doesn't re-render React every frame.
 */
export default function AnimatedCounter({
  value,
  prefix = '',
  suffix = '',
  duration = 1.6,
  enabled = true,
  className,
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const reduceMotion = useReducedMotion();
  const decimals = Number.isInteger(value) ? 0 : String(value).split('.')[1]?.length ?? 0;
  const format = (n) => `${prefix}${n.toFixed(decimals)}${suffix}`;

  useEffect(() => {
    const node = ref.current;
    if (!node || !inView || !enabled) return undefined;
    if (reduceMotion) {
      node.textContent = format(value);
      return undefined;
    }
    const controls = animate(0, value, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => {
        node.textContent = format(latest);
      },
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, enabled, value, duration, reduceMotion]);

  return (
    <span className={className}>
      <span ref={ref} aria-hidden="true">
        {format(0)}
      </span>
      <span className="sr-only">{format(value)}</span>
    </span>
  );
}
