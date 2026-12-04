import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { cn } from '@/utils/cn';
import { EASE_OUT_EXPO } from '@/utils/motion';
import { Badge, Button, Icon, Modal } from '@/components/ui';
import { MockScreen } from './ProjectVisual';

const SWIPE_THRESHOLD = 60;

function Gallery({ project, labels }) {
  // Real screenshots when provided, otherwise three generated mockups.
  const slides = project.gallery?.length
    ? project.gallery.map((src) => ({ src }))
    : project.image
      ? [{ src: project.image }]
      : [0, 1, 2].map((variant) => ({ variant }));

  const [[index, direction], setState] = useState([0, 0]);
  const count = slides.length;
  const go = (delta) => setState(([i]) => [(i + delta + count) % count, delta]);

  // Arrow keys move through the gallery while the modal is open.
  useEffect(() => {
    if (count < 2) return undefined;
    const onKey = (e) => {
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [count]);

  const slide = slides[index];

  return (
    <div className="relative">
      <div className="relative aspect-[16/10] overflow-hidden bg-bg sm:aspect-[2/1]">
        <AnimatePresence initial={false} custom={direction} mode="popLayout">
          <motion.div
            key={index}
            custom={direction}
            variants={{
              enter: (d) => ({ x: d >= 0 ? '20%' : '-20%', opacity: 0 }),
              center: { x: 0, opacity: 1 },
              exit: (d) => ({ x: d >= 0 ? '-20%' : '20%', opacity: 0 }),
            }}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
            drag={count > 1 ? 'x' : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.2}
            onDragEnd={(_, info) => {
              if (info.offset.x < -SWIPE_THRESHOLD) go(1);
              else if (info.offset.x > SWIPE_THRESHOLD) go(-1);
            }}
            className="absolute inset-0 cursor-grab active:cursor-grabbing"
          >
            {slide.src ? (
              <img
                src={slide.src}
                alt={`${project.title} — ${index + 1}/${count}`}
                draggable={false}
                className="h-full w-full object-cover object-top"
              />
            ) : (
              <MockScreen variant={slide.variant} color={project.color} />
            )}
          </motion.div>
        </AnimatePresence>

        {count > 1 && (
          <>
            {[
              { delta: -1, icon: 'chevron-left', label: labels.prevImage, side: 'left-3' },
              { delta: 1, icon: 'chevron-right', label: labels.nextImage, side: 'right-3' },
            ].map((b) => (
              <button
                key={b.icon}
                type="button"
                onClick={() => go(b.delta)}
                aria-label={b.label}
                className={cn(
                  'absolute top-1/2 z-10 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full border border-border bg-bg/70 text-fg-secondary backdrop-blur transition-colors hover:bg-bg-raised hover:text-fg',
                  b.side,
                )}
              >
                <Icon name={b.icon} size={18} />
              </button>
            ))}
          </>
        )}
      </div>

      {count > 1 && (
        <div className="flex justify-center gap-1.5 border-b border-border py-3">
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setState([i, i > index ? 1 : -1])}
              aria-label={labels.goToImage.replace('{n}', i + 1)}
              aria-current={i === index ? 'true' : undefined}
              className="grid h-5 w-5 place-items-center"
            >
              <span
                className={cn(
                  'h-1.5 rounded-full transition-all duration-300',
                  i === index ? 'w-5 bg-accent-hover' : 'w-1.5 bg-border-strong hover:bg-fg-muted',
                )}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function Section({ title, children }) {
  return (
    <section>
      <h3 className="mb-3 font-mono text-xs font-medium uppercase tracking-[0.14em] text-fg-muted">
        {title}
      </h3>
      {children}
    </section>
  );
}

function List({ items, icon }) {
  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-fg-secondary">
          <Icon name={icon} size={15} className="mt-[3px] shrink-0 text-accent-hover" />
          {item}
        </li>
      ))}
    </ul>
  );
}

export default function ProjectModal({ project, open, onClose, labels }) {
  const titleId = 'project-modal-title';

  return (
    <Modal open={open} onClose={onClose} labelledBy={titleId} className="max-w-4xl">
      {project && (
        <>
          {/* Close (first focusable element) */}
          <div className="pointer-events-none sticky top-0 z-20 flex justify-end p-3">
            <button
              type="button"
              onClick={onClose}
              aria-label={labels.close}
              className="pointer-events-auto grid h-9 w-9 place-items-center rounded-full border border-border bg-bg/80 text-fg-secondary backdrop-blur transition-colors hover:bg-bg-raised hover:text-fg"
            >
              <Icon name="close" size={16} />
            </button>
          </div>

          <div className="-mt-[60px] border-b border-border">
            <Gallery key={project.id} project={project} labels={labels} />
          </div>

          <div className="space-y-8 p-6 sm:p-8">
            <header>
              <div className="mb-3 flex flex-wrap gap-2">
                {project.featured && <Badge variant="accent">{labels.featured}</Badge>}
                {project.sample && <Badge variant="outline">{labels.sample}</Badge>}
              </div>
              <h2 id={titleId} className="font-heading text-2xl font-semibold tracking-tight sm:text-3xl">
                {project.title}
              </h2>
              <p className="mt-2 text-base leading-relaxed text-fg-secondary">{project.summary}</p>

              <dl className="mt-6 grid gap-3 sm:grid-cols-2">
                {[
                  { label: labels.role, value: project.role, icon: 'briefcase' },
                  { label: labels.duration, value: project.duration, icon: 'clock' },
                ]
                  .filter((m) => m.value)
                  .map((m) => (
                    <div key={m.label} className="flex items-center gap-3 rounded-card border border-border bg-bg/40 px-4 py-3">
                      <Icon name={m.icon} size={16} className="shrink-0 text-accent-hover" />
                      <div className="min-w-0">
                        <dt className="text-xs text-fg-muted">{m.label}</dt>
                        <dd className="text-sm font-medium text-fg">{m.value}</dd>
                      </div>
                    </div>
                  ))}
              </dl>
            </header>

            {project.description && (
              <Section title={labels.overview}>
                <p className="text-[15px] leading-relaxed text-fg-secondary">{project.description}</p>
              </Section>
            )}

            {project.results?.length > 0 && (
              <dl className="grid grid-cols-3 gap-px overflow-hidden rounded-card border border-border bg-border">
                {project.results.map((r) => (
                  <div key={r.label} className="flex flex-col gap-1 bg-bg-surface p-4">
                    <dt className="order-2 text-xs text-fg-muted">{r.label}</dt>
                    <dd className="order-1 font-heading text-2xl font-semibold text-fg">{r.value}</dd>
                  </div>
                ))}
              </dl>
            )}

            <div className="grid gap-8 md:grid-cols-2">
              {project.challenges?.length > 0 && (
                <Section title={labels.challenges}>
                  <List items={project.challenges} icon="zap" />
                </Section>
              )}
              {project.features?.length > 0 && (
                <Section title={labels.features}>
                  <List items={project.features} icon="check" />
                </Section>
              )}
            </div>

            <Section title={labels.tech}>
              <div className="flex flex-wrap gap-1.5">
                {project.tech.map((t) => (
                  <Badge key={t} mono size="md">
                    {t}
                  </Badge>
                ))}
              </div>
            </Section>

            {(project.liveUrl || project.repoUrl) && (
              <div className="flex flex-wrap gap-3 border-t border-border pt-6">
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
              </div>
            )}
          </div>
        </>
      )}
    </Modal>
  );
}
