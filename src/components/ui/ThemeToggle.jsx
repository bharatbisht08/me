import { AnimatePresence, motion } from 'framer-motion';
import portfolio from '@/data/portfolio';
import { useTheme } from '@/context/ThemeContext';
import { cn } from '@/utils/cn';
import Icon from './Icon';

/**
 * Round 40px theme toggle. Sun in light mode, moon in dark mode.
 * Passing the button to toggleTheme() makes the reveal start from its centre.
 * A native <button>, so Enter and Space work out of the box.
 */
export default function ThemeToggle({ className }) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';
  const label = isDark ? portfolio.ui.theme.toLight : portfolio.ui.theme.toDark;

  return (
    <button
      type="button"
      onClick={(e) => toggleTheme(e.currentTarget)}
      aria-label={label}
      title={label}
      className={cn(
        'touch-target relative grid h-10 w-10 shrink-0 place-items-center rounded-full border border-border bg-bg-surface/60 text-fg-secondary',
        'transition-colors duration-200 hover:border-border-strong hover:bg-bg-raised hover:text-fg active:bg-bg-surface',
        className,
      )}
    >
      <AnimatePresence initial={false} mode="popLayout">
        <motion.span
          key={isDark ? 'moon' : 'sun'}
          className="grid place-items-center"
          initial={{ rotate: -90, scale: 0, opacity: 0 }}
          animate={{ rotate: 0, scale: 1, opacity: 1 }}
          exit={{ rotate: 90, scale: 0, opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <Icon name={isDark ? 'moon' : 'sun'} size={18} />
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
