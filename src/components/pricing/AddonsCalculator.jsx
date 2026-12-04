import { addons, categories, pricingPage } from '@/data/pricing';
import { cn } from '@/utils/cn';
import { interpolate } from '@/utils/format';
import { addonUnitPrice, formatINR, formatPlanPrice } from '@/utils/pricing';
import { Icon } from '@/components/ui';

const labels = pricingPage.addons;

function Stepper({ addon, qty, onChange }) {
  const btn =
    'touch-target grid h-8 w-8 place-items-center rounded-btn border border-border text-fg-secondary transition-colors hover:bg-bg-raised hover:text-fg disabled:opacity-40';
  return (
    <div className="flex items-center gap-2" role="group" aria-label={interpolate(labels.quantity, { name: addon.name })}>
      <button type="button" className={btn} onClick={() => onChange(qty - 1)} disabled={qty <= 1} aria-label={interpolate(labels.decrease, { name: addon.name })}>
        <Icon name="minus" size={14} />
      </button>
      <span className="w-6 text-center font-mono text-sm tabular-nums text-fg" aria-live="polite">
        {qty}
      </span>
      <button type="button" className={btn} onClick={() => onChange(qty + 1)} disabled={qty >= 99} aria-label={interpolate(labels.increase, { name: addon.name })}>
        <Icon name="plus" size={14} />
      </button>
    </div>
  );
}

/**
 * Plan picker + add-on checkboxes. `selected` maps add-on id → quantity.
 * Prices come from pricing.js (the launch offer can make an add-on free).
 */
export default function AddonsCalculator({ plan, planKey, onPlanChange, selected, onChange }) {
  const toggle = (id) => {
    const next = { ...selected };
    if (next[id]) delete next[id];
    else next[id] = 1;
    onChange(next);
  };
  const setQty = (id, qty) => onChange({ ...selected, [id]: Math.max(1, Math.min(99, qty)) });

  return (
    <div>
      {/* Plan picker */}
      <div className="mb-6 max-w-md">
        <label htmlFor="estimate-plan" className="mb-1.5 block text-sm font-medium text-fg">
          {labels.planLabel}
        </label>
        <div className="relative">
          <select
            id="estimate-plan"
            value={planKey}
            onChange={(e) => onPlanChange(e.target.value)}
            className="h-11 w-full cursor-pointer appearance-none rounded-btn border border-border bg-bg-surface px-3.5 pr-10 text-[15px] text-fg transition-[border-color,box-shadow] hover:border-border-strong focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/40"
          >
            <option value="">{labels.planPlaceholder}</option>
            {categories.map((c) => (
              <optgroup key={c.id} label={c.name}>
                {c.plans.map((p) => (
                  <option key={p.id} value={`${c.id}:${p.id}`}>
                    {`${p.name} – ${formatPlanPrice(p)}`}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
          <Icon name="chevron-down" size={16} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-fg-muted" />
        </div>
      </div>

      {/* Add-ons */}
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {addons.map((addon) => {
          const checked = Boolean(selected[addon.id]);
          const unit = addonUnitPrice(addon, plan);
          const free = unit === 0;
          return (
            <li
              key={addon.id}
              className={cn(
                'flex flex-col rounded-card border bg-bg-surface shadow-card transition-colors duration-200',
                checked ? 'border-accent/60 bg-accent/[0.04]' : 'border-border hover:border-border-strong',
              )}
            >
              <label className="flex flex-1 cursor-pointer items-start gap-3 p-4">
                <input type="checkbox" className="peer sr-only" checked={checked} onChange={() => toggle(addon.id)} />
                <span
                  aria-hidden="true"
                  className={cn(
                    'mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-[6px] border transition-colors',
                    'peer-focus-visible:ring-2 peer-focus-visible:ring-accent peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-bg-surface',
                    checked ? 'border-accent-solid bg-accent-solid text-white' : 'border-border-strong bg-bg',
                  )}
                >
                  {checked && <Icon name="check" size={13} strokeWidth={3} />}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-2 text-sm font-medium text-fg">
                    <Icon name={addon.icon} size={15} className="shrink-0 text-accent-fg" />
                    {addon.name}
                  </span>
                  {addon.detail && <span className="mt-0.5 block text-xs text-fg-muted">{addon.detail}</span>}
                  <span className="mt-2 block text-sm">
                    {addon.from && <span className="text-fg-muted">{labels.fromLabel} </span>}
                    {free ? (
                      <>
                        <span className="font-semibold text-success">{labels.free}</span>{' '}
                        <span className="text-xs text-fg-muted line-through">{formatINR(addon.price)}</span>
                      </>
                    ) : (
                      <span className="font-semibold text-fg">{formatINR(unit)}</span>
                    )}
                    {addon.unit && !free && (
                      <span className="text-fg-muted"> {interpolate(labels.perUnit, { unit: addon.unit })}</span>
                    )}
                  </span>
                </span>
              </label>
              {checked && addon.quantity && (
                <div className="flex justify-end border-t border-border px-4 py-2.5">
                  <Stepper addon={addon} qty={selected[addon.id]} onChange={(q) => setQty(addon.id, q)} />
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
