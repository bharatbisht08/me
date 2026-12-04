import { cn } from '@/utils/cn';
import Icon from './Icon';

const sizes = {
  sm: { box: 'h-9 w-9', icon: 16 },
  md: { box: 'h-10 w-10', icon: 18 },
};

/** Row of square icon links. `links` = [{ label, href, icon }] from data. */
export default function SocialLinks({ links = [], size = 'sm', className, itemClassName }) {
  return (
    <ul className={cn('flex items-center gap-2', className)}>
      {links.filter((link) => link.href).map((link) => {
        const external = /^https?:/.test(link.href);
        return (
          <li key={link.label}>
            <a
              href={link.href}
              aria-label={link.label}
              title={link.label}
              {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
              className={cn(
                'touch-target grid place-items-center rounded-btn border border-border bg-bg-surface/40 text-fg-secondary',
                'transition-all duration-200 ease-out-expo hover:-translate-y-0.5 hover:border-border-strong hover:bg-bg-raised hover:text-fg',
                sizes[size].box,
                itemClassName,
              )}
            >
              <Icon name={link.icon} size={sizes[size].icon} />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
