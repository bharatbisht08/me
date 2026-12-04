import { Badge, Card, Icon } from '@/components/ui';

/**
 * A product area I work in.
 * `compact` (home page): icon, title and a one-line summary.
 * Full (projects page): adds highlights and the typical stack.
 */
export default function WorkAreaCard({ area, compact = false }) {
  if (compact) {
    return (
      <div className="flex h-full items-start gap-3.5 rounded-card border border-border bg-bg-surface p-4 shadow-card transition-colors duration-200 hover:border-border-strong">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-btn bg-accent/10 text-accent-fg ring-1 ring-inset ring-accent/25">
          <Icon name={area.icon} size={18} />
        </span>
        <div className="min-w-0">
          <h4 className="font-heading text-[15px] font-semibold leading-snug text-fg">{area.title}</h4>
          <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-fg-secondary">{area.summary}</p>
        </div>
      </div>
    );
  }

  return (
    <Card interactive padding="none" className="group flex h-full flex-col p-6">
      <div className="mb-5 flex items-center gap-3">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-btn bg-accent/10 text-accent-fg ring-1 ring-inset ring-accent/25 transition-colors duration-300 group-hover:bg-accent/15">
          <Icon name={area.icon} size={20} />
        </span>
        <h3 className="font-heading text-lg font-semibold leading-snug tracking-tight text-fg">{area.title}</h3>
      </div>

      <p className="text-sm leading-relaxed text-fg-secondary">{area.summary}</p>

      <ul className="mb-6 mt-5 space-y-2">
        {area.highlights.map((h) => (
          <li key={h} className="flex items-start gap-2.5 text-sm text-fg-secondary">
            <Icon name="check" size={15} className="mt-0.5 shrink-0 text-accent-fg" />
            {h}
          </li>
        ))}
      </ul>

      <div className="mt-auto flex flex-wrap gap-1.5 border-t border-border pt-4">
        {area.tech.map((t) => (
          <Badge key={t} mono>
            {t}
          </Badge>
        ))}
      </div>
    </Card>
  );
}
