import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { cn } from '@/utils/cn';
import { interpolate } from '@/utils/format';
import { EASE_OUT_EXPO } from '@/utils/motion';
import { Badge, Button, Icon, Modal } from '@/components/ui';
import { MockScreen } from './ProjectVisual';

const SWIPE_THRESHOLD = 60;

/** Desktop screenshot (cover) + mobile screenshot (contained, phone-style). */
function slidesFor(project, labels) {
  const slides = [];
  if (project.image) slides.push({ src: project.image, alt: `${project.name} — ${labels.desktopView}`, fit: 'cover' });
  if (project.mobileImage) slides.push({ src: project.mobileImage, alt: `${project.name} — ${labels.mobileView}`, fit: 'contain' });
  return slides.length ? slides : [{ variant: 0 }];
}

function Gallery({ project, labels }) {
  const slides = slidesFor(project, labels);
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
      <div className="relative aspect-[16/10] overflow-hidden bg-bg-raised sm:aspect-[2/1]">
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
            {!slide.src ? (
              <MockScreen variant={slide.variant} color="#6366F1" />
            ) : slide.fit === 'contain' ? (
              <div className="bg-dots flex h-full w-full items-center justify-center p-4 sm:p-6">
                <img
                  src={slide.src}
                  alt={slide.alt}
                  draggable={false}
                  loading="lazy"
                  className="h-full w-auto max-w-full rounded-[18px] border border-border object-cover object-top shadow-elevated"
                />
              </div>
            ) : (
              <img src={slide.src} alt={slide.alt} draggable={false} className="h-full w-full object-cover object-top" />
            )}
          </motion.div>
        </AnimatePresence>

        {count > 1 &&
          [
            { delta: -1, icon: 'chevron-left', label: labels.prevImage, side: 'left-3' },
            { delta: 1, icon: 'chevron-right', label: labels.nextImage, side: 'right-3' },
          ].map((b) => (
            <button
              key={b.icon}
              type="button"
              onClick={() => go(b.delta)}
              aria-label={b.label}
              className={cn(
                'touch-target absolute top-1/2 z-10 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full border border-border bg-bg/80 text-fg-secondary backdrop-blur transition-colors hover:bg-bg-raised hover:text-fg',
                b.side,
              )}
            >
              <Icon name={b.icon} size={18} />
            </button>
          ))}
      </div>

      {count > 1 && (
        <div className="flex justify-center gap-1.5 border-b border-border py-3">
          {slides.map((s, i) => (
            <button
              key={s.alt ?? i}
              type="button"
              onClick={() => setState([i, i > index ? 1 : -1])}
              aria-label={interpolate(labels.goToImage, { n: i + 1 })}
              aria-current={i === index ? 'true' : undefined}
              className="touch-target grid h-5 w-5 place-items-center"
            >
              <span
                className={cn(
                  'h-1.5 w-5 rounded-full transition-[transform,background-color] duration-300',
                  i === index ? 'scale-x-100 bg-accent-hover' : 'scale-x-[0.3] bg-border-strong',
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
      <h3 className="mb-3 font-mono text-xs font-medium uppercase tracking-[0.14em] text-fg-muted">{title}</h3>
      {children}
    </section>
  );
}

export default function ProjectModal({ project, open, onClose, labels, categoryLabel }) {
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
              className="touch-target pointer-events-auto grid h-9 w-9 place-items-center rounded-full border border-border bg-bg/80 text-fg-secondary backdrop-blur transition-colors hover:bg-bg-raised hover:text-fg"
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
                {categoryLabel && <Badge variant="outline">{categoryLabel}</Badge>}
                {project.lmsUrl && <Badge variant="accent">{labels.websiteAndLms}</Badge>}
                {project.sample && <Badge variant="outline">{labels.sample}</Badge>}
              </div>
              <h2 id={titleId} className="font-heading text-2xl font-semibold tracking-tight sm:text-3xl">
                {project.name}
              </h2>
              <p className="mt-2 text-base leading-relaxed text-fg-secondary">{project.description}</p>
              {project.role && (
                <p className="mt-4 flex items-center gap-2 text-sm text-fg-secondary">
                  <Icon name="briefcase" size={15} className="text-accent-fg" />
                  <span className="text-fg-muted">{labels.role}:</span> {project.role}
                </p>
              )}
            </header>

            <div className="grid gap-8 md:grid-cols-2">
              {project.highlights?.length > 0 && (
                <Section title={labels.highlights}>
                  <ul className="space-y-2">
                    {project.highlights.map((h) => (
                      <li key={h} className="flex gap-2.5 text-sm leading-relaxed text-fg-secondary">
                        <Icon name="check" size={15} className="mt-[3px] shrink-0 text-accent-fg" />
                        {h}
                      </li>
                    ))}
                  </ul>
                </Section>
              )}
              {project.tech?.length > 0 && (
                <Section title={labels.tech}>
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((t) => (
                      <Badge key={t} mono size="md">
                        {t}
                      </Badge>
                    ))}
                  </div>
                </Section>
              )}
            </div>

            <div className="flex flex-wrap gap-3 border-t border-border pt-6">
              {project.url && (
                <Button href={project.url} external rightIcon="arrow-up-right">
                  {labels.visitSite}
                </Button>
              )}
              {project.lmsUrl && (
                <Button href={project.lmsUrl} external variant="secondary" leftIcon="layout">
                  {labels.openLms}
                </Button>
              )}
            </div>
          </div>
        </>
      )}
    </Modal>
  );
}
