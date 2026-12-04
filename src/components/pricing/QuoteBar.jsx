import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { pricingPage } from '@/data/pricing';
import { interpolate } from '@/utils/format';
import { EASE_OUT_EXPO } from '@/utils/motion';
import { formatINR } from '@/utils/pricing';
import { AnimatedNumber, Button, Container, Icon } from '@/components/ui';

const labels = pricingPage.quoteBar;

/**
 * Sticky bottom bar: selected plan + add-ons = estimated total.
 * While visible it publishes its height as --floating-offset so the floating
 * buttons and page bottom move up instead of being covered.
 */
export default function QuoteBar({ category, plan, quote, onGetQuote, onClear }) {
  const ref = useRef(null);
  const visible = Boolean(plan);

  useEffect(() => {
    const root = document.documentElement;
    if (!visible || !ref.current) {
      root.style.removeProperty('--floating-offset');
      return undefined;
    }
    const update = () => root.style.setProperty('--floating-offset', `${ref.current?.offsetHeight ?? 0}px`);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(ref.current);
    return () => {
      ro.disconnect();
      root.style.removeProperty('--floating-offset');
    };
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          ref={ref}
          role="region"
          aria-label={labels.total}
          initial={{ y: '100%' }}
          animate={{ y: 0 }}
          exit={{ y: '100%' }}
          transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
          className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-bg/85 shadow-[0_-12px_40px_-16px_rgba(0,0,0,0.25)] backdrop-blur-xl"
        >
          <Container className="flex flex-wrap items-center gap-x-6 gap-y-3 py-3 sm:flex-nowrap sm:py-4">
            <div className="min-w-0 flex-1">
              <p className="text-[11px] uppercase tracking-wider text-fg-muted">{labels.plan}</p>
              <p className="truncate text-sm font-medium text-fg">
                {category.shortName} – {plan.name}{' '}
                <span className="text-fg-muted">
                  ·{' '}
                  {quote.items.length
                    ? interpolate(labels.addons, { count: quote.items.length })
                    : labels.noAddons}
                </span>
              </p>
            </div>
            <div className="text-right">
              <p className="text-[11px] uppercase tracking-wider text-fg-muted">{labels.total}</p>
              <AnimatedNumber
                value={quote.total}
                format={(n) => `${formatINR(n)}${plan.priceSuffix ?? ''}`}
                className="font-heading text-xl font-semibold tracking-tight text-fg sm:text-2xl"
              />
            </div>
            <div className="flex w-full items-center gap-2 sm:w-auto">
              <button
                type="button"
                onClick={onClear}
                aria-label={labels.clear}
                title={labels.clear}
                className="touch-target grid h-10 w-10 shrink-0 place-items-center rounded-btn border border-border text-fg-muted transition-colors hover:bg-bg-raised hover:text-fg"
              >
                <Icon name="close" size={16} />
              </button>
              <Button onClick={onGetQuote} rightIcon="arrow-right" className="flex-1 sm:flex-none">
                {labels.cta}
              </Button>
            </div>
          </Container>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
