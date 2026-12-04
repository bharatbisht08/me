import { useRef } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { cn } from '@/utils/cn';
import { EASE_OUT_EXPO } from '@/utils/motion';
import useFocusTrap from '@/hooks/useFocusTrap';
import useLockBodyScroll from '@/hooks/useLockBodyScroll';

function Panel({ onClose, labelledBy, className, children }) {
  const panelRef = useRef(null);
  useLockBodyScroll(true);
  useFocusTrap(panelRef, { onEscape: onClose });

  return (
    <motion.div
      className="fixed inset-0 z-[60] flex items-end justify-center sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      {/* Backdrop — clicking it closes the dialog */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className="absolute inset-0 bg-[#05050A]/80 backdrop-blur-sm"
      />
      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
        tabIndex={-1}
        initial={{ opacity: 0, y: 32, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 24, scale: 0.98 }}
        transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
        className={cn(
          'relative max-h-[92svh] w-full overflow-y-auto overscroll-contain rounded-t-card border border-border bg-bg-surface shadow-[0_40px_120px_-20px_rgba(0,0,0,0.9)] outline-none sm:rounded-card',
          className,
        )}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

/**
 * Accessible modal dialog rendered in a portal.
 * Closes on Escape and backdrop click; traps focus and locks page scroll while open.
 */
export default function Modal({ open, onClose, labelledBy, className, children }) {
  if (typeof document === 'undefined') return null;
  return createPortal(
    <AnimatePresence>
      {open && (
        <Panel onClose={onClose} labelledBy={labelledBy} className={className}>
          {children}
        </Panel>
      )}
    </AnimatePresence>,
    document.body,
  );
}
