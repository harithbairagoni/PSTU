import { useEffect, useRef, useState } from 'react';
import { ExternalLink, Search, X, ArrowRight } from 'lucide-react';
import { searchPortal } from '../lib/api';
import type { SearchResult } from '../types';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

const SUGGESTIONS = ['Kuchipudi', 'Ph.D.', 'Design', 'Warangal', 'GMDC', 'Distance Education', 'Book Grant'];

export default function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    setResults([]);
    requestAnimationFrame(() => inputRef.current?.focus());
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  useEffect(() => {
    if (!open) return;
    if (!query.trim()) {
      setResults([]);
      return;
    }
    let active = true;
    setLoading(true);
    searchPortal(query)
      .then((res) => {
        if (active) setResults(res);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [query, open]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[10vh] px-3 sm:px-4 bg-[#120D0B]/65 backdrop-blur-[2px]"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-label="Search PSTU portal"
    >
      <div className="w-full max-w-2xl bg-[var(--bg-surface)] rounded-2xl border border-[var(--border-subtle)] shadow-[0_32px_64px_-20px_rgba(0,0,0,0.5)] overflow-hidden">
        <div className="flex items-center gap-3 px-4 h-14 border-b border-[var(--border-subtle)]">
          <Search className="w-4.5 h-4.5 text-[var(--ink-muted)] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search programmes, notifications, circulars..."
            className="flex-1 min-w-0 bg-transparent text-sm sm:text-base text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="p-2 rounded-lg text-[var(--ink-secondary)] hover:bg-[var(--bg-chip)] cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-3">
          {!query.trim() ? (
            <div className="p-2">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)] mb-2.5">
                Quick searches
              </p>
              <div className="flex flex-wrap gap-2">
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setQuery(s)}
                    className="px-3 py-1.5 rounded-full text-xs font-medium bg-[var(--bg-chip)] hover:bg-[var(--brand-maroon)] hover:text-white text-[var(--ink-primary)] transition-colors cursor-pointer"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          ) : loading ? (
            <div className="py-10 text-center text-sm text-[var(--ink-muted)]">
              Searching official records…
            </div>
          ) : results.length === 0 ? (
            <div className="py-10 text-center text-sm text-[var(--ink-muted)]">
              No matches found for &ldquo;{query}&rdquo;.
            </div>
          ) : (
            <ul className="space-y-1">
              {results.map((r, idx) => (
                <li key={`${r.type}-${r.title}-${idx}`}>
                  <a
                    href={r.href}
                    target={r.external ? '_blank' : undefined}
                    rel={r.external ? 'noreferrer' : undefined}
                    onClick={onClose}
                    className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl hover:bg-[var(--bg-chip)] transition-colors group"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-semibold uppercase tracking-wide px-1.5 py-0.5 rounded bg-[var(--brand-maroon-soft)] text-[var(--brand-text)] shrink-0">
                          {r.type}
                        </span>
                        <span className="text-sm font-medium text-[var(--ink-primary)] truncate">
                          {r.title}
                        </span>
                      </div>
                      <p className="text-xs text-[var(--ink-muted)] mt-0.5 truncate">{r.subtitle}</p>
                    </div>
                    {r.external ? (
                      <ExternalLink className="w-4 h-4 text-[var(--ink-muted)] group-hover:text-[var(--brand-text)] shrink-0" />
                    ) : (
                      <ArrowRight className="w-4 h-4 text-[var(--ink-muted)] group-hover:text-[var(--brand-text)] shrink-0" />
                    )}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
