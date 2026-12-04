import { clsx } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

/**
 * Teach tailwind-merge about our custom design tokens so that, e.g.,
 * `cn('rounded-card', 'rounded-btn')` correctly keeps only the last one.
 */
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      rounded: [{ rounded: ['card', 'btn'] }],
      shadow: [{ shadow: ['glow', 'glow-lg', 'card', 'card-hover', 'elevated'] }],
      'font-family': [{ font: ['sans', 'heading', 'mono'] }],
    },
  },
});

/** Merge conditional class names, resolving Tailwind conflicts (last wins). */
export function cn(...inputs) {
  return twMerge(clsx(inputs));
}
