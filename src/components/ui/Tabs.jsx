import { useRef } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/utils/cn';

/**
 * Segmented tabs with an animated active pill (shared layoutId).
 *   <Tabs tabs={[{ id, label, count? }]} value={id} onChange={setId} layoutId="skills-tab" />
 * Arrow keys move between tabs (WAI-ARIA tabs pattern).
 */
export default function Tabs({ tabs, value, onChange, layoutId, label, idPrefix, className }) {
  const listRef = useRef(null);

  const onKeyDown = (event) => {
    const index = tabs.findIndex((t) => t.id === value);
    let next = null;
    if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
    if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = tabs.length - 1;
    if (next === null) return;
    event.preventDefault();
    onChange(tabs[next].id);
    listRef.current?.querySelectorAll('[role="tab"]')[next]?.focus();
  };

  return (
    <div
      ref={listRef}
      role="tablist"
      aria-label={label}
      onKeyDown={onKeyDown}
      className={cn(
        'inline-flex max-w-full flex-wrap gap-1 rounded-[10px] border border-border bg-bg-surface p-1',
        className,
      )}
    >
      {tabs.map((tab) => {
        const active = tab.id === value;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            id={idPrefix ? `${idPrefix}-tab-${tab.id}` : undefined}
            aria-selected={active}
            aria-controls={idPrefix ? `${idPrefix}-panel` : undefined}
            tabIndex={active ? 0 : -1}
            onClick={() => onChange(tab.id)}
            className={cn(
              'relative flex min-h-11 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-btn px-2.5 py-2 text-[13px] font-medium sm:min-h-0 sm:gap-2 sm:px-3.5 sm:text-sm transition-colors duration-200 focus-visible:ring-offset-bg-surface',
              active ? 'text-fg' : 'text-fg-muted hover:text-fg-secondary',
            )}
          >
            {active && (
              <motion.span
                layoutId={layoutId}
                className="absolute inset-0 rounded-btn border border-border-strong bg-bg-raised shadow-[0_1px_0_0_rgba(255,255,255,0.04)_inset]"
                transition={{ type: 'spring', stiffness: 420, damping: 36 }}
              />
            )}
            <span className="relative">{tab.label}</span>
            {tab.count != null && (
              <span
                className={cn(
                  'relative font-mono text-[11px] transition-colors',
                  active ? 'text-accent-hover' : 'text-fg-muted',
                )}
              >
                {tab.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
