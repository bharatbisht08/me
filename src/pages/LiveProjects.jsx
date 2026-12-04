import { useMemo, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import portfolio from '@/data/portfolio';
import { publishable } from '@/utils/content';
import { whatsappLink } from '@/utils/clipboard';
import { interpolate } from '@/utils/format';
import { EASE_OUT_EXPO, fadeUp, stagger } from '@/utils/motion';
import { liveProjects } from '@/utils/projects';
import useIntro from '@/hooks/useIntro';
import Seo from '@/components/layout/Seo';
import { Badge, Button, Container, Icon, Reveal, Tabs } from '@/components/ui';
import ProjectCard from '@/components/sections/projects/ProjectCard';
import ProjectModal from '@/components/sections/projects/ProjectModal';
import ProjectStats from '@/components/sections/projects/ProjectStats';
import WorkAreaCard from '@/components/sections/projects/WorkAreaCard';

function PartHeading({ id, eyebrow, title, subtitle }) {
  return (
    <div>
      <p className="mb-2 font-mono text-xs font-medium uppercase tracking-[0.14em] text-accent-fg">
        <span className="text-fg-muted">//</span> {eyebrow}
      </p>
      <h2 id={id} className="font-heading text-3xl font-semibold tracking-tight md:text-4xl">
        {title}
      </h2>
      {subtitle && <p className="mt-3 max-w-2xl text-base leading-relaxed text-fg-secondary md:text-lg">{subtitle}</p>}
    </div>
  );
}

/** /projects — every live project, filters, details and a way to get in touch. */
export default function LiveProjects() {
  const { projects, contact } = portfolio;
  const { labels, live, workAreas, page } = projects;
  const ready = useIntro();
  const [params, setParams] = useSearchParams();

  const items = liveProjects;
  const areas = useMemo(() => publishable(workAreas.items), [workAreas.items]);

  // Filter tabs with counts; empty categories are hidden.
  const filters = useMemo(
    () =>
      live.filters
        .map((f) => ({ ...f, count: f.id === 'all' ? items.length : items.filter((p) => p.category === f.id).length }))
        .filter((f) => f.id === 'all' || f.count > 0),
    [live.filters, items],
  );

  // ?category=lending and ?project=salaryontime are kept in the URL (shareable, back button closes the modal).
  const filter = filters.some((f) => f.id === params.get('category')) ? params.get('category') : 'all';
  const visible = filter === 'all' ? items : items.filter((p) => p.category === filter);
  const active = items.find((p) => p.id === params.get('project'));
  const lastActive = useRef(active);
  if (active) lastActive.current = active;

  const update = (changes, options) =>
    setParams((prev) => {
      const next = new URLSearchParams(prev);
      Object.entries(changes).forEach(([k, v]) => (v ? next.set(k, v) : next.delete(k)));
      return next;
    }, options);

  const categoryLabel = live.filters.find((f) => f.id === lastActive.current?.category)?.label;
  const play = ready ? 'visible' : 'hidden';

  return (
    <>
      <Seo overrides={page.seo} />

      {/* ---------- Hero ---------- */}
      <section className="relative isolate overflow-hidden pb-12 pt-32 md:pb-16 md:pt-40">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div className="bg-grid mask-radial-fade absolute inset-0 opacity-70" />
          <div className="absolute left-1/2 top-[-15%] h-[480px] w-[760px] -translate-x-1/2 rounded-full bg-accent/[0.08] blur-[120px] dark:bg-accent/20" />
        </div>
        <Container>
          <motion.div initial="hidden" animate={play} variants={stagger(0.08, 0.05)} className="mx-auto max-w-3xl text-center">
            <motion.div variants={fadeUp}>
              <Badge variant="success" size="md" dot pulse>
                {interpolate(page.hero.badge, { count: items.length })}
              </Badge>
            </motion.div>
            <motion.h1
              variants={fadeUp}
              className="mt-6 text-balance font-heading text-[2.25rem] font-semibold leading-[1.08] tracking-tightest sm:text-5xl md:text-6xl"
            >
              {page.hero.title}
            </motion.h1>
            <motion.p variants={fadeUp} className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-fg-secondary sm:text-lg">
              {page.hero.subtitle}
            </motion.p>
            <motion.div variants={fadeUp} className="mt-8 flex flex-wrap justify-center gap-3">
              <Button size="lg" scrollTo={page.hero.primaryCta.target} rightIcon={page.hero.primaryCta.icon}>
                {page.hero.primaryCta.label}
              </Button>
              <Button size="lg" variant="secondary" to={page.hero.secondaryCta.to} leftIcon={page.hero.secondaryCta.icon}>
                {page.hero.secondaryCta.label}
              </Button>
            </motion.div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={ready ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.6, delay: 0.4, ease: EASE_OUT_EXPO }}
            className="mx-auto mt-12 max-w-4xl"
          >
            <ProjectStats />
          </motion.div>
        </Container>
      </section>

      <Container>
        {/* ---------- Live projects ---------- */}
        <section aria-labelledby="live-heading" className="pt-6">
          <Reveal className="mb-8 flex flex-col gap-6">
            <PartHeading id="live-heading" eyebrow={live.eyebrow} title={live.title} subtitle={live.subtitle} />
            {filters.length > 2 && (
              <Tabs
                tabs={filters}
                value={filter}
                onChange={(id) => update({ category: id === 'all' ? '' : id }, { replace: true })}
                layoutId="live-filter-pill"
                label={live.filtersLabel}
                idPrefix="live"
              />
            )}
          </Reveal>

          <div id="live-panel" role="tabpanel" aria-labelledby={`live-tab-${filter}`}>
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
                    <ProjectCard
                      project={project}
                      labels={labels}
                      headingAs="h3"
                      onOpen={() => update({ project: project.id })}
                    />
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
        </section>

        {/* ---------- Work areas (full) ---------- */}
        {areas.length > 0 && (
          <section aria-labelledby="areas-heading" className="pt-24 md:pt-28">
            <Reveal className="mb-8">
              <PartHeading id="areas-heading" eyebrow={workAreas.eyebrow} title={workAreas.title} subtitle={workAreas.subtitle} />
            </Reveal>
            <Reveal as="ul" staggerChildren={0.06} className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {areas.map((area) => (
                <Reveal.Item as="li" key={area.id}>
                  <WorkAreaCard area={area} />
                </Reveal.Item>
              ))}
            </Reveal>
          </section>
        )}

        {/* ---------- Connect ---------- */}
        <Reveal className="py-24 md:py-28">
          <div className="relative overflow-hidden rounded-card bg-gradient-to-br from-accent/60 via-border to-border/40 p-px">
            <div className="relative isolate overflow-hidden rounded-[11px] bg-bg-surface px-6 py-12 text-center sm:px-10 md:py-16">
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
                <div className="bg-dots mask-radial-fade absolute inset-0 opacity-60" />
                <div className="absolute left-1/2 top-1/2 h-64 w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/[0.08] blur-[90px] dark:bg-accent/15" />
              </div>
              <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-accent-fg">
                <span className="text-fg-muted">//</span> {page.connect.eyebrow}
              </p>
              <h2 className="mx-auto mt-4 max-w-2xl text-balance font-heading text-3xl font-semibold leading-tight tracking-tight sm:text-4xl md:text-5xl">
                {page.connect.title}
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-fg-secondary md:text-lg">{page.connect.text}</p>
              <div className="mt-9 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
                <Button size="lg" scrollTo={page.connect.primary.target} rightIcon={page.connect.primary.icon}>
                  {page.connect.primary.label}
                </Button>
                <Button
                  size="lg"
                  variant="secondary"
                  href={whatsappLink(contact.whatsapp.number, page.connect.whatsapp.message)}
                  external
                  leftIcon="whatsapp"
                >
                  {page.connect.whatsapp.label}
                </Button>
                <Button size="lg" variant="ghost" to={page.connect.pricing.to} leftIcon={<Icon name="tag" size={18} />}>
                  {page.connect.pricing.label}
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>

      <ProjectModal
        project={lastActive.current}
        open={Boolean(active)}
        onClose={() => update({ project: '' }, { replace: true })}
        labels={labels}
        categoryLabel={categoryLabel}
      />
    </>
  );
}
