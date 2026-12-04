import { forwardRef } from 'react';
import { motion } from 'framer-motion';
import { offer, pricingPage } from '@/data/pricing';
import { cn } from '@/utils/cn';
import { EASE_OUT_EXPO } from '@/utils/motion';
import { formatPlanPrice, planGetsOffer } from '@/utils/pricing';
import { Badge, Button, Icon } from '@/components/ui';

const labels = pricingPage.card;

/** One pricing plan. The popular plan is raised with an accent border and ribbon. */
const PlanCard = forwardRef(function PlanCard({ category, plan, index, whatsappHref, onChoose, onCustomise }, ref) {
  const popular = plan.popular;

  return (
    <motion.li
      ref={ref}
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0, transition: { duration: 0.45, delay: index * 0.07, ease: EASE_OUT_EXPO } }}
      exit={{ opacity: 0, y: -10, transition: { duration: 0.15 } }}
      className={cn('relative flex', popular && 'order-first z-10 md:order-none lg:scale-[1.035]')}
    >
      <article
        aria-labelledby={`plan-${category.id}-${plan.id}`}
        className={cn(
          'relative flex w-full flex-col rounded-card border bg-bg-surface p-5 shadow-card lg:p-7',
          popular ? 'border-accent/60 shadow-glow' : 'border-border',
        )}
      >
        {popular && (
          <span className="absolute -top-3 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full bg-accent-solid px-3 py-1 text-xs font-semibold text-white shadow-glow">
            <Icon name="star" size={12} className="fill-current" strokeWidth={0} />
            {labels.popular}
          </span>
        )}

        <header>
          <h3 id={`plan-${category.id}-${plan.id}`} className="font-heading text-xl font-semibold tracking-tight text-fg">
            {plan.name}
          </h3>
          <p className="mt-0.5 font-mono text-xs text-fg-muted">{category.tech}</p>
        </header>

        {/* Price */}
        <div className="mt-5">
          <p className="text-xs text-fg-muted">{labels.startingFrom}</p>
          <p className="mt-0.5 font-heading text-4xl font-semibold tracking-tight text-fg tabular-nums">
            {formatPlanPrice(plan)}
          </p>
          <p className="mt-1.5 text-xs text-fg-muted">
            {labels.marketPrice} <span className="line-through decoration-fg-muted/60">{plan.marketPrice}</span>
          </p>
          <p className="mt-1 flex items-center gap-1 text-xs text-fg-muted">
            <Icon name="code" size={12} className="text-accent-fg" />
            {pricingPage.devCostNote.short}
          </p>
          {planGetsOffer(plan) && (
            <Badge variant="success" className="mt-3">
              <Icon name="gift" size={12} />
              {offer.badge}
            </Badge>
          )}
        </div>

        {/* Delivery & revisions */}
        <dl className="mt-5 grid grid-cols-2 gap-2">
          {[
            { label: labels.delivery, value: plan.delivery, icon: 'clock' },
            { label: labels.revisions, value: plan.revisions, icon: 'refresh' },
          ].map((m) => (
            <div key={m.label} className="flex items-center gap-2 rounded-btn border border-border bg-bg/50 px-2.5 py-2">
              <Icon name={m.icon} size={15} className="shrink-0 text-accent-fg" />
              <div className="min-w-0">
                <dt className="text-[11px] leading-none text-fg-muted">{m.label}</dt>
                <dd className="mt-1 truncate text-[13px] font-medium leading-none text-fg">{m.value}</dd>
              </div>
            </div>
          ))}
        </dl>

        {/* Specs */}
        {category.specs?.length > 0 && (
          <dl className="mt-4 space-y-1.5 border-b border-border pb-4">
            {category.specs.map((spec) => (
              <div key={spec.key} className="flex items-baseline justify-between gap-3 text-sm">
                <dt className="text-fg-muted">{spec.label}</dt>
                <dd className="text-right font-medium text-fg">{plan.specs[spec.key]}</dd>
              </div>
            ))}
          </dl>
        )}

        {/* Features */}
        <div className="mb-6 mt-4">
          <p className="sr-only">{labels.included}</p>
          <ul className="space-y-2">
            {plan.features.map((f) => (
              <li key={f} className="flex items-start gap-2.5 text-sm text-fg-secondary">
                <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-success/15 text-success">
                  <Icon name="check" size={11} strokeWidth={2.5} />
                </span>
                {f}
              </li>
            ))}
          </ul>
          {plan.notIncluded.length > 0 && (
            <>
              <p className="sr-only">{labels.notIncluded}</p>
              <ul className="mt-2 space-y-2">
                {plan.notIncluded.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-fg-muted">
                    <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-fg/[0.06]">
                      <Icon name="close" size={10} strokeWidth={2.5} />
                    </span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>

        {/* Actions */}
        <div className="mt-auto space-y-2.5">
          <Button
            onClick={onChoose}
            variant={popular ? 'primary' : 'secondary'}
            rightIcon="arrow-right"
            className="w-full"
          >
            {labels.choose}
          </Button>
          <Button href={whatsappHref} external variant="ghost" leftIcon="whatsapp" className="w-full">
            {labels.whatsapp}
          </Button>
          <button
            type="button"
            onClick={onCustomise}
            className="touch-target mx-auto flex items-center gap-1.5 rounded-btn text-xs font-medium text-accent-fg transition-colors hover:text-fg"
          >
            <Icon name="plus" size={13} />
            {labels.customise}
          </button>
        </div>
      </article>
    </motion.li>
  );
});

export default PlanCard;
