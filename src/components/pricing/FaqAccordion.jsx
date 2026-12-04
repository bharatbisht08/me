import { useId, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { cn } from '@/utils/cn';
import { EASE_OUT_EXPO } from '@/utils/motion';
import { fillPrices } from '@/utils/pricing';
import { Icon } from '@/components/ui';

/** Accessible accordion: each question is a button with aria-expanded / aria-controls. */
export default function FaqAccordion({ items }) {
  const [open, setOpen] = useState(0);
  const base = useId();

  return (
    <div className="divide-y divide-border rounded-card border border-border bg-bg-surface shadow-card">
      {items.map((item, i) => {
        const expanded = open === i;
        const btnId = `${base}-q${i}`;
        const panelId = `${base}-a${i}`;
        return (
          <div key={item.q}>
            <h3>
              <button
                id={btnId}
                type="button"
                aria-expanded={expanded}
                aria-controls={panelId}
                onClick={() => setOpen(expanded ? -1 : i)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-[15px] font-medium text-fg transition-colors hover:bg-bg-raised/50 sm:px-6 sm:py-5"
              >
                {item.q}
                <Icon
                  name="chevron-down"
                  size={18}
                  className={cn('shrink-0 text-fg-muted transition-transform duration-300', expanded && 'rotate-180 text-accent-fg')}
                />
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {expanded && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={btnId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
                  className="overflow-hidden"
                >
                  <p className="px-5 pb-5 text-sm leading-relaxed text-fg-secondary sm:px-6">{fillPrices(item.a)}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
