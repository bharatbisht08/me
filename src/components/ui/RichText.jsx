import { Fragment } from 'react';
import { cn } from '@/utils/cn';

/**
 * Renders a content string where **double-asterisk** segments are highlighted.
 * Keeps emphasis in the data file without allowing raw HTML.
 */
export default function RichText({ text = '', as: Component = 'span', className, strongClassName }) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return (
    <Component className={className}>
      {parts.map((part, i) =>
        part.startsWith('**') && part.endsWith('**') ? (
          <strong key={i} className={cn('font-medium text-fg', strongClassName)}>
            {part.slice(2, -2)}
          </strong>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </Component>
  );
}
