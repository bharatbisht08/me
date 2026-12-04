import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import portfolio from '@/data/portfolio';
import { publishable } from '@/utils/content';
import { EASE_OUT_EXPO } from '@/utils/motion';
import { Button, Container, Reveal, SectionHeading, Tabs } from '@/components/ui';
import WorkAreaCard from './projects/WorkAreaCard';
import ProjectCard from './projects/ProjectCard';
import ProjectModal from './projects/ProjectModal';

function PartHeading({ part, count }) {
  return (
    <Reveal className="mb-8 md:mb-10">
      <p className="mb-2 flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.14em] text-accent-fg">
        {part.eyebrow}
        {count != null && <span className="text-fg-muted">· {String(count).padStart(2, '0')}</span>}
      </p>
      <h3 className="font-heading text-2xl font-semibold tracking-tight text-fg md:text-3xl">{part.title}</h3>
      <p className="mt-2 max-w-2xl text-base leading-relaxed text-fg-secondary">{part.subtitle}</p>
    </Reveal>
  );
}

export default function Projects() {
  const { projects, sections } = portfolio;
  const { labels, workAreas, live } = projects;

  const areas = useMemo(() => publishable(workAreas.items), [workAreas.items]);
  const items = useMemo(() => publishable(live.items), [live.items]);

  const [filter, setFilter] = useState('all');
  const [activeId, setActiveId] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  // Only offer filters that have at least one project (avoids dead ends).
  const filters = useMemo(
    () =>
      live.filters
        .map((f) => ({
          ...f,
          count: f.id === 'all' ? items.length : items.filter((p) => p.category === f.id).length,
        }))
        .filter((f) => f.id === 'all' || f.count > 0),
    [live.filters, items],
  );

  if (!areas.length && !items.length) return null;

  const visible = filter === 'all' ? items : items.filter((p) => p.category === filter);
  const activeProject = items.find((p) => p.id === activeId);
  const categoryLabel = live.filters.find((f) => f.id === activeProject?.category)?.label;

  const open = (id) => {
    setActiveId(id);
    setModalOpen(true);
  };

  return (
    <section id="projects" className="section relative">
      <Container>
        <SectionHeading {...sections.projects} />

        {/* ---------- Part 1: work areas ---------- */}
        {areas.length > 0 && (
          <div>
            <PartHeading part={workAreas} count={areas.length} />
            <Reveal as="ul" staggerChildren={0.06} className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {areas.map((area) => (
                <Reveal.Item as="li" key={area.id}>
                  <WorkAreaCard area={area} />
                </Reveal.Item>
              ))}
            </Reveal>
          </div>
        )}

        {/* ---------- Part 2: live projects ---------- */}
        {items.length > 0 && (
          <div className="mt-24 md:mt-28">
            <PartHeading part={live} count={items.length} />

            {filters.length > 2 && (
              <Reveal className="mb-8">
                <Tabs
                  tabs={filters}
                  value={filter}
                  onChange={setFilter}
                  layoutId="projects-filter-pill"
                  label={live.filtersLabel}
                  idPrefix="projects"
                />
              </Reveal>
            )}

            <div id="projects-panel" role="tabpanel" aria-labelledby={`projects-tab-${filter}`}>
              <motion.ul layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                <AnimatePresence mode="popLayout" initial={false}>
                  {visible.map((project, i) => (
                    <motion.li
                      key={project.id}
                      layout
                      initial={{ opacity: 0, scale: 0.96, y: 12 }}
                      whileInView={{ opacity: 1, scale: 1, y: 0 }}
                      viewport={{ once: true, margin: '-60px' }}
                      exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.2 } }}
                      transition={{ duration: 0.5, ease: EASE_OUT_EXPO, delay: (i % 3) * 0.06 }}
                    >
                      <ProjectCard project={project} labels={labels} onOpen={() => open(project.id)} />
                    </motion.li>
                  ))}
                </AnimatePresence>
              </motion.ul>

              {visible.length === 0 && (
                <p className="rounded-card border border-dashed border-border py-16 text-center text-sm text-fg-muted">
                  {labels.empty}
                </p>
              )}
            </div>
          </div>
        )}

        {projects.viewAll.href && (
          <Reveal className="mt-14 flex justify-center">
            <Button
              href={projects.viewAll.href}
              external
              variant="secondary"
              size="lg"
              leftIcon={projects.viewAll.icon}
              rightIcon="arrow-up-right"
            >
              {projects.viewAll.label}
            </Button>
          </Reveal>
        )}
      </Container>

      <ProjectModal
        project={activeProject}
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        labels={labels}
        categoryLabel={categoryLabel}
      />
    </section>
  );
}
