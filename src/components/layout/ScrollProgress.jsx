import { motion, useScroll, useSpring } from 'framer-motion';

/** Thin accent bar at the very top that tracks page scroll (transform only). */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 40, restDelta: 0.001 });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[80] h-0.5 origin-left bg-gradient-to-r from-accent via-accent-hover to-accent"
    />
  );
}
