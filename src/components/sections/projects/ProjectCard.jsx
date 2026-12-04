import { Badge, Icon } from '@/components/ui';
import { interpolate } from '@/utils/format';
import ProjectVisual from './ProjectVisual';

function IconLink({ href, label, icon }) {
  if (!href) return null;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      title={label}
      className="relative z-10 grid h-11 w-11 place-items-center rounded-btn text-fg-muted transition-colors hover:bg-bg-raised hover:text-fg sm:h-8 sm:w-8"
    >
      <Icon name={icon} size={16} />
    </a>
  );
}

/**
 * Live project card. The whole card opens the detail modal (stretched button
 * on the title); the website / LMS icons stay independently clickable.
 */
export default function ProjectCard({ project, labels, onOpen, headingAs: Heading = 'h4' }) {
  const label = `${labels.visitSite}: ${project.name}`;

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-card border border-border bg-bg-surface shadow-card transition-all duration-300 ease-out-expo hover:-translate-y-1 hover:border-border-strong hover:shadow-card-hover">
      <div className="border-b border-border bg-bg/40 p-3">
        <ProjectVisual
          project={project}
          src={project.image}
          alt={interpolate(`{name} — ${labels.desktopView}`, { name: project.name })}
          compact
          zoomOnHover
          className="shadow-none"
        />
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <Heading className="font-heading text-lg font-semibold leading-snug text-fg">
            <button
              type="button"
              onClick={onOpen}
              aria-label={interpolate(labels.openDetails, { title: project.name })}
              className="text-left after:absolute after:inset-0 after:rounded-card focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-accent"
            >
              {project.name}
            </button>
          </Heading>
          <div className="-mr-3 -mt-2.5 flex shrink-0 sm:-mr-2 sm:-mt-1">
            <IconLink href={project.lmsUrl} label={`${labels.openLms}: ${project.name}`} icon="layout" />
            <IconLink href={project.url} label={label} icon="arrow-up-right" />
          </div>
        </div>

        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-fg-secondary">{project.description}</p>

        <div className="mt-auto flex flex-wrap gap-1.5 pt-5">
          {project.lmsUrl && <Badge variant="accent">{labels.websiteAndLms}</Badge>}
          {project.sample && <Badge variant="outline">{labels.sample}</Badge>}
          {project.tech.map((t) => (
            <Badge key={t} mono>
              {t}
            </Badge>
          ))}
        </div>
      </div>
    </article>
  );
}
