import { payment } from '@/data/pricing';
import { Icon } from '@/components/ui';

function Schedule({ schedule }) {
  return (
    <div>
      <p className="mb-2.5 text-sm font-medium text-fg">{schedule.label}</p>
      <div className="flex overflow-hidden rounded-btn border border-border">
        {schedule.milestones.map((m, i) => (
          <div
            key={m.label}
            style={{ flexBasis: `${m.percent}%` }}
            className={i === 0 ? 'bg-accent/15 px-3 py-2.5' : 'border-l border-border bg-bg/60 px-3 py-2.5'}
          >
            <p className="font-heading text-lg font-semibold text-fg">{m.percent}%</p>
            <p className="text-xs leading-snug text-fg-secondary">{m.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Payment schedule (50/50, or 40/30/30 for web apps), methods and the GST note. */
export default function PaymentTerms() {
  return (
    <div className="rounded-card border border-border bg-bg-surface p-6 shadow-card sm:p-8">
      <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-accent-fg">{payment.eyebrow}</p>
      <h2 className="mt-2 font-heading text-2xl font-semibold tracking-tight">{payment.title}</h2>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {Object.values(payment.schedules).map((s) => (
          <Schedule key={s.label} schedule={s} />
        ))}
      </div>

      <div className="mt-6 flex flex-col gap-4 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 text-sm text-fg-muted">{payment.methodsLabel}</span>
          {payment.methods.map((m) => (
            <span key={m.label} className="inline-flex items-center gap-1.5 rounded-full border border-border bg-bg/60 px-3 py-1 text-sm text-fg-secondary">
              <Icon name={m.icon} size={14} className="text-accent-fg" />
              {m.label}
            </span>
          ))}
        </div>
        <p className="flex items-center gap-2 text-sm text-fg-secondary">
          <Icon name="shield" size={15} className="shrink-0 text-success" />
          {payment.gstNotes[payment.gstMode]}
        </p>
      </div>
    </div>
  );
}
