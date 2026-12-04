import { useMemo } from 'react';
import { offer } from '@/data/pricing';
import { isOfferActive, offerEndsAt } from '@/utils/pricing';
import useCountdown from '@/hooks/useCountdown';
import { Icon } from '@/components/ui';

function Unit({ value, label }) {
  return (
    <span className="flex min-w-[3.25rem] flex-col items-center rounded-btn border border-border bg-bg-surface px-2 py-1.5">
      <span className="font-heading text-lg font-semibold tabular-nums leading-none text-fg">
        {String(value).padStart(2, '0')}
      </span>
      <span className="mt-1 font-mono text-[10px] uppercase tracking-wider text-fg-muted">{label}</span>
    </span>
  );
}

/** Launch-offer strip with a live countdown. Hidden automatically after offer.endDate. */
export default function OfferBanner() {
  const end = useMemo(() => offerEndsAt(), []);
  const left = useCountdown(isOfferActive() ? end : null, 1000);
  if (!isOfferActive() || !left) return null;

  return (
    <div className="relative overflow-hidden rounded-card border border-accent/30 bg-gradient-to-r from-accent/10 via-accent/[0.04] to-success/10 p-4 sm:p-5">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex items-start gap-3.5">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-btn bg-accent-solid text-white shadow-glow">
            <Icon name="gift" size={18} />
          </span>
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-accent-fg">{offer.title}</p>
            <p className="mt-0.5 text-[15px] font-medium text-fg sm:text-base">{offer.text}</p>
          </div>
        </div>
        <div className="flex items-center gap-2 md:shrink-0" role="timer" aria-label={`${offer.endsIn} ${left.days} ${offer.units.days}, ${left.hours} ${offer.units.hours}, ${left.minutes} ${offer.units.minutes}`}>
          <span className="mr-1 text-xs text-fg-muted">{offer.endsIn}</span>
          <Unit value={left.days} label={offer.units.days} />
          <span className="text-fg-muted" aria-hidden="true">:</span>
          <Unit value={left.hours} label={offer.units.hours} />
          <span className="text-fg-muted" aria-hidden="true">:</span>
          <Unit value={left.minutes} label={offer.units.minutes} />
        </div>
      </div>
    </div>
  );
}
