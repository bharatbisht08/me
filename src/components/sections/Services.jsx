import { motion } from 'framer-motion';
import portfolio from '@/data/portfolio';
import { formatINR, getAddon, minPriceFor } from '@/utils/pricing';
import PricingPreview from '@/components/pricing/PricingPreview';
import { EASE_OUT_EXPO } from '@/utils/motion';
import { scrollToSection } from '@/utils/scroll';
import { Card, Container, Icon, Reveal, SectionHeading } from '@/components/ui';

/** "Starting from ₹2,999" from pricing.js (a category's cheapest plan, or an add-on). */
function priceLabel(service, labels) {
  if (service.pricingCategory) return { prefix: labels.priceFrom, value: formatINR(minPriceFor(service.pricingCategory)) };
  const addon = service.pricingAddon && getAddon(service.pricingAddon);
  if (addon) return { prefix: labels.priceFrom, value: `${formatINR(addon.price)}${addon.unit ? ` / ${addon.unit}` : ''}` };
  return service.price ? { prefix: labels.priceFrom, value: service.price } : null;
}

function ServiceCard({ service, labels, quoteTarget }) {
  const price = priceLabel(service, labels);
  return (
    <Card interactive padding="none" className="group flex h-full flex-col p-6">
      <span className="mb-5 grid h-11 w-11 place-items-center rounded-btn bg-accent/10 text-accent-fg ring-1 ring-inset ring-accent/25 transition-colors duration-300 group-hover:bg-accent/15 group-hover:ring-accent/40">
        <Icon name={service.icon} size={20} />
      </span>
      <h3 className="font-heading text-lg font-semibold tracking-tight text-fg">{service.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-fg-secondary">{service.description}</p>

      <ul className="mb-6 mt-5 space-y-2.5" aria-label={labels.deliverables}>
        {service.deliverables.map((d) => (
          <li key={d} className="flex items-start gap-2.5 text-sm text-fg-secondary">
            <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-success/15 text-success">
              <Icon name="check" size={11} strokeWidth={2.5} />
            </span>
            {d}
          </li>
        ))}
      </ul>

      <div className="mt-auto flex items-center justify-between border-t border-border pt-4">
        {price ? (
          <p className="text-sm text-fg-muted">
            {price.prefix} <span className="font-heading text-base font-semibold text-fg">{price.value}</span>
          </p>
        ) : (
          <span />
        )}
        <a
          href={`#${quoteTarget}`}
          onClick={(e) => {
            e.preventDefault();
            scrollToSection(quoteTarget);
          }}
          className="group/link -my-3 inline-flex items-center gap-1.5 py-3 text-sm font-medium text-accent-fg transition-colors hover:text-fg"
        >
          {labels.quote}
          <Icon name="arrow-right" size={14} className="transition-transform duration-200 group-hover/link:translate-x-0.5" />
        </a>
      </div>
    </Card>
  );
}

function Process({ process }) {
  const { steps } = process;

  return (
    <div className="mt-24">
      <Reveal>
        <h3 className="mb-10 text-center font-heading text-2xl font-semibold tracking-tight md:mb-14 md:text-3xl">
          {process.title}
        </h3>
      </Reveal>

      <div className="relative">
        {/* Connector: vertical on mobile, horizontal on desktop (between first and last node centres) */}
        <div aria-hidden="true" className="absolute bottom-5 left-5 top-5 w-px bg-border lg:hidden" />
        <motion.div
          aria-hidden="true"
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 1.2, ease: EASE_OUT_EXPO }}
          className="absolute bottom-5 left-5 top-5 w-px origin-top bg-gradient-to-b from-accent to-accent/30 lg:hidden"
        />
        <div aria-hidden="true" className="absolute left-[12.5%] right-[12.5%] top-5 hidden h-px bg-border lg:block" />
        <motion.div
          aria-hidden="true"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 1.4, ease: EASE_OUT_EXPO, delay: 0.2 }}
          className="absolute left-[12.5%] right-[12.5%] top-5 hidden h-px origin-left bg-gradient-to-r from-accent via-accent-hover to-accent/40 lg:block"
        />

        <Reveal as="ol" staggerChildren={0.12} className="relative grid gap-10 lg:grid-cols-4 lg:gap-0">
          {steps.map((step, i) => (
            <Reveal.Item
              as="li"
              key={step.title}
              className="flex gap-5 lg:flex-col lg:items-center lg:gap-0 lg:px-4 lg:text-center"
            >
              <span className="relative z-10 grid h-10 w-10 shrink-0 place-items-center rounded-full border border-accent/40 bg-bg font-mono text-sm font-medium text-accent-fg shadow-[0_0_0_6px_rgb(var(--bg))]">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div className="pt-1.5 lg:pt-6">
                <p className="flex items-center gap-2 font-heading text-lg font-semibold text-fg lg:justify-center">
                  <Icon name={step.icon} size={16} className="text-fg-muted" />
                  {step.title}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-fg-secondary lg:mx-auto lg:max-w-[230px]">
                  {step.description}
                </p>
              </div>
            </Reveal.Item>
          ))}
        </Reveal>
      </div>
    </div>
  );
}

function TrustStrip({ items }) {
  return (
    <Reveal className="mt-24">
      <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-card border border-border bg-border lg:grid-cols-4">
        {items.map((item) => (
          <li key={item.title} className="flex items-center gap-3.5 bg-bg-surface px-4 py-5 sm:px-6">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-btn border border-border bg-bg-raised text-accent-fg">
              <Icon name={item.icon} size={18} />
            </span>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-fg sm:text-[15px]">{item.title}</p>
              <p className="text-xs text-fg-muted">{item.description}</p>
            </div>
          </li>
        ))}
      </ul>
    </Reveal>
  );
}

export default function Services() {
  const { services, sections } = portfolio;

  return (
    <section id="services" className="section relative">
      <Container>
        <SectionHeading {...sections.services} />

        {/* Centred wrap so an odd last row stays balanced. */}
        <Reveal as="ul" staggerChildren={0.07} className="flex flex-wrap justify-center gap-5">
          {services.items.map((service) => (
            <Reveal.Item
              as="li"
              key={service.title}
              className="w-full md:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-2.5rem)/3)]"
            >
              <ServiceCard service={service} labels={services.labels} quoteTarget={services.quoteTarget} />
            </Reveal.Item>
          ))}
        </Reveal>

        <PricingPreview />
        <Process process={services.process} />
        <TrustStrip items={services.trust} />
      </Container>
    </section>
  );
}
