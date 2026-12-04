import { useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import portfolio from '@/data/portfolio';
import styleguide from '@/data/styleguide';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { Badge, Button, Card, Container, Icon, SectionHeading } from '@/components/ui';

/*
 * TEMPORARY design-system test page.
 * Replace the <main> contents with real sections in the next steps.
 */

function Block({ heading, children }) {
  return (
    <section className="border-t border-border py-16">
      <p className="mb-8 font-mono text-xs uppercase tracking-[0.14em] text-fg-muted">
        <span className="text-accent-hover">{heading.label}</span> / {heading.title}
      </p>
      {children}
    </section>
  );
}

export default function App() {
  const { meta, personal, availability, sections, skills, projects, projectLinks, hero } =
    portfolio;
  const sg = styleguide;

  useEffect(() => {
    document.title = meta.title;
  }, [meta.title]);

  return (
    <MotionConfig reducedMotion="user">
      <div id="top" className="flex min-h-screen flex-col">
        <Navbar />

        <main className="flex-1">
          {/* Intro, using real portfolio data */}
          <div className="relative overflow-hidden">
            <div className="bg-grid mask-radial-fade pointer-events-none absolute inset-0" />
            <Container className="relative pb-20 pt-36 md:pb-28 md:pt-44">
              <div className="mb-6 flex flex-wrap items-center gap-2">
                <Badge variant={availability.isAvailable ? 'success' : 'default'} dot pulse={availability.isAvailable}>
                  {availability.isAvailable ? availability.label : availability.unavailableLabel}
                </Badge>
                <Badge variant="outline" mono>
                  {personal.location}
                </Badge>
              </div>
              <p className="mb-3 font-mono text-sm text-fg-muted">
                {hero.greeting} <span className="text-fg-secondary">{personal.name}</span>
              </p>
              <h1 className="max-w-3xl text-balance text-5xl font-semibold leading-[1.05] tracking-tightest md:text-7xl">
                {personal.role}
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-fg-secondary">
                {personal.tagline}
              </p>
              <div className="mt-10 flex flex-wrap gap-3">
                <Button size="lg" scrollTo={hero.primaryCta.target} rightIcon={hero.primaryCta.icon}>
                  {hero.primaryCta.label}
                </Button>
                <Button size="lg" variant="secondary" scrollTo={hero.secondaryCta.target} leftIcon={hero.secondaryCta.icon}>
                  {hero.secondaryCta.label}
                </Button>
              </div>
            </Container>
          </div>

          <Container className="pb-8">
            <SectionHeading {...sg.intro} />

            {/* Colors */}
            <Block heading={sg.blocks.colors}>
              <div className="grid gap-10 md:grid-cols-3">
                {sg.colorGroups.map((group) => (
                  <div key={group.name}>
                    <p className="mb-4 text-sm font-medium text-fg">{group.name}</p>
                    <ul className="space-y-3">
                      {group.swatches.map((s) => (
                        <li key={s.name} className="flex items-center gap-3">
                          <span
                            className="h-10 w-10 shrink-0 rounded-btn border border-border"
                            style={{ backgroundColor: s.value }}
                          />
                          <span className="flex flex-col">
                            <span className="font-mono text-xs text-fg">{s.name}</span>
                            <span className="font-mono text-xs text-fg-muted">{s.value}</span>
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </Block>

            {/* Typography */}
            <Block heading={sg.blocks.typography}>
              <div className="divide-y divide-border">
                {sg.typography.map((t) => (
                  <div key={t.token} className="grid gap-2 py-6 first:pt-0 md:grid-cols-[200px_1fr] md:items-baseline">
                    <span className="font-mono text-xs text-fg-muted">{t.token}</span>
                    <span className={t.className}>{t.sample}</span>
                  </div>
                ))}
              </div>
            </Block>

            {/* Buttons */}
            <Block heading={sg.blocks.buttons}>
              <div className="space-y-6">
                {sg.buttons.variants.map((v) => (
                  <div key={v.variant} className="flex flex-wrap items-center gap-3">
                    {sg.buttons.sizes.map((size) => (
                      <Button key={size} variant={v.variant} size={size}>
                        {v.label} · {size}
                      </Button>
                    ))}
                  </div>
                ))}
                <div className="flex flex-wrap items-center gap-3">
                  <Button leftIcon="download">{sg.buttons.withLeftIcon}</Button>
                  <Button variant="secondary" rightIcon="arrow-up-right">
                    {sg.buttons.withRightIcon}
                  </Button>
                  <Button variant="ghost" leftIcon="github">
                    {personal.socials[0].label}
                  </Button>
                  <Button disabled>{sg.buttons.disabled}</Button>
                </div>
              </div>
            </Block>

            {/* Badges */}
            <Block heading={sg.blocks.badges}>
              <div className="space-y-6">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="success" size="md" dot pulse>
                    {availability.label}
                  </Badge>
                  <Badge variant="accent" dot>
                    {sg.badges.accent}
                  </Badge>
                  <Badge dot>{sg.badges.neutral}</Badge>
                  <Badge variant="outline">{sg.badges.outline}</Badge>
                </div>
                {skills.map((group) => (
                  <div key={group.category} className="flex flex-wrap items-center gap-2">
                    <span className="mr-2 flex w-40 items-center gap-2 text-sm text-fg-secondary">
                      <Icon name={group.icon} size={16} className="text-fg-muted" />
                      {group.category}
                    </span>
                    {group.items.map((item) => (
                      <Badge key={item} mono>
                        {item}
                      </Badge>
                    ))}
                  </div>
                ))}
              </div>
            </Block>

            {/* Cards */}
            <Block heading={sg.blocks.cards}>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {projects.map((project) => (
                  <Card key={project.title} interactive className="flex flex-col">
                    <div className="mb-4 flex items-start justify-between gap-4">
                      <h3 className="text-lg font-semibold">{project.title}</h3>
                      <Icon name="arrow-up-right" className="text-fg-muted" />
                    </div>
                    <p className="mb-6 flex-1 text-sm leading-relaxed text-fg-secondary">
                      {project.description}
                    </p>
                    <div className="mb-5 flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <Badge key={tag} mono>
                          {tag}
                        </Badge>
                      ))}
                    </div>
                    <div className="flex gap-2 border-t border-border pt-4">
                      {project.liveUrl && (
                        <Button href={project.liveUrl} external size="sm" variant="ghost" leftIcon="external">
                          {projectLinks.live}
                        </Button>
                      )}
                      {project.repoUrl && (
                        <Button href={project.repoUrl} external size="sm" variant="ghost" leftIcon="github">
                          {projectLinks.repo}
                        </Button>
                      )}
                    </div>
                  </Card>
                ))}
                <Card className="md:col-span-2 lg:col-span-3">
                  <h3 className="mb-2 text-lg font-semibold">{sg.cards.staticTitle}</h3>
                  <p className="text-sm text-fg-secondary">{sg.cards.staticBody}</p>
                </Card>
              </div>
            </Block>

            {/* Section headings */}
            <Block heading={sg.blocks.headings}>
              <SectionHeading {...sections.about} className="md:mb-12" />
              <SectionHeading {...sections.projects} align="center" className="mb-0 md:mb-0" />
            </Block>

            {/* Patterns */}
            <Block heading={sg.blocks.patterns}>
              <div className="grid gap-4 md:grid-cols-2">
                {sg.patterns.map((p) => (
                  <Card key={p.label} padding="none" className="relative h-56 overflow-hidden">
                    <div className={`${p.className} mask-radial-fade absolute inset-0`} />
                    <div className="absolute bottom-4 left-4 flex gap-2">
                      <Badge mono>{p.label}</Badge>
                      <Badge mono variant="outline">
                        {sg.patternHint}
                      </Badge>
                    </div>
                  </Card>
                ))}
              </div>
            </Block>
          </Container>
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
