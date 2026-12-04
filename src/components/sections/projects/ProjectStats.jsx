import { cn } from '@/utils/cn';
import { projectStats } from '@/utils/projects';

/** Live-project counts (derived from data). `variant="inline"` for compact pills. */
export default function ProjectStats({ variant = 'strip', className }) {
  const stats = projectStats();

  if (variant === 'inline') {
    return (
      <ul className={cn('flex flex-wrap gap-2', className)}>
        {stats
          .filter((s) => s.id !== 'live')
          .map((s) => (
            <li key={s.id} className="inline-flex items-center gap-1.5 rounded-full border border-border bg-bg-surface px-3 py-1 text-xs text-fg-secondary">
              <span className="font-heading text-sm font-semibold text-fg">{s.value}</span>
              {s.label}
            </li>
          ))}
      </ul>
    );
  }

  return (
    <dl
      className={cn(
        'grid grid-cols-2 gap-px overflow-hidden rounded-card border border-border bg-border md:grid-cols-4',
        className,
      )}
    >
      {stats.map((s) => (
        <div key={s.id} className="flex flex-col gap-1 bg-bg-surface/80 px-5 py-4 backdrop-blur">
          <dt className="order-2 text-xs text-fg-muted sm:text-sm">{s.label}</dt>
          <dd className="order-1 font-heading text-3xl font-semibold tracking-tight text-fg">{s.value}</dd>
        </div>
      ))}
    </dl>
  );
}
