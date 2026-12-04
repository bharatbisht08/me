import { Link } from 'react-router-dom';
import { categories, pricingTeaser } from '@/data/pricing';
import { fillPrices, formatINR, minPriceFor } from '@/utils/pricing';
import { Button, Icon, Reveal, TechIcon } from '@/components/ui';

const copy = pricingTeaser.services;

/** Home-page teaser: starting price per category + "View Pricing". */
export default function PricingPreview() {
  return (
    <Reveal className="mt-20">
      <div className="overflow-hidden rounded-card border border-border bg-bg-surface shadow-card">
        <div className="flex flex-col gap-5 border-b border-border p-6 sm:p-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-2 font-mono text-xs font-medium uppercase tracking-[0.14em] text-accent-fg">
              <span className="text-fg-muted">//</span> {copy.eyebrow}
            </p>
            <h3 className="font-heading text-2xl font-semibold tracking-tight md:text-3xl">{copy.title}</h3>
            <p className="mt-2 max-w-xl text-fg-secondary">{fillPrices(copy.subtitle)}</p>
          </div>
          <Button to="/pricing" size="lg" rightIcon="arrow-right" className="shrink-0">
            {copy.cta}
          </Button>
        </div>
        <ul className="grid grid-cols-1 gap-px bg-border sm:grid-cols-2 lg:grid-cols-5">
          {categories.map((c) => (
            <li key={c.id} className="bg-bg-surface">
              <Link
                to={`/pricing?category=${c.id}`}
                className="group flex h-full flex-col gap-3 p-5 transition-colors hover:bg-bg-raised/50 focus-visible:ring-inset"
              >
                <span className="flex items-center gap-2.5 text-sm font-medium text-fg">
                  <span className="grid h-8 w-8 place-items-center rounded-btn bg-accent/10 text-accent-fg">
                    <TechIcon name={c.icon} size={16} />
                  </span>
                  {c.shortName}
                </span>
                <span>
                  <span className="text-xs text-fg-muted">{copy.from} </span>
                  <span className="font-heading text-2xl font-semibold tracking-tight text-fg">{formatINR(minPriceFor(c.id))}</span>
                </span>
                <span className="mt-auto flex items-center justify-between text-xs text-fg-muted">
                  <span>
                    {copy.market} <span className="line-through decoration-fg-muted/60">{c.marketPrice}</span>
                  </span>
                  <Icon name="arrow-up-right" size={14} className="text-fg-muted transition-colors group-hover:text-accent-fg" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  );
}
