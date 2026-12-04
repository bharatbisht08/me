import { cn } from '@/utils/cn';

const paddings = {
  none: '',
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8',
};

/**
 * Card: surface background, 1px border, 12px radius.
 * With `interactive` the border brightens and the card lifts on hover.
 *
 *   <Card interactive as="a" href="...">...</Card>
 */
export default function Card({
  as: Component = 'div',
  interactive = false,
  padding = 'md',
  className,
  children,
  ...props
}) {
  return (
    <Component
      className={cn(
        'relative rounded-card border border-border bg-bg-surface shadow-card',
        paddings[padding],
        interactive &&
          'transition-all duration-300 ease-out-expo hover:-translate-y-1 hover:border-border-strong hover:bg-bg-raised/40 hover:shadow-card-hover',
        className,
      )}
      {...props}
    >
      {children}
    </Component>
  );
}
