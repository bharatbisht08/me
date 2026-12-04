import { useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import portfolio from '@/data/portfolio';
import { cn } from '@/utils/cn';
import { formatDuration, formatMonth, monthsBetween } from '@/utils/date';
import { EASE_OUT_EXPO } from '@/utils/motion';
import { Badge, Card, Container, Icon, Reveal, RichText, SectionHeading, Tabs } from '@/components/ui';

/** "TS Infotech" → "TS", "Capwise Financial" → "CF". */
function monogram(name = '') {
  const words = name.split(/\s+/).filter((w) => /^[A-Za-z]/.test(w));
  if (words[0] && words[0].length <= 4 && words[0] === words[0].toUpperCase()) return words[0];
  return words
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();
}

/** Map work + education entries onto one timeline shape. */
function normalise(experience) {
  const { presentLabel, durationUnits } = experience;
  const dates = (start, end) => ({
    range: `${formatMonth(start, presentLabel)} — ${formatMonth(end, presentLabel)}`,
    duration: formatDuration(monthsBetween(start, end), durationUnits),
  });

  return {
    work: experience.work.map((job) => ({
      key: `${job.company}-${job.start}`,
      title: job.role,
      org: job.company,
      url: job.url,
      logo: job.logo,
      type: job.type,
      location: job.location,
      current: job.end === null,
      bullets: job.achievements,
      tags: job.tech,
      ...dates(job.start, job.end),
    })),
    education: experience.education.map((edu) => ({
      key: `${edu.institution}-${edu.start}`,
      title: edu.degree,
      subtitle: edu.field,
      org: edu.institution,
      url: edu.url,
      logo: edu.logo,
      icon: 'graduation-cap',
      location: edu.location,
      current: edu.end === null,
      bullets: edu.highlights,
      tags: [],
      ...dates(edu.start, edu.end),
    })),
  };
}

function OrgLogo({ entry }) {
  return (
    <span className="grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-btn border border-border bg-bg-raised font-heading text-[13px] font-semibold tracking-tight text-fg-secondary">
      {entry.logo ? (
        <img src={entry.logo} alt="" className="h-full w-full object-contain p-1.5" />
      ) : entry.icon ? (
        <Icon name={entry.icon} size={18} className="text-accent-hover" />
      ) : (
        monogram(entry.org)
      )}
    </span>
  );
}

function DateMeta({ entry, className }) {
  return (
    <span className={cn('font-mono text-xs text-fg-muted', className)}>
      {entry.range}
      {entry.duration && <span className="text-fg-muted/70"> · {entry.duration}</span>}
    </span>
  );
}

function TimelineEntry({ entry, currentLabel }) {
  const OrgName = entry.url ? 'a' : 'span';

  return (
    <li className="relative pl-10 lg:grid lg:grid-cols-[176px_1fr] lg:gap-x-[88px] lg:pl-0">
      {/* Node on the line */}
      <span
        aria-hidden="true"
        className="absolute left-3 top-8 z-10 grid h-4 w-4 -translate-x-1/2 place-items-center lg:left-[220px]"
      >
        {entry.current && (
          <span className="absolute inset-0 animate-pulse-dot rounded-full bg-success/40" />
        )}
        <motion.span
          initial={{ scale: 0.5, opacity: 0.4 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true, margin: '0px 0px -40% 0px' }}
          transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
          className={cn(
            'relative h-3 w-3 rounded-full border-2 border-bg',
            entry.current ? 'bg-success' : 'bg-accent',
          )}
        />
      </span>

      {/* Desktop date column */}
      <div className="hidden pt-7 text-right lg:block">
        <p className="font-mono text-xs text-fg-secondary">{entry.range}</p>
        {entry.duration && (
          <p className="mt-1 font-mono text-[11px] text-fg-muted">{entry.duration}</p>
        )}
      </div>

      <Reveal>
        <Card interactive padding="none" className="p-5 sm:p-6">
          {/* Header */}
          <div className="flex items-start gap-4">
            <OrgLogo entry={entry} />
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-2">
                <h3 className="font-heading text-lg font-semibold leading-snug text-fg sm:text-xl">
                  {entry.title}
                </h3>
                {entry.current && (
                  <Badge variant="success" dot pulse>
                    {currentLabel}
                  </Badge>
                )}
              </div>
              <OrgName
                {...(entry.url && { href: entry.url, target: '_blank', rel: 'noopener noreferrer' })}
                className={cn(
                  'mt-0.5 inline-flex items-center gap-1 text-sm text-fg-secondary',
                  entry.url && 'transition-colors hover:text-accent-hover',
                )}
              >
                {entry.org}
                {entry.url && <Icon name="arrow-up-right" size={13} />}
              </OrgName>
              {entry.subtitle && <p className="mt-0.5 text-sm text-fg-muted">{entry.subtitle}</p>}
            </div>
          </div>

          {/* Meta */}
          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
            {entry.type && <Badge variant="outline">{entry.type}</Badge>}
            <DateMeta entry={entry} className="lg:hidden" />
            {entry.location && (
              <span className="inline-flex items-center gap-1.5 text-xs text-fg-muted">
                <Icon name="map-pin" size={13} />
                {entry.location}
              </span>
            )}
          </div>

          {/* Achievements */}
          {entry.bullets.length > 0 && (
            <ul className="mt-5 space-y-2.5">
              {entry.bullets.map((bullet, i) => (
                <li key={i} className="flex gap-3 text-sm leading-relaxed text-fg-secondary">
                  <span
                    aria-hidden="true"
                    className="mt-[9px] h-1 w-2.5 shrink-0 rounded-full bg-accent/70"
                  />
                  <RichText text={bullet} />
                </li>
              ))}
            </ul>
          )}

          {/* Tech */}
          {entry.tags.length > 0 && (
            <div className="mt-5 flex flex-wrap gap-1.5 border-t border-border pt-4">
              {entry.tags.map((tag) => (
                <Badge key={tag} mono>
                  {tag}
                </Badge>
              ))}
            </div>
          )}
        </Card>
      </Reveal>
    </li>
  );
}

function Timeline({ entries, currentLabel }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 55%'] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });

  return (
    <div ref={ref} className="relative">
      {/* Track + accent fill */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-3 top-2 w-px -translate-x-1/2 bg-border lg:left-[220px]"
      />
      <motion.div
        aria-hidden="true"
        style={{ scaleY }}
        className="absolute bottom-0 left-3 top-2 w-px origin-top -translate-x-1/2 bg-gradient-to-b from-accent-hover via-accent to-accent/40 lg:left-[220px]"
      />
      <ol className="space-y-8 md:space-y-10">
        {entries.map((entry) => (
          <TimelineEntry key={entry.key} entry={entry} currentLabel={currentLabel} />
        ))}
      </ol>
    </div>
  );
}

export default function Experience() {
  const { experience, sections } = portfolio;
  const [view, setView] = useState(experience.tabs[0]?.id ?? 'work');
  const entries = normalise(experience)[view] ?? [];

  return (
    <section id="experience" className="section relative">
      <Container>
        <SectionHeading {...sections.experience} />

        <Reveal className="mb-10 lg:mb-14 lg:pl-[264px]">
          <Tabs
            tabs={experience.tabs}
            value={view}
            onChange={setView}
            layoutId="experience-tab-pill"
            label={experience.tabsLabel}
            idPrefix="experience"
          />
        </Reveal>

        <div id="experience-panel" role="tabpanel" aria-labelledby={`experience-tab-${view}`}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={view}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
            >
              <Timeline entries={entries} currentLabel={experience.currentLabel} />
            </motion.div>
          </AnimatePresence>
        </div>
      </Container>
    </section>
  );
}
