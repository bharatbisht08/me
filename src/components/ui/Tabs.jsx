import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/utils/cn';
import TechIcon from './TechIcon';

/**
 * Segmented tabs with an animated active pill (shared layoutId).
 *   <Tabs tabs={[{ id, label, count?, icon? }]} value={id} onChange={setId} layoutId="skills-tab" />
 * Arrow keys move between tabs (WAI-ARIA tabs pattern).
 * `scrollable` keeps tabs on one line and scrolls horizontally on small screens.
 */
export default function Tabs({ tabs, value, onChange, layoutId, label, idPrefix, scrollable = false, className }) {
  const listRef = useRef(null);

  // Keep the active tab visible inside a horizontally scrolling list.
  useEffect(() => {
    const list = listRef.current;
    if (!scrollable || !list) return;
    const tab = list.querySelector('[aria-selected="true"]');
    if (!tab) return;
    const left = tab.offsetLeft - list.clientWidth / 2 + tab.clientWidth / 2;
    list.scrollTo({ left, behavior: 'smooth' });
  }, [value, scrollable]);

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
        'gap-1 rounded-[10px] border border-border bg-bg-surface p-1',
        scrollable
          ? // Right-edge fade hints that more tabs scroll into view on small screens.
            'no-scrollbar flex w-full flex-nowrap overflow-x-auto [mask-image:linear-gradient(to_right,#000_80%,transparent)] md:inline-flex md:w-auto md:max-w-full md:[mask-image:none]'
          : 'inline-flex max-w-full flex-wrap',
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
            {tab.icon && <TechIcon name={tab.icon} size={16} className="relative shrink-0" />}
            <span className="relative">{tab.label}</span>
            {tab.count != null && (
              <span
                className={cn(
                  'relative font-mono text-[11px] transition-colors',
                  active ? 'text-accent-fg' : 'text-fg-muted',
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
