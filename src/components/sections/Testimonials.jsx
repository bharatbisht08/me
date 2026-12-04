import { useState } from 'react';
import portfolio from '@/data/portfolio';
import { cn } from '@/utils/cn';
import { publishable } from '@/utils/content';
import { interpolate } from '@/utils/format';
import { Badge, Container, Icon, Reveal, SectionHeading } from '@/components/ui';

function initials(name = '') {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();
}

function Avatar({ person }) {
  const [failed, setFailed] = useState(false);
  if (person.avatar && !failed) {
    return (
      <img
        src={person.avatar}
        alt=""
        loading="lazy"
        onError={() => setFailed(true)}
        className="h-10 w-10 shrink-0 rounded-full border border-border object-cover"
      />
    );
  }
  return (
    <span
      aria-hidden="true"
      className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-border bg-bg-raised font-heading text-xs font-semibold text-fg-secondary"
    >
      {initials(person.name)}
    </span>
  );
}

function Stars({ rating = 5, label }) {
  return (
    <div className="flex gap-0.5" role="img" aria-label={label}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Icon
          key={n}
          name="star"
          size={15}
          strokeWidth={0}
          className={n <= rating ? 'fill-[#FBBF24]' : 'fill-border-strong'}
        />
      ))}
    </div>
  );
}

function TestimonialCard({ item, ratingLabel, sampleLabel }) {
  return (
    <figure className="group relative flex flex-col rounded-card border border-border bg-bg-surface p-6 shadow-card transition-colors duration-300 hover:border-border-strong">
      <div className="mb-5 flex items-center justify-between gap-3">
        <span className="grid h-9 w-9 place-items-center rounded-btn bg-accent/10 text-accent-hover ring-1 ring-inset ring-accent/25">
          <Icon name="quote" size={16} />
        </span>
        <Stars rating={item.rating} label={interpolate(ratingLabel, { rating: item.rating ?? 5 })} />
      </div>
      <blockquote className="text-[15px] leading-relaxed text-fg-secondary">
        <p>“{item.quote}”</p>
      </blockquote>
      <figcaption className="mt-6 flex items-center gap-3 border-t border-border pt-5">
        <Avatar person={item} />
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-fg">{item.name}</p>
          <p className="truncate text-xs text-fg-muted">
            {[item.role, item.company].filter(Boolean).join(', ')}
          </p>
        </div>
        {item.sample && (
          <Badge variant="outline" className="ml-auto">
            {sampleLabel}
          </Badge>
        )}
      </figcaption>
    </figure>
  );
}

function TrustedBy({ trustedBy }) {
  if (!trustedBy?.logos?.length) return null;

  return (
    <Reveal className="mt-20">
      <p className="mb-8 text-center font-mono text-xs uppercase tracking-[0.14em] text-fg-muted">
        {trustedBy.title}
      </p>
      <ul className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6 md:gap-x-14">
        {trustedBy.logos.map((logo) => {
          const Wrapper = logo.url ? 'a' : 'span';
          return (
            <li key={logo.name}>
              <Wrapper
                {...(logo.url && { href: logo.url, target: '_blank', rel: 'noopener noreferrer' })}
                title={logo.name}
                className="block transition duration-300"
              >
                {logo.logo ? (
                  <img
                    src={logo.logo}
                    alt={logo.name}
                    loading="lazy"
                    className="h-7 w-auto opacity-60 grayscale transition duration-300 hover:opacity-100 hover:grayscale-0 md:h-8"
                  />
                ) : (
                  <span
                    className={cn(
                      'font-heading text-lg font-semibold tracking-tight text-fg-muted/80 transition-colors duration-300 hover:text-fg md:text-xl',
                    )}
                  >
                    {logo.name}
                  </span>
                )}
              </Wrapper>
            </li>
          );
        })}
      </ul>
    </Reveal>
  );
}

export default function Testimonials() {
  const { testimonials, sections, projects } = portfolio;
  const items = publishable(testimonials.items);

  // Hide the whole section when there's nothing real to show.
  if (!items.length) return null;

  return (
    <section id="testimonials" className="section relative">
      <Container>
        <SectionHeading {...sections.testimonials} />

        {/* Masonry via CSS columns */}
        <Reveal staggerChildren={0.08} className="gap-5 md:columns-2 lg:columns-3 [&>*]:mb-5">
          {items.map((item, i) => (
            <Reveal.Item key={`${item.name}-${i}`} className="break-inside-avoid">
              <TestimonialCard
                item={item}
                ratingLabel={testimonials.ratingLabel}
                sampleLabel={projects.labels.sample}
              />
            </Reveal.Item>
          ))}
        </Reveal>

        <TrustedBy trustedBy={testimonials.trustedBy} />
      </Container>
    </section>
  );
}
