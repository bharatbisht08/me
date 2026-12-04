import { cn } from '@/utils/cn';
import { hexToRgba } from '@/utils/color';

/* ------------------------------------------------------------------ */
/* Generated app mockups — used until real screenshots are added.      */
/* Purely decorative shapes tinted with the project colour.            */
/* ------------------------------------------------------------------ */

const bar = 'rounded-full bg-fg/10';

function DashboardMock() {
  const heights = [40, 65, 50, 80, 60, 92, 72, 85];
  return (
    <div className="flex h-full gap-[4%] p-[4%]">
      <div className="flex w-[18%] flex-col gap-[8%] rounded-md bg-fg/[0.03] p-[5%]">
        <div className="h-[6%] w-3/4 rounded-full bg-[var(--c)]" />
        {[70, 55, 80, 60, 45].map((w, i) => (
          <div key={i} className={cn(bar, 'h-[3%]')} style={{ width: `${w}%` }} />
        ))}
      </div>
      <div className="flex flex-1 flex-col gap-[5%]">
        <div className="grid h-[22%] grid-cols-3 gap-[4%]">
          {[0, 1, 2].map((i) => (
            <div key={i} className="flex flex-col justify-center gap-[12%] rounded-md border border-fg/5 bg-fg/[0.03] px-[10%]">
              <div className={cn(bar, 'h-[10%] w-1/2')} />
              <div className="h-[18%] w-3/4 rounded-full" style={{ background: i === 0 ? 'var(--c)' : 'rgb(var(--fg) / 0.14)' }} />
            </div>
          ))}
        </div>
        <div className="flex flex-1 items-end gap-[3%] rounded-md border border-fg/5 bg-fg/[0.03] p-[4%]">
          {heights.map((h, i) => (
            <div
              key={i}
              className="flex-1 rounded-t-sm"
              style={{ height: `${h}%`, background: i === 5 ? 'var(--c)' : 'var(--c-soft)' }}
            />
          ))}
        </div>
        <div className="flex h-[20%] flex-col justify-around rounded-md border border-fg/5 bg-fg/[0.03] px-[4%]">
          {[85, 70, 78].map((w, i) => (
            <div key={i} className={cn(bar, 'h-[10%]')} style={{ width: `${w}%` }} />
          ))}
        </div>
      </div>
    </div>
  );
}

function FormMock() {
  return (
    <div className="grid h-full place-items-center p-[5%]">
      <div className="flex h-full w-[58%] flex-col gap-[5%] rounded-lg border border-fg/5 bg-fg/[0.03] p-[5%]">
        <div className="flex items-center gap-[4%]">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="flex flex-1 items-center gap-[6%]">
              <div
                className="aspect-square w-[22%] rounded-full"
                style={{ background: i < 2 ? 'var(--c)' : 'rgb(var(--fg) / 0.1)' }}
              />
              <div className="h-[3px] flex-1 rounded-full" style={{ background: i < 1 ? 'var(--c)' : 'rgb(var(--fg) / 0.07)' }} />
            </div>
          ))}
        </div>
        <div className={cn(bar, 'h-[5%] w-1/2 bg-fg/20')} />
        {[0, 1, 2].map((i) => (
          <div key={i} className="flex flex-col gap-[14%]" style={{ height: '13%' }}>
            <div className={cn(bar, 'h-[22%] w-1/4')} />
            <div className="flex-1 rounded-md border border-fg/10 bg-bg/40" />
          </div>
        ))}
        <div className="mt-auto h-[11%] rounded-md" style={{ background: 'var(--c)' }} />
      </div>
    </div>
  );
}

function ListMock() {
  return (
    <div className="flex h-full flex-col gap-[4%] p-[5%]">
      <div className="flex items-center justify-between">
        <div className={cn(bar, 'h-[0.6rem] w-1/4 bg-fg/20')} />
        <div className="h-[0.9rem] w-[14%] rounded-md" style={{ background: 'var(--c)' }} />
      </div>
      <div className="flex flex-1 flex-col justify-between rounded-md border border-fg/5 bg-fg/[0.03] p-[3%]">
        {[0, 1, 2, 3, 4].map((i) => (
          <div key={i} className="flex items-center gap-[3%]">
            <div className="aspect-square w-[5%] rounded-full bg-fg/10" />
            <div className={cn(bar, 'h-[0.4rem]')} style={{ width: `${[38, 30, 42, 26, 34][i]}%` }} />
            <div className="ml-auto h-[0.7rem] w-[12%] rounded-full" style={{ background: i % 2 ? 'rgb(var(--fg) / 0.07)' : 'var(--c-soft)' }} />
          </div>
        ))}
      </div>
    </div>
  );
}

const MOCKS = [DashboardMock, FormMock, ListMock];

export function MockScreen({ variant = 0, color = '#6366F1' }) {
  const Mock = MOCKS[variant % MOCKS.length];
  return (
    <div
      aria-hidden="true"
      className="relative h-full w-full overflow-hidden bg-bg-surface dark:bg-[#0D0D14]"
      style={{ '--c': color, '--c-soft': hexToRgba(color, 0.28) }}
    >
      <div
        className="absolute inset-0"
        style={{ background: `radial-gradient(70% 60% at 70% 0%, ${hexToRgba(color, 0.12)}, transparent 70%)` }}
      />
      <div className="relative h-full">
        <Mock />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Browser-window frame                                                */
/* ------------------------------------------------------------------ */

/**
 * Screenshot inside a browser mockup (3 dots + address bar).
 * Falls back to a generated mockup when `src` is empty.
 */
const hostname = (url = '') => {
  try {
    return new URL(url).host.replace(/^www\./, '');
  } catch {
    return url;
  }
};

export default function ProjectVisual({
  project,
  src,
  variant = 0,
  alt = '',
  compact = false,
  zoomOnHover = false,
  className,
}) {
  return (
    <div
      className={cn(
        'overflow-hidden rounded-card border border-border bg-bg-raised shadow-elevated',
        className,
      )}
    >
      <div className={cn('flex items-center gap-3 border-b border-border bg-bg/70', compact ? 'px-3 py-2' : 'px-4 py-2.5')}>
        <div className="flex gap-1.5" aria-hidden="true">
          {[0, 1, 2].map((i) => (
            <span key={i} className={cn('rounded-full bg-border-strong', compact ? 'h-2 w-2' : 'h-2.5 w-2.5')} />
          ))}
        </div>
        {project.url && (
          <div
            className={cn(
              'mx-auto truncate rounded-md border border-border bg-bg-surface text-center font-mono text-fg-muted',
              compact ? 'max-w-[60%] px-2 py-0.5 text-[10px]' : 'max-w-[55%] px-3 py-1 text-[11px]',
            )}
          >
            {hostname(project.url)}
          </div>
        )}
        {project.url && <div className={compact ? 'w-[34px]' : 'w-[42px]'} aria-hidden="true" />}
      </div>
      <div className="relative aspect-[16/10] overflow-hidden">
        <div
          className={cn(
            'h-full w-full',
            zoomOnHover && 'transition-transform duration-700 ease-out-expo group-hover:scale-[1.04]',
          )}
        >
          {src ? (
            <img src={src} alt={alt} loading="lazy" className="h-full w-full object-cover object-top" />
          ) : (
            <MockScreen variant={variant} color={project.color} />
          )}
        </div>
      </div>
    </div>
  );
}
