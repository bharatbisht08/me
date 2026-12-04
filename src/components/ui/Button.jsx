import { forwardRef, isValidElement } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/utils/cn';
import useGoToSection from '@/hooks/useGoToSection';
import Icon from './Icon';

const base =
  'touch-target group relative inline-flex select-none items-center justify-center gap-2 whitespace-nowrap ' +
  'rounded-btn font-medium transition-all duration-200 ease-out-expo ' +
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg ' +
  'disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50';

const variants = {
  // accent-solid keeps white text above WCAG AA (see tailwind.config.js).
  primary:
    'bg-accent-solid text-white shadow-[0_1px_0_0_rgba(255,255,255,0.15)_inset] ' +
    'hover:-translate-y-0.5 hover:bg-accent-solid-hover hover:shadow-glow active:translate-y-0 active:shadow-none',
  secondary:
    'border border-border bg-bg-surface/60 text-fg ' +
    'hover:-translate-y-0.5 hover:border-border-strong hover:bg-bg-raised active:translate-y-0 active:bg-bg-surface',
  ghost: 'text-fg-secondary hover:bg-bg-raised hover:text-fg active:bg-bg-surface',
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
 * Renders a <button> by default, an <a> when `href` is set, a router <Link>
 * when `to` is set (e.g. to="/pricing"), and smooth-scrolls to a section when
 * `scrollTo` is set (e.g. scrollTo="contact") — from any page.
 *
 * Icons can be a registry name ("arrow-right"), a component, or an element.
 * `loading` shows a spinner, disables the button and sets aria-busy.
 */
const Button = forwardRef(function Button(
  {
    variant = 'primary',
    size = 'md',
    leftIcon,
    rightIcon,
    href,
    to,
    scrollTo,
    external,
    className,
    children,
    onClick,
    type,
    loading = false,
    disabled,
    ...props
  },
  ref,
) {
  const goToSection = useGoToSection();
  const { pathname } = useLocation();
  const classes = cn(base, variants[variant], sizes[size], loading && 'disabled:opacity-100', className);
  const iconSize = iconSizes[size];

  const renderIcon = (icon, position) => {
    if (!icon) return null;
    if (isValidElement(icon)) return icon;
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
      {loading ? (
        <Icon name="loader" size={iconSize} className="shrink-0 animate-spin" />
      ) : (
        renderIcon(leftIcon, 'left')
      )}
      {children}
      {renderIcon(rightIcon, 'right')}
    </>
  );

  if (to) {
    return (
      <Link ref={ref} to={to} className={classes} onClick={onClick} {...props}>
        {content}
      </Link>
    );
  }

  if (href || scrollTo) {
    const handleClick = (event) => {
      if (scrollTo) {
        event.preventDefault();
        goToSection(scrollTo);
      }
      onClick?.(event);
    };

    return (
      <a
        ref={ref}
        href={href ?? (pathname === '/' ? `#${scrollTo}` : `/#${scrollTo}`)}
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
    <button
      ref={ref}
      type={type ?? 'button'}
      className={classes}
      onClick={onClick}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    >
      {content}
    </button>
  );
});

export default Button;
