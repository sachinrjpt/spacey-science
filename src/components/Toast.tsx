import { AnimatePresence, motion } from 'framer-motion';

interface ToastProps {
  message: string;
  visible: boolean;
}

export function Toast({ message, visible }: ToastProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-live="polite"
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 400, damping: 28 }}
          className="fixed bottom-7 left-1/2 -translate-x-1/2 z-[999] flex items-center gap-3 whitespace-nowrap rounded-full px-6 py-3 text-sm font-semibold text-slate-100 shadow-2xl bg-[#0f172a]/95 border border-indigo-900/40 backdrop-blur-xl"
        >
          {message}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
