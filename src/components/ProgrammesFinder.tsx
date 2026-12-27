import { useEffect, useState } from 'react';
import { BookOpen, GraduationCap, Search } from 'lucide-react';
import { getProgrammes } from '../lib/api';
import type { Programme, School } from '../types';

export default function ProgrammesFinder() {
  const [level, setLevel] = useState('All');
  const [campus, setCampus] = useState('All');
  const [query, setQuery] = useState('');
  const [programmes, setProgrammes] = useState<Programme[]>([]);
  const [levels, setLevels] = useState<string[]>(['All']);
  const [campuses, setCampuses] = useState<string[]>(['All']);
  const [schools, setSchools] = useState<School[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);
    getProgrammes(level, campus, query)
      .then((res) => {
        if (!active) return;
        setProgrammes(res.programmes);
        setLevels(res.levels);
        setCampuses(res.campuses);
        setSchools(res.schools);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [level, campus, query]);

  return (
    <section
      id="programmes"
      className="py-14 sm:py-24 bg-[var(--bg-tint-soft)] border-y border-[var(--border-subtle)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 sm:mb-10">
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--brand-text)]">
              Academics · 6 Schools
            </p>
            <h2 className="font-serif-display text-3xl sm:text-4xl font-medium text-[var(--ink-primary)] mt-2 tracking-[-0.02em]">
              Programmes Offered
            </h2>
            <p className="text-sm sm:text-base text-[var(--ink-secondary)] mt-2 max-w-2xl">
              Explore all official programmes from Ph.D. research to Kalapravesika awareness courses
              across Hyderabad, Warangal, Rajahmundry, Srisailam, and Kuchipudi.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
            <div className="relative flex-1 sm:w-64">
              <Search className="w-4 h-4 text-[var(--ink-muted)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search Kuchipudi, Design, Telugu..."
                aria-label="Search programmes"
                className="w-full h-11 pl-9 pr-3 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:outline-none focus:border-[var(--brand-gold)]"
              />
            </div>
            <select
              value={campus}
              onChange={(e) => setCampus(e.target.value)}
              aria-label="Filter by campus"
              className="h-11 px-3.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-sm text-[var(--ink-primary)] focus:outline-none focus:border-[var(--brand-gold)]"
            >
              {campuses.map((c) => (
                <option key={c} value={c}>
                  {c === 'All' ? 'All Campuses' : `${c} Campus`}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Level Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 mb-7 sm:mb-8">
          {levels.map((lv) => {
            const active = lv === level;
            return (
              <button
                key={lv}
                type="button"
                onClick={() => setLevel(lv)}
                className={`px-3.5 py-2 min-h-[38px] rounded-full text-xs sm:text-sm font-medium transition-colors btn-press cursor-pointer ${
                  active
                    ? 'bg-[var(--brand-maroon)] text-white'
                    : 'bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--ink-primary)] hover:border-[var(--brand-gold)]'
                }`}
              >
                {lv}
              </button>
            );
          })}
          <span className="w-full sm:w-auto sm:ml-auto text-xs font-medium text-[var(--ink-muted)] tabular-nums pt-1 sm:pt-0">
            Showing {programmes.length} programmes
          </span>
        </div>

        {/* Programmes Grid */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5"
          style={{ opacity: loading ? 0.65 : 1, transition: 'opacity 180ms ease' }}
        >
          {programmes.map((p) => (
            <div
              key={`${p.level}-${p.name}-${p.campus}`}
              className="p-4 sm:p-5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] card-lift flex flex-col justify-between gap-3 min-w-0"
            >
              <div className="flex items-start gap-3 min-w-0">
                <div className="w-8 h-8 rounded-lg bg-[var(--brand-gold-soft)] text-[var(--brand-gold-text)] flex items-center justify-center shrink-0 mt-0.5">
                  <GraduationCap className="w-4 h-4" />
                </div>
                <h3 className="text-sm sm:text-[15px] font-semibold text-[var(--ink-primary)] leading-snug break-words min-w-0">
                  {p.name}
                </h3>
              </div>
              <div className="flex items-center flex-wrap gap-1.5 pl-11">
                <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-[var(--brand-maroon-soft)] text-[var(--brand-text)]">
                  {p.level}
                </span>
                <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-[var(--bg-chip)] text-[var(--ink-secondary)]">
                  {p.campus}
                </span>
                <span className="text-[11px] font-mono text-[var(--ink-muted)] ml-auto">
                  {p.school}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* 6 Official Schools strip */}
        <div className="mt-12 sm:mt-14 pt-8 sm:pt-10 border-t border-[var(--border-subtle)]">
          <div className="flex items-center gap-2 mb-5">
            <BookOpen className="w-4 h-4 text-[var(--brand-text)]" />
            <h3 className="font-serif-display text-xl font-medium text-[var(--ink-primary)]">
              University Schools &amp; Faculties
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {schools.map((s) => (
              <div
                key={s.code}
                className="p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] min-w-0"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-mono font-semibold text-[var(--brand-text)] bg-[var(--brand-maroon-soft)] px-2 py-0.5 rounded">
                    {s.code}
                  </span>
                  <span className="text-[11px] text-[var(--ink-muted)]">{s.campus}</span>
                </div>
                <p className="text-sm font-semibold text-[var(--ink-primary)] mt-2 break-words">
                  {s.name}
                </p>
                <p className="text-xs text-[var(--ink-secondary)] mt-1 leading-relaxed">
                  {s.departments.join(' · ')}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
