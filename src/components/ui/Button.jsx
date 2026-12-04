import { forwardRef } from 'react';
import { cn } from '@/utils/cn';
import { scrollToSection } from '@/utils/scroll';
import Icon from './Icon';

const base =
  'group relative inline-flex select-none items-center justify-center gap-2 whitespace-nowrap ' +
  'rounded-btn font-medium transition-all duration-200 ease-out-expo ' +
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg ' +
  'disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50';

const variants = {
  primary:
    'bg-accent text-white shadow-[0_1px_0_0_rgba(255,255,255,0.15)_inset] ' +
    'hover:-translate-y-0.5 hover:bg-accent-hover hover:shadow-glow active:translate-y-0',
  secondary:
    'border border-border bg-bg-surface/60 text-fg ' +
    'hover:-translate-y-0.5 hover:border-border-strong hover:bg-bg-raised active:translate-y-0',
  ghost: 'text-fg-secondary hover:bg-bg-raised hover:text-fg',
};

const sizes = {
  sm: 'h-8 px-3 text-[13px]',
  md: 'h-10 px-4 text-sm',
  lg: 'h-12 px-6 text-[15px]',
};

const iconSizes = { sm: 14, md: 16, lg: 18 };

/**
 * Button
 *
 * Renders a <button> by default, an <a> when `href` is set, and smooth-scrolls
 * to a section when `scrollTo` is set (e.g. scrollTo="contact").
 *
 * Icons can be a registry name ("arrow-right") or a component.
 */
const Button = forwardRef(function Button(
  {
    variant = 'primary',
    size = 'md',
    leftIcon,
    rightIcon,
    href,
    scrollTo,
    external,
    className,
    children,
    onClick,
    type,
    ...props
  },
  ref,
) {
  const classes = cn(base, variants[variant], sizes[size], className);
  const iconSize = iconSizes[size];

  const renderIcon = (icon, position) => {
    if (!icon) return null;
    const iconProps = typeof icon === 'string' ? { name: icon } : { as: icon };
    return (
      <Icon
        {...iconProps}
        size={iconSize}
        className={cn(
          'shrink-0 transition-transform duration-200 ease-out-expo',
          position === 'right' && 'group-hover:translate-x-0.5',
        )}
      />
    );
  };

  const content = (
    <>
      {renderIcon(leftIcon, 'left')}
      {children}
      {renderIcon(rightIcon, 'right')}
    </>
  );

  if (href || scrollTo) {
    const handleClick = (event) => {
      if (scrollTo) {
        event.preventDefault();
        scrollToSection(scrollTo);
      }
      onClick?.(event);
    };

    return (
      <a
        ref={ref}
        href={href ?? `#${scrollTo}`}
        className={classes}
        onClick={handleClick}
        {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
        {...props}
      >
        {content}
      </a>
    );
  }

  return (
    <button ref={ref} type={type ?? 'button'} className={classes} onClick={onClick} {...props}>
      {content}
    </button>
  );
});

export default Button;
