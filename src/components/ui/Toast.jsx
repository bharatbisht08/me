import { AnimatePresence, motion } from 'framer-motion';
import { EASE_OUT_EXPO } from '@/utils/motion';
import Icon from './Icon';

/**
 * Small status toast, bottom-centre. The live region is always mounted so
 * screen readers announce each new message.
 */
export default function Toast({ message, tone = 'success' }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed inset-x-0 bottom-24 z-[70] flex justify-center px-4 sm:bottom-8"
    >
      <AnimatePresence>
        {message && (
          <motion.div
            key={message}
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
            className="flex items-center gap-2 rounded-full border border-border-strong bg-bg-raised/95 px-4 py-2.5 text-sm font-medium text-fg shadow-card-hover backdrop-blur"
          >
            <Icon
              name={tone === 'success' ? 'check' : 'close'}
              size={15}
              className={tone === 'success' ? 'text-success' : 'text-danger'}
            />
            {message}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
