import { useEffect, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2, Send, X } from 'lucide-react';
import { submitInquiry } from '../lib/api';

interface InquiryDrawerProps {
  open: boolean;
  onClose: () => void;
}

const DEPARTMENTS = [
  'General Admissions',
  'Centre for Distance Education (CDE)',
  'Examinations & Results',
  'School of Fine Arts',
  'School of Language Development',
  'Ph.D. Research Cell',
];

export default function InquiryDrawer({ open, onClose }: InquiryDrawerProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [department, setDepartment] = useState(DEPARTMENTS[0]);
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<{ id: string; message: string } | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    if (name.trim().length < 2) return setError('Please enter your full name.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return setError('Please enter a valid email address.');
    if (message.trim().length < 10) return setError('Please write at least 10 characters in your message.');

    setSubmitting(true);
    try {
      const res = await submitInquiry({ name, email, department, message });
      setReceipt(res);
      setName('');
      setEmail('');
      setMessage('');
    } catch {
      setError('Unable to send inquiry right now. Please call 040-23059832.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex justify-end bg-[#120D0B]/65 backdrop-blur-[2px]"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          role="dialog"
          aria-modal="true"
          aria-label="Contact PSTU"
        >
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.34, ease: [0.32, 0.72, 0, 1] }}
            className="w-full max-w-md h-full bg-[var(--bg-canvas)] border-l border-[var(--border-subtle)] shadow-2xl flex flex-col"
          >
            <div className="flex items-center justify-between px-5 sm:px-6 h-16 border-b border-[var(--border-subtle)] shrink-0">
              <div className="min-w-0">
                <h3 className="font-serif-display text-xl font-medium text-[var(--ink-primary)] truncate">
                  Contact University Office
                </h3>
                <p className="text-xs text-[var(--ink-muted)]">Registrar Peshi: 040-23059832</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close contact drawer"
                className="w-9 h-9 rounded-full hover:bg-[var(--bg-chip)] text-[var(--ink-primary)] flex items-center justify-center btn-press cursor-pointer shrink-0"
              >
                <X className="w-4.5 h-4.5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 sm:p-6">
              {receipt ? (
                <div className="py-10 text-center space-y-4">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/15 text-emerald-500 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h4 className="font-serif-display text-2xl font-medium text-[var(--ink-primary)]">
                    Inquiry Submitted
                  </h4>
                  <p className="text-sm text-[var(--ink-secondary)]">{receipt.message}</p>
                  <p className="text-xs font-mono text-[var(--ink-muted)] bg-[var(--bg-chip)] inline-block px-3 py-1 rounded-full">
                    Reference: {receipt.id}
                  </p>
                  <div className="pt-4">
                    <button
                      type="button"
                      onClick={() => {
                        setReceipt(null);
                        onClose();
                      }}
                      className="px-5 py-2.5 rounded-lg bg-[var(--brand-maroon)] text-white text-sm font-medium btn-press cursor-pointer"
                    >
                      Done
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  <div>
                    <label
                      htmlFor="inq-name"
                      className="block text-xs font-semibold uppercase tracking-wide text-[var(--ink-secondary)] mb-1.5"
                    >
                      Full Name
                    </label>
                    <input
                      id="inq-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g., Ramesh Reddy"
                      className="w-full h-11 px-3.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:outline-none focus:border-[var(--brand-gold)]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="inq-email"
                      className="block text-xs font-semibold uppercase tracking-wide text-[var(--ink-secondary)] mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="inq-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full h-11 px-3.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:outline-none focus:border-[var(--brand-gold)]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="inq-dept"
                      className="block text-xs font-semibold uppercase tracking-wide text-[var(--ink-secondary)] mb-1.5"
                    >
                      Department / Office
                    </label>
                    <select
                      id="inq-dept"
                      value={department}
                      onChange={(e) => setDepartment(e.target.value)}
                      className="w-full h-11 px-3.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-sm text-[var(--ink-primary)] focus:outline-none focus:border-[var(--brand-gold)]"
                    >
                      {DEPARTMENTS.map((d) => (
                        <option key={d} value={d}>
                          {d}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="inq-msg"
                      className="block text-xs font-semibold uppercase tracking-wide text-[var(--ink-secondary)] mb-1.5"
                    >
                      Message
                    </label>
                    <textarea
                      id="inq-msg"
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Ask about admissions, eligibility, examinations, or programmes..."
                      className="w-full p-3.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:outline-none focus:border-[var(--brand-gold)] resize-none"
                    />
                  </div>

                  {error && (
                    <p className="text-xs font-medium text-red-400 bg-red-500/10 px-3 py-2 rounded-lg">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full h-11 rounded-xl bg-[var(--brand-maroon)] hover:bg-[var(--brand-maroon-hover)] disabled:opacity-60 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 btn-press cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    {submitting ? 'Sending…' : 'Send Inquiry'}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
