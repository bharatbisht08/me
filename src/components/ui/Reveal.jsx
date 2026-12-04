import { motion } from 'framer-motion';
import { fadeUp, stagger } from '@/utils/motion';

/**
 * Fades its content up the first time it scrolls into view.
 * Use `stagger` to reveal direct <Reveal.Item> children one after another.
 */
export default function Reveal({
  as = 'div',
  delay = 0,
  staggerChildren,
  className,
  children,
  ...props
}) {
  const Component = motion[as] ?? motion.div;
  const variants = staggerChildren ? stagger(staggerChildren, delay) : fadeUp;

  return (
    <Component
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
      variants={variants}
      custom={staggerChildren ? undefined : delay / 0.08}
      className={className}
      {...props}
    >
      {children}
    </Component>
  );
}

/** Child of a staggered <Reveal>. */
function RevealItem({ as = 'div', className, children, ...props }) {
  const Component = motion[as] ?? motion.div;
  return (
    <Component variants={fadeUp} className={className} {...props}>
      {children}
    </Component>
  );
}

Reveal.Item = RevealItem;
