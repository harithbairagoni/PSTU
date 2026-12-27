import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X } from 'lucide-react';
import type { Leader } from '../types';

interface LeadershipModalProps {
  leader: Leader | null;
  onClose: () => void;
}

export default function LeadershipModal({ leader, onClose }: LeadershipModalProps) {
  useEffect(() => {
    if (!leader) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [leader, onClose]);

  return (
    <AnimatePresence>
      {leader && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#120D0B]/70 backdrop-blur-[2px]"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          role="dialog"
          aria-modal="true"
          aria-label={`Message from ${leader.name}`}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
            className="w-full max-w-2xl max-h-[88svh] overflow-y-auto bg-[var(--bg-surface)] rounded-2xl border border-[var(--border-subtle)] shadow-[0_32px_64px_-20px_rgba(0,0,0,0.5)]"
          >
            <div className="sticky top-0 flex items-center justify-between gap-3 px-5 sm:px-6 py-4 bg-[var(--bg-surface)]/95 backdrop-blur-md border-b border-[var(--border-subtle)]">
              <div className="flex items-center gap-3 min-w-0">
                <img
                  src={leader.image}
                  alt={leader.name}
                  className="w-11 h-11 rounded-full object-cover ring-1 ring-[var(--brand-gold)]/50 bg-[var(--bg-chip)] shrink-0"
                />
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--brand-text)] truncate">
                    {leader.role} · <span className="font-telugu">{leader.teluguRole}</span>
                  </p>
                  <h3 className="font-serif-display text-lg sm:text-xl font-medium text-[var(--ink-primary)] truncate">
                    {leader.name}
                  </h3>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close message"
                className="w-9 h-9 rounded-full hover:bg-[var(--bg-chip)] flex items-center justify-center text-[var(--ink-primary)] btn-press cursor-pointer shrink-0"
              >
                <X className="w-4.5 h-4.5" />
              </button>
            </div>

            <div className="p-5 sm:p-6 space-y-4">
              {leader.fullMessage.map((para, i) => (
                <p key={i} className="text-sm sm:text-[15px] leading-relaxed text-[var(--ink-secondary)]">
                  {para}
                </p>
              ))}
              <p className="pt-2 font-serif-display italic text-[var(--brand-text)] text-base">
                – With best wishes, {leader.name}
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
