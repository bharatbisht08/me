import { motion } from 'framer-motion';
import { cn } from '@/utils/cn';

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: i * 0.08 },
  }),
};

/**
 * SectionHeading
 *
 *   <SectionHeading index="01" label="About" title="..." subtitle="..." />
 *   → renders the eyebrow as "// 01. ABOUT"
 *
 * Pass a section object from data directly: <SectionHeading {...sections.about} />
 */
export default function SectionHeading({
  index,
  label,
  title,
  subtitle,
  align = 'left',
  as: Heading = 'h2',
  className,
}) {
  const eyebrow = [index && `${index}.`, label].filter(Boolean).join(' ');
  const centered = align === 'center';

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
      className={cn('mb-12 md:mb-16', centered && 'mx-auto text-center', className)}
    >
      {eyebrow && (
        <motion.p
          variants={fadeUp}
          custom={0}
          className="mb-4 font-mono text-xs font-medium uppercase tracking-[0.14em] text-accent-hover"
        >
          <span className="text-fg-muted">//</span> {eyebrow}
        </motion.p>
      )}
      <motion.div variants={fadeUp} custom={1}>
        <Heading className="text-balance text-3xl font-semibold leading-[1.1] tracking-tightest md:text-5xl">
          {title}
        </Heading>
      </motion.div>
      {subtitle && (
        <motion.p
          variants={fadeUp}
          custom={2}
          className={cn(
            'mt-4 max-w-2xl text-base leading-relaxed text-fg-secondary md:text-lg',
            centered && 'mx-auto',
          )}
        >
          {subtitle}
        </motion.p>
      )}
    </motion.div>
  );
}
