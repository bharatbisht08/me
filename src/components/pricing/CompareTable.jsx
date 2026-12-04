import { pricingPage } from '@/data/pricing';
import { interpolate } from '@/utils/format';
import { cn } from '@/utils/cn';
import { formatPlanPrice } from '@/utils/pricing';
import { Icon } from '@/components/ui';

const labels = pricingPage.compare;

function Cell({ value }) {
  if (value === true) {
    return (
      <span className="inline-grid h-6 w-6 place-items-center rounded-full bg-success/15 text-success">
        <Icon name="check" size={13} strokeWidth={2.5} />
        <span className="sr-only">{labels.included}</span>
      </span>
    );
  }
  if (value === false) {
    return (
      <span className="inline-grid h-6 w-6 place-items-center rounded-full bg-fg/[0.06] text-fg-muted">
        <Icon name="close" size={12} strokeWidth={2.5} />
        <span className="sr-only">{labels.notIncluded}</span>
      </span>
    );
  }
  return <span className="text-sm font-medium text-fg">{value}</span>;
}

/** Full feature comparison for one category: sticky header, horizontal scroll on mobile. */
export default function CompareTable({ category }) {
  const rows = [
    { label: labels.price, values: category.plans.map((p) => formatPlanPrice(p)) },
    ...(category.specs ?? []).map((s) => ({ label: s.label, values: category.plans.map((p) => p.specs[s.key]) })),
    { label: labels.delivery, values: category.plans.map((p) => p.delivery) },
    { label: labels.revisions, values: category.plans.map((p) => p.revisions) },
    ...category.features.map((f) => ({ label: f.label, values: category.plans.map((p) => p.features.includes(f.label)) })),
  ];

  return (
    <div className="max-h-[75vh] overflow-auto rounded-card border border-border bg-bg-surface shadow-card">
      <table className="w-full min-w-[560px] border-separate border-spacing-0 text-left">
        <caption className="sr-only">{interpolate(labels.caption, { category: category.name })}</caption>
        <thead>
          <tr>
            <th
              scope="col"
              className="sticky left-0 top-0 z-20 border-b border-border bg-bg-surface px-4 py-4 font-mono text-xs font-medium uppercase tracking-[0.12em] text-fg-muted"
            >
              {labels.feature}
            </th>
            {category.plans.map((plan) => (
              <th
                key={plan.id}
                scope="col"
                className={cn(
                  'sticky top-0 z-10 border-b border-border bg-bg-surface px-4 py-4 text-center font-heading text-base font-semibold text-fg',
                  plan.popular && 'text-accent-fg',
                )}
              >
                {plan.name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, r) => (
            <tr key={row.label} className="group">
              <th
                scope="row"
                className={cn(
                  'sticky left-0 z-[5] border-b border-border bg-bg-surface px-4 py-3 text-sm font-normal text-fg-secondary group-hover:bg-bg-raised',
                  r === rows.length - 1 && 'border-b-0',
                )}
              >
                {row.label}
              </th>
              {row.values.map((value, i) => (
                <td
                  key={category.plans[i].id}
                  className={cn(
                    'border-b border-border px-4 py-3 text-center group-hover:bg-bg-raised/60',
                    category.plans[i].popular && 'bg-accent/[0.04]',
                    r === rows.length - 1 && 'border-b-0',
                  )}
                >
                  <Cell value={value} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
