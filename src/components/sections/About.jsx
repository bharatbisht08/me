import { useState } from 'react';
import portfolio from '@/data/portfolio';
import { cn } from '@/utils/cn';
import { Badge, Button, Container, Icon, Reveal, RichText, SectionHeading } from '@/components/ui';

function Portrait({ personal, availability }) {
  const [failed, setFailed] = useState(false);
  const showImage = personal.avatar && !failed;

  return (
    <div className="relative mx-auto w-full max-w-[360px] lg:max-w-none">
      {/* Offset outline */}
      <div
        aria-hidden="true"
        className="absolute inset-0 translate-x-3 translate-y-3 rounded-card border border-accent/40 sm:translate-x-4 sm:translate-y-4"
      />
      {/* Gradient frame */}
      <div className="relative rounded-card bg-gradient-to-br from-accent/70 via-border to-border/40 p-px shadow-[0_30px_80px_-24px_rgba(0,0,0,0.9)]">
        <div className="relative aspect-[4/5] overflow-hidden rounded-[11px] bg-bg-surface">
          {showImage ? (
            <img
              src={personal.avatar}
              alt={personal.avatarAlt}
              loading="lazy"
              onError={() => setFailed(true)}
              className="h-full w-full object-cover grayscale-[15%] transition duration-700 ease-out-expo hover:scale-[1.03] hover:grayscale-0"
            />
          ) : (
            <div
              role="img"
              aria-label={personal.avatarAlt}
              className="relative grid h-full w-full place-items-center"
            >
              <div className="bg-dots mask-radial-fade absolute inset-0" aria-hidden="true" />
              <div
                aria-hidden="true"
                className="absolute left-1/2 top-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/25 blur-3xl"
              />
              <span
                aria-hidden="true"
                className="relative font-heading text-8xl font-semibold tracking-tightest text-fg/90"
              >
                {personal.initials}
              </span>
            </div>
          )}

          {/* Caption */}
          <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-3 rounded-btn border border-border/80 bg-bg/70 px-3.5 py-2.5 backdrop-blur-md">
            <div className="min-w-0">
              <p className="truncate font-heading text-sm font-semibold text-fg">{personal.name}</p>
              <p className="truncate font-mono text-[11px] text-fg-muted">{personal.location}</p>
            </div>
            {availability.isAvailable && (
              <Badge variant="success" dot pulse className="shrink-0">
                {availability.shortLabel}
              </Badge>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function SubHeading({ children }) {
  return (
    <h3 className="mb-4 font-mono text-xs font-medium uppercase tracking-[0.14em] text-fg-muted">
      {children}
    </h3>
  );
}

export default function About() {
  const { personal, availability, about, sections } = portfolio;
  const oddFacts = about.facts.length % 2 === 1;

  return (
    <section id="about" className="section relative">
      <Container>
        <SectionHeading {...sections.about} />

        <div className="grid items-start gap-14 lg:grid-cols-[5fr_7fr] lg:gap-16 xl:gap-20">
          {/* Left: photo */}
          <Reveal className="lg:sticky lg:top-28">
            <Portrait personal={personal} availability={availability} />
          </Reveal>

          {/* Right: content */}
          <div className="min-w-0">
            <Reveal staggerChildren={0.08} className="space-y-5">
              {about.paragraphs.map((p, i) => (
                <Reveal.Item key={i}>
                  <RichText
                    as="p"
                    text={p}
                    className={cn(
                      'leading-relaxed text-fg-secondary',
                      i === 0 ? 'text-lg md:text-xl' : 'text-base md:text-[17px]',
                    )}
                  />
                </Reveal.Item>
              ))}
            </Reveal>

            {/* Quick facts */}
            <Reveal className="mt-12">
              <SubHeading>{about.factsTitle}</SubHeading>
              <dl className="grid gap-3 sm:grid-cols-2">
                {about.facts.map((fact, i) => (
                  <div
                    key={fact.label}
                    className={cn(
                      'flex items-center gap-4 rounded-card border border-border bg-bg-surface px-4 py-3.5 transition-colors duration-200 hover:border-border-strong',
                      oddFacts && i === about.facts.length - 1 && 'sm:col-span-2',
                    )}
                  >
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-btn border border-border bg-bg-raised text-accent-hover">
                      <Icon name={fact.icon} size={16} />
                    </span>
                    <div className="min-w-0">
                      <dt className="text-xs text-fg-muted">{fact.label}</dt>
                      <dd className="truncate text-sm font-medium text-fg">{fact.value}</dd>
                    </div>
                  </div>
                ))}
              </dl>
            </Reveal>

            {/* How I work */}
            <Reveal className="mt-12">
              <SubHeading>{about.valuesTitle}</SubHeading>
              <ul className="grid gap-3 md:grid-cols-3">
                {about.values.map((value) => (
                  <li
                    key={value.title}
                    className="group rounded-card border border-border bg-bg-surface p-5 transition-all duration-300 ease-out-expo hover:-translate-y-0.5 hover:border-border-strong"
                  >
                    <span className="mb-4 grid h-9 w-9 place-items-center rounded-btn bg-accent/10 text-accent-hover ring-1 ring-inset ring-accent/25 transition-colors group-hover:bg-accent/15">
                      <Icon name={value.icon} size={17} />
                    </span>
                    <p className="font-heading text-base font-semibold text-fg">{value.title}</p>
                    <p className="mt-1.5 text-sm leading-relaxed text-fg-secondary">
                      {value.description}
                    </p>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal className="mt-10">
              <Button
                href={personal.resumeUrl}
                download={personal.resumeFileName}
                size="lg"
                leftIcon={about.resumeCta.icon}
              >
                {about.resumeCta.label}
              </Button>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
