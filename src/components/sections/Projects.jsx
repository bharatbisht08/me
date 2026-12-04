import { useNavigate } from 'react-router-dom';
import portfolio from '@/data/portfolio';
import { publishable } from '@/utils/content';
import { interpolate } from '@/utils/format';
import { featuredProjects, liveProjects } from '@/utils/projects';
import { Button, Container, Reveal, SectionHeading } from '@/components/ui';
import WorkAreaCard from './projects/WorkAreaCard';
import ProjectCard from './projects/ProjectCard';
import ProjectStats from './projects/ProjectStats';

/**
 * Home-page projects: a compact overview.
 * Full details live on the /projects page.
 */
export default function Projects() {
  const { projects, sections } = portfolio;
  const { labels, workAreas, live, home } = projects;
  const navigate = useNavigate();

  const areas = publishable(workAreas.items);
  const featured = featuredProjects();
  if (!areas.length && !featured.length) return null;

  const viewAll = interpolate(home.viewAll, { count: liveProjects.length });

  return (
    <section id="projects" className="section relative">
      <Container>
        <SectionHeading {...sections.projects} />

        {/* ---------- Work areas (compact) ---------- */}
        {areas.length > 0 && (
          <>
            <Reveal className="mb-5">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-accent-fg">
                {workAreas.eyebrow} <span className="text-fg-muted">· {String(areas.length).padStart(2, '0')}</span>
              </p>
              <h3 className="mt-1.5 font-heading text-xl font-semibold tracking-tight text-fg md:text-2xl">
                {home.workAreasTitle}
              </h3>
            </Reveal>
            <Reveal as="ul" staggerChildren={0.05} className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {areas.map((area) => (
                <Reveal.Item as="li" key={area.id}>
                  <WorkAreaCard area={area} compact />
                </Reveal.Item>
              ))}
            </Reveal>
          </>
        )}

        {/* ---------- Live projects (preview) ---------- */}
        {featured.length > 0 && (
          <div className="mt-16 md:mt-20">
            <Reveal className="mb-8 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-accent-fg">
                  {live.eyebrow} <span className="text-fg-muted">· {String(liveProjects.length).padStart(2, '0')}</span>
                </p>
                <h3 className="mt-1.5 font-heading text-xl font-semibold tracking-tight text-fg md:text-2xl">
                  {live.title}
                </h3>
                <p className="mt-2 max-w-xl text-fg-secondary">{home.liveSubtitle}</p>
                <ProjectStats variant="inline" className="mt-4" />
              </div>
              <Button to="/projects" variant="secondary" rightIcon="arrow-right" className="hidden shrink-0 md:inline-flex">
                {viewAll}
              </Button>
            </Reveal>

            <Reveal as="ul" staggerChildren={0.08} className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {featured.map((project, i) => (
                <Reveal.Item as="li" key={project.id} className={i === 2 ? 'sm:hidden lg:block' : ''}>
                  <ProjectCard
                    project={project}
                    labels={labels}
                    onOpen={() => navigate(`/projects?project=${project.id}`)}
                  />
                </Reveal.Item>
              ))}
            </Reveal>

            <Reveal className="mt-8 flex justify-center">
              <Button to="/projects" size="lg" rightIcon="arrow-right" className="w-full sm:w-auto">
                {viewAll}
              </Button>
            </Reveal>
          </div>
        )}
      </Container>
    </section>
  );
}
