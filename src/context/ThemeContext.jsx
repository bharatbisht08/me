/* eslint-disable react-refresh/only-export-components */
import { createContext, useCallback, useContext, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import ThemeBurst from '@/components/layout/ThemeBurst';
import ThemeRevealFallback from '@/components/layout/ThemeRevealFallback';

/**
 * Theme system
 * - Light is the default. Dark is used only if the visitor chose it before
 *   (localStorage "theme"). The system preference is intentionally ignored.
 * - The inline script in index.html applies the saved theme before React
 *   loads, so there is no flash of the wrong theme.
 * - toggleTheme(buttonElement) plays the "light scatter" reveal from the
 *   button's centre (View Transitions API, with a clip-path overlay fallback).
 */

export const THEME_STORAGE_KEY = 'theme';
const REVEAL_DURATION = 700;
const REVEAL_EASING = 'cubic-bezier(0.4, 0, 0.2, 1)';

const ThemeContext = createContext({ theme: 'light', toggleTheme: () => {} });

const initialTheme = () =>
  typeof document !== 'undefined' && document.documentElement.classList.contains('dark') ? 'dark' : 'light';

function saveTheme(theme) {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Storage unavailable (private mode, blocked cookies) — the choice lasts for this page view only.
  }
}

const prefersReducedMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

/** Pause CSS transitions so the new theme appears crisply, not via colour fades. */
function pauseTransitions() {
  document.documentElement.classList.add('theme-switching');
}
function resumeTransitions() {
  requestAnimationFrame(() =>
    requestAnimationFrame(() => document.documentElement.classList.remove('theme-switching')),
  );
}

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(initialTheme);
  const [burst, setBurst] = useState(null); // { id, x, y, to }
  const [fallback, setFallback] = useState(null); // { id, x, y, radius, to }
  const busy = useRef(false);
  const pendingTheme = useRef(null);
  const themeRef = useRef(theme);
  themeRef.current = theme;

  // Apply the theme class synchronously after each commit (also inside flushSync,
  // which is what the View Transition snapshot needs).
  useLayoutEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  const toggleTheme = useCallback((origin) => {
    if (busy.current) return; // ignore clicks while an animation is running

    const next = themeRef.current === 'dark' ? 'light' : 'dark';
    saveTheme(next);

    const rect = origin?.getBoundingClientRect?.();

    // Reduced motion (or no origin): switch instantly — no circle, no rays.
    if (!rect || prefersReducedMotion()) {
      pauseTransitions();
      flushSync(() => setTheme(next));
      resumeTransitions();
      return;
    }

    busy.current = true;
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
    const id = Date.now();

    if (typeof document.startViewTransition === 'function') {
      const transition = document.startViewTransition(() => {
        pauseTransitions();
        // The burst mounts in the *new* state only, as its own view-transition
        // layer, so it draws above the expanding circle.
        flushSync(() => {
          setTheme(next);
          setBurst({ id, x, y, to: next });
        });
      });

      transition.ready
        .then(() => {
          document.documentElement.animate(
            { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
            { duration: REVEAL_DURATION, easing: REVEAL_EASING, pseudoElement: '::view-transition-new(root)' },
          );
        })
        .catch(() => {
          // Transition skipped (e.g. tab hidden) — the theme has still been applied.
        });

      transition.finished.finally(() => {
        resumeTransitions();
        busy.current = false;
      });
    } else {
      // Fallback: overlay in the new theme's colour grows from the icon,
      // then the theme switches underneath and the overlay fades out.
      pendingTheme.current = next;
      setBurst({ id, x, y, to: next });
      setFallback({ id, x, y, radius, to: next });
    }
  }, []);

  const onFallbackCovered = useCallback(() => {
    pauseTransitions();
    flushSync(() => setTheme(pendingTheme.current));
  }, []);

  const onFallbackDone = useCallback(() => {
    setFallback(null);
    resumeTransitions();
    busy.current = false;
  }, []);

  const clearBurst = useCallback(() => setBurst(null), []);

  const value = useMemo(() => ({ theme, toggleTheme }), [theme, toggleTheme]);

  return (
    <ThemeContext.Provider value={value}>
      {children}
      <ThemeRevealFallback
        reveal={fallback}
        duration={REVEAL_DURATION}
        easing={REVEAL_EASING}
        onCovered={onFallbackCovered}
        onDone={onFallbackDone}
      />
      <ThemeBurst burst={burst} onDone={clearBurst} />
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
