import { cn } from '@/utils/cn';

/** Centres content at max 1200px with responsive side padding (24px → 32px). */
export default function Container({ as: Component = 'div', className, children, ...props }) {
  return (
    <Component className={cn('mx-auto w-full max-w-container px-6 md:px-8', className)} {...props}>
      {children}
    </Component>
  );
}
