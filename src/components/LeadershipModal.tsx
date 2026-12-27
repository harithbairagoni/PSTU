import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X } from 'lucide-react';
import type { Leader } from '../types';

interface LeadershipModalProps {
  leader: Leader | null;
  onClose: () => void;
}

/* Modals stay centered (transform-origin: center) and never start from scale(0) */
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
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#16100D]/60 backdrop-blur-[2px]"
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
            className="w-full max-w-2xl max-h-[85vh] overflow-y-auto bg-[#FAF8F4] rounded-2xl border border-[var(--border-subtle)] shadow-[0_32px_64px_-20px_rgba(22,16,13,0.45)]"
          >
            <div className="sticky top-0 flex items-center justify-between px-6 py-4 bg-[#FAF8F4]/95 backdrop-blur-md border-b border-[var(--border-subtle)]">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#6E1B22]">
                  {leader.role} · <span className="font-telugu">{leader.teluguRole}</span>
                </p>
                <h3 className="font-serif-display text-xl font-medium text-[#1C1814]">
                  {leader.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close message"
                className="w-9 h-9 rounded-full hover:bg-[#EAE3D7] flex items-center justify-center text-[#352E28] btn-press cursor-pointer"
              >
                <X className="w-4.5 h-4.5" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              {leader.fullMessage.map((para, i) => (
                <p key={i} className="text-[15px] leading-relaxed text-[#3A322C]">
                  {para}
                </p>
              ))}
              <p className="pt-2 font-serif-display italic text-[#6E1B22] text-base">
                – With best wishes, {leader.name}
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
