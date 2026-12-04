import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import portfolio from '@/data/portfolio';
import { EASE_OUT_EXPO } from '@/utils/motion';

const DURATION_MS = 1100; // total on-screen time, well under the 1.5s budget
const SESSION_KEY = 'intro-seen';

function alreadySeen() {
  try {
    return sessionStorage.getItem(SESSION_KEY) === '1';
  } catch {
    return false;
  }
}

/**
 * Short branded intro shown once per browser session. Skipped entirely for
 * reduced-motion users and on repeat visits within the session.
 * Calls `onDone` as soon as it starts leaving so the hero can animate in.
 */
export default function IntroLoader({ onDone }) {
  const { personal, ui } = portfolio;
  const reduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(() => !alreadySeen());

  useEffect(() => {
    if (!visible || reduceMotion) {
      setVisible(false);
      onDone();
      return undefined;
    }
    const t = setTimeout(() => {
      try {
        sessionStorage.setItem(SESSION_KEY, '1');
      } catch {
        // storage unavailable (private mode) — intro simply shows again next time
      }
      setVisible(false);
      onDone();
    }, DURATION_MS);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <AnimatePresence>
      {visible && !reduceMotion && (
        <motion.div
          key="intro"
          role="status"
          aria-label={ui.loading}
          className="fixed inset-0 z-[90] grid place-items-center bg-bg"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
        >
          <motion.div
            className="flex flex-col items-center"
            exit={{ scale: 1.06, opacity: 0 }}
            transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
              className="relative grid h-20 w-20 place-items-center rounded-2xl border border-border bg-bg-surface shadow-glow"
            >
              <span className="font-heading text-3xl font-semibold tracking-tight text-fg">
                {personal.initials}
              </span>
              <motion.span
                aria-hidden="true"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.35, type: 'spring', stiffness: 500, damping: 18 }}
                className="absolute bottom-3.5 right-3.5 h-2 w-2 rounded-full bg-accent"
              />
            </motion.div>

            <div className="mt-6 h-px w-32 overflow-hidden rounded-full bg-border" aria-hidden="true">
              <motion.div
                className="h-full w-full origin-left bg-accent-hover"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: (DURATION_MS - 150) / 1000, ease: [0.65, 0, 0.35, 1] }}
              />
            </div>
            <motion.p
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="mt-4 font-mono text-xs uppercase tracking-[0.2em] text-fg-muted"
            >
              {personal.name}
            </motion.p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
