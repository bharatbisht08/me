import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import portfolio from '@/data/portfolio';
import { whatsappLink } from '@/utils/clipboard';
import { EASE_OUT_EXPO } from '@/utils/motion';
import { scrollToTop } from '@/utils/scroll';
import { Icon } from '@/components/ui';

const SHOW_TOP_AFTER = 600; // px

/**
 * Bottom-right floating controls:
 *  - "Back to top" — appears after scrolling down.
 *  - WhatsApp "Hire Me" — always available, but steps aside while the Contact
 *    section (which already has the form) is on screen.
 */
export default function FloatingActions() {
  const { contact, ui } = portfolio;
  const [showTop, setShowTop] = useState(false);
  const [contactInView, setContactInView] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setShowTop(window.scrollY > SHOW_TOP_AFTER);
      const el = document.getElementById('contact');
      if (el) {
        const r = el.getBoundingClientRect();
        setContactInView(r.top < window.innerHeight * 0.6 && r.bottom > window.innerHeight * 0.4);
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const pop = {
    initial: { opacity: 0, y: 12, scale: 0.9 },
    animate: { opacity: 1, y: 0, scale: 1 },
    exit: { opacity: 0, y: 12, scale: 0.9 },
    transition: { duration: 0.3, ease: EASE_OUT_EXPO },
  };

  return (
    <div className="pointer-events-none fixed bottom-[calc(1rem+var(--floating-offset,0px))] right-4 z-30 flex flex-col items-end gap-3 transition-[bottom] duration-300 sm:bottom-[calc(1.5rem+var(--floating-offset,0px))] sm:right-6">
      <AnimatePresence>
        {showTop && (
          <motion.button
            key="top"
            type="button"
            {...pop}
            onClick={scrollToTop}
            aria-label={ui.backToTop}
            title={ui.backToTop}
            className="pointer-events-auto grid h-11 w-11 place-items-center rounded-full border border-border-strong bg-bg-raised/90 text-fg-secondary shadow-card-hover backdrop-blur transition-colors hover:border-accent/50 hover:text-fg active:bg-bg-surface"
          >
            <Icon name="arrow-up" size={18} />
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {!contactInView && (
          <motion.a
            key="hire"
            {...pop}
            href={whatsappLink(contact.whatsapp.number, contact.whatsapp.message)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={ui.floatingCta.ariaLabel}
            className="group pointer-events-auto flex h-14 items-center gap-2.5 rounded-full bg-accent-solid pl-4 pr-4 text-[15px] font-medium text-white shadow-[0_12px_32px_-8px_rgba(85,88,238,0.65)] transition-[background-color,transform] duration-200 hover:-translate-y-0.5 hover:bg-accent-solid-hover active:translate-y-0 sm:pr-5"
          >
            <Icon name="whatsapp" size={22} />
            <span className="hidden sm:inline">{ui.floatingCta.label}</span>
          </motion.a>
        )}
      </AnimatePresence>
    </div>
  );
}
