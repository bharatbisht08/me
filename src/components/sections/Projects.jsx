import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import portfolio from '@/data/portfolio';
import { publishable } from '@/utils/content';
import { EASE_OUT_EXPO } from '@/utils/motion';
import { Button, Container, Reveal, SectionHeading, Tabs } from '@/components/ui';
import FeaturedProject from './projects/FeaturedProject';
import ProjectCard from './projects/ProjectCard';
import ProjectModal from './projects/ProjectModal';

export default function Projects() {
  const { projects, sections } = portfolio;
  const { labels } = projects;
  const items = useMemo(() => publishable(projects.items), [projects.items]);

  const [filter, setFilter] = useState('all');
  const [activeId, setActiveId] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  // Only offer filters that have at least one project (avoids dead ends).
  const filters = useMemo(
    () =>
      projects.filters
        .map((f) => ({
          ...f,
          count: f.id === 'all' ? items.length : items.filter((p) => p.categories.includes(f.id)).length,
        }))
        .filter((f) => f.id === 'all' || f.count > 0),
    [projects.filters, items],
  );

  if (!items.length) return null;

  const visible = filter === 'all' ? items : items.filter((p) => p.categories.includes(filter));
  const featured = visible.filter((p) => p.featured);
  const rest = visible.filter((p) => !p.featured);
  const activeProject = items.find((p) => p.id === activeId);

  const open = (id) => {
    setActiveId(id);
    setModalOpen(true);
  };

  return (
    <section id="projects" className="section relative">
      <Container>
        <SectionHeading {...sections.projects} />

        <Reveal className="mb-12 md:mb-16">
          <Tabs
            tabs={filters}
            value={filter}
            onChange={setFilter}
            layoutId="projects-filter-pill"
            label={projects.filtersLabel}
            idPrefix="projects"
          />
        </Reveal>

        <div id="projects-panel" role="tabpanel" aria-labelledby={`projects-tab-${filter}`}>
          {/* Featured */}
          <AnimatePresence mode="popLayout" initial={false}>
            {featured.length > 0 && (
              <motion.div
                key="featured"
                layout
                exit={{ opacity: 0, transition: { duration: 0.2 } }}
                className="mb-20 space-y-20 md:mb-24 md:space-y-28"
              >
                <AnimatePresence mode="popLayout" initial={false}>
                  {featured.map((project, i) => (
                    <FeaturedProject
                      key={project.id}
                      project={project}
                      index={i}
                      reverse={i % 2 === 1}
                      labels={labels}
                      onOpen={() => open(project.id)}
                    />
                  ))}
                </AnimatePresence>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Grid */}
          {rest.length > 0 && (
            <motion.ul layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              <AnimatePresence mode="popLayout" initial={false}>
                {rest.map((project, i) => (
                  <motion.li
                    key={project.id}
                    layout
                    initial={{ opacity: 0, scale: 0.96, y: 12 }}
                    whileInView={{ opacity: 1, scale: 1, y: 0 }}
                    viewport={{ once: true, margin: '-60px' }}
                    exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.2 } }}
                    transition={{ duration: 0.5, ease: EASE_OUT_EXPO, delay: (i % 3) * 0.06 }}
                  >
                    <ProjectCard
                      project={project}
                      index={i + 2}
                      labels={labels}
                      onOpen={() => open(project.id)}
                    />
                  </motion.li>
                ))}
              </AnimatePresence>
            </motion.ul>
          )}

          {visible.length === 0 && (
            <p className="rounded-card border border-dashed border-border py-16 text-center text-sm text-fg-muted">
              {labels.empty}
            </p>
          )}
        </div>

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
      />
    </section>
  );
}
