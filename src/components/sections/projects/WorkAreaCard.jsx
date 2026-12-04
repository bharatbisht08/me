import { Badge, Card, Icon } from '@/components/ui';

/** A product area I work in: icon, summary, highlights and typical stack. */
export default function WorkAreaCard({ area }) {
  return (
    <Card interactive padding="none" className="group flex h-full flex-col p-6">
      <div className="mb-5 flex items-center gap-3">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-btn bg-accent/10 text-accent-fg ring-1 ring-inset ring-accent/25 transition-colors duration-300 group-hover:bg-accent/15">
          <Icon name={area.icon} size={20} />
        </span>
        <h4 className="font-heading text-lg font-semibold leading-snug tracking-tight text-fg">{area.title}</h4>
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
