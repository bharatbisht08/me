import { forwardRef } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/utils/cn';
import { hexToRgba } from '@/utils/color';
import { EASE_OUT_EXPO } from '@/utils/motion';
import { Badge, Button } from '@/components/ui';
import ProjectVisual from './ProjectVisual';

function Story({ label, text }) {
  if (!text) return null;
  return (
    <div className="grid gap-1 sm:grid-cols-[92px_1fr] sm:gap-4">
      <dt className="pt-0.5 font-mono text-[11px] uppercase tracking-[0.12em] text-fg-muted">{label}</dt>
      <dd className="text-sm leading-relaxed text-fg-secondary">{text}</dd>
    </div>
  );
}

/**
 * Large horizontal card. `reverse` puts the screenshot on the right.
 * Forwards its ref so AnimatePresence (popLayout) can measure it.
 */
const FeaturedProject = forwardRef(function FeaturedProject(
  { project, index, reverse, labels, onOpen },
  ref,
) {
  return (
    <motion.article
      ref={ref}
      layout
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12, transition: { duration: 0.2 } }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
      className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14"
    >
      {/* Screenshot */}
      <button
        type="button"
        onClick={onOpen}
        aria-label={labels.openDetails.replace('{title}', project.title)}
        className={cn('group relative block rounded-card text-left', reverse && 'lg:order-2')}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-2 rounded-[32px] opacity-60 blur-3xl sm:-inset-6 transition-opacity duration-500 group-hover:opacity-100"
          style={{ background: hexToRgba(project.color, 0.14) }}
        />
        <ProjectVisual
          project={project}
          src={project.image}
          alt={project.title}
          variant={index}
          zoomOnHover
          className="relative transition-transform duration-500 ease-out-expo group-hover:-translate-y-1"
        />
      </button>

      {/* Copy */}
      <div className={cn(reverse && 'lg:order-1')}>
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-accent-hover">
            {labels.featured}
          </p>
          {project.sample && <Badge variant="outline">{labels.sample}</Badge>}
        </div>
        <h3 className="text-balance font-heading text-2xl font-semibold tracking-tight text-fg md:text-3xl">
          {project.title}
        </h3>
        <p className="mt-3 text-base leading-relaxed text-fg-secondary">{project.summary}</p>

        <dl className="mt-6 space-y-3 border-l border-border pl-4">
          <Story label={labels.problem} text={project.problem} />
          <Story label={labels.solution} text={project.solution} />
          <Story label={labels.result} text={project.result} />
        </dl>

        {project.results?.length > 0 && (
          <dl className="mt-6 grid grid-cols-3 gap-px overflow-hidden rounded-card border border-border bg-border">
            {project.results.map((r) => (
              <div key={r.label} className="flex flex-col gap-1 bg-bg-surface px-3 py-3.5 sm:px-4">
                <dt className="order-2 text-[11px] leading-tight text-fg-muted sm:text-xs">{r.label}</dt>
                <dd className="order-1 font-heading text-xl font-semibold tracking-tight text-fg sm:text-2xl">
                  {r.value}
                </dd>
              </div>
            ))}
          </dl>
        )}

        <div className="mt-6 flex flex-wrap gap-1.5">
          {project.tech.map((t) => (
            <Badge key={t} mono>
              {t}
            </Badge>
          ))}
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          {project.liveUrl && (
            <Button href={project.liveUrl} external rightIcon="arrow-up-right">
              {labels.live}
            </Button>
          )}
          {project.repoUrl && (
            <Button href={project.repoUrl} external variant="secondary" leftIcon="github">
              {labels.repo}
            </Button>
          )}
          <Button variant="ghost" onClick={onOpen}>
            {labels.details}
          </Button>
        </div>
      </div>
    </motion.article>
  );
});

export default FeaturedProject;
