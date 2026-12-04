import { cn } from '@/utils/cn';

const variants = {
  default: 'border-border bg-bg-surface text-fg-secondary',
  accent: 'border-accent/30 bg-accent/10 text-accent-hover',
  success: 'border-success/30 bg-success/10 text-success',
  outline: 'border-border bg-transparent text-fg-secondary',
};

const dotColors = {
  default: 'bg-fg-muted',
  accent: 'bg-accent',
  success: 'bg-success',
  outline: 'bg-fg-muted',
};

const sizes = {
  sm: 'h-6 px-2.5 text-xs gap-1.5',
  md: 'h-7 px-3 text-[13px] gap-2',
};

/**
 * Badge: small pill, optionally with a status dot.
 *
 *   <Badge variant="success" dot pulse>Available for work</Badge>
 *   <Badge mono>React</Badge>
 *
 * `dot` may be `true` (uses the variant colour) or a Tailwind bg class.
 */
export default function Badge({
  variant = 'default',
  size = 'sm',
  dot = false,
  pulse = false,
  mono = false,
  className,
  children,
  ...props
}) {
  const dotClass = typeof dot === 'string' ? dot : dotColors[variant];

  return (
    <span
      className={cn(
        'inline-flex items-center whitespace-nowrap rounded-full border font-medium leading-none',
        variants[variant],
        sizes[size],
        mono && 'font-mono font-normal tracking-tight',
        className,
      )}
      {...props}
    >
      {dot && (
        <span className="relative flex h-1.5 w-1.5 shrink-0" aria-hidden="true">
          {pulse && (
            <span
              className={cn('absolute inset-0 rounded-full animate-pulse-dot', dotClass)}
            />
          )}
          <span className={cn('relative h-1.5 w-1.5 rounded-full', dotClass)} />
        </span>
      )}
      {children}
    </span>
  );
}
