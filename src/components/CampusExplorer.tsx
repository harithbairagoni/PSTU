import { useState } from 'react';
import { ArrowUpRight, MapPin } from 'lucide-react';
import type { Campus } from '../types';

interface CampusExplorerProps {
  campuses: Campus[];
  quickLinks: Array<{ label: string; href: string; description: string }>;
}

export default function CampusExplorer({ campuses, quickLinks }: CampusExplorerProps) {
  const [selectedId, setSelectedId] = useState(campuses[0]?.id ?? 'hyderabad');
  const active = campuses.find((c) => c.id === selectedId) ?? campuses[0];

  if (!active) return null;

  return (
    <section id="campuses" className="py-14 sm:py-24 bg-[var(--bg-canvas)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Quick Links row preserving official site flow */}
        <div className="mb-12 sm:mb-14">
          <div className="mb-5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--brand-text)]">
              Student &amp; Admissions Access
            </p>
            <h2 className="font-serif-display text-2xl sm:text-3xl font-medium text-[var(--ink-primary)] mt-1 tracking-[-0.02em]">
              Quick Links
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {quickLinks.map((ql) => (
              <a
                key={ql.label}
                href={ql.href}
                target={ql.href.startsWith('http') ? '_blank' : undefined}
                rel={ql.href.startsWith('http') ? 'noreferrer' : undefined}
                className="group p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] card-lift flex flex-col justify-between gap-2.5"
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="text-sm font-semibold text-[var(--ink-primary)] group-hover:text-[var(--brand-text)] transition-colors leading-snug break-words">
                    {ql.label}
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[var(--ink-muted)] group-hover:text-[var(--brand-text)] shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
                <p className="text-xs text-[var(--ink-muted)]">{ql.description}</p>
              </a>
            ))}
          </div>
        </div>

        {/* 5 Official Campuses Interactive Explorer */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--brand-text)]">
              Five Historic Seats of Learning
            </p>
            <h2 className="font-serif-display text-3xl sm:text-4xl font-medium text-[var(--ink-primary)] mt-2 tracking-[-0.02em]">
              Our Campuses &amp; Peethams
            </h2>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Select campus">
            {campuses.map((c) => {
              const isSelected = c.id === active.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedId(c.id)}
                  className={`px-3.5 py-2 min-h-[38px] rounded-full text-xs sm:text-sm font-medium transition-colors btn-press cursor-pointer ${
                    isSelected
                      ? 'bg-[var(--brand-maroon)] text-white'
                      : 'bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--ink-primary)] hover:border-[var(--brand-gold)]'
                  }`}
                >
                  {c.name}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 relative aspect-[16/10] lg:aspect-auto lg:min-h-[420px] rounded-2xl overflow-hidden bg-[#1C1613] shadow-[0_18px_40px_-20px_rgba(0,0,0,0.35)]">
            {campuses.map((c) => {
              const isCurrent = c.id === active.id;
              return (
                <img
                  key={c.id}
                  src={c.image}
                  alt={`${c.name} – ${c.peetham}`}
                  aria-hidden={!isCurrent}
                  className={`absolute inset-0 w-full h-full object-cover transition-[opacity,filter,transform] duration-300 ease-out ${
                    isCurrent ? 'opacity-100 blur-0 scale-100' : 'opacity-0 blur-[2px] scale-[1.02]'
                  }`}
                />
              );
            })}
            <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#120D0B]/90 to-transparent" />
            <div className="absolute bottom-3.5 left-4 right-4 flex items-center gap-2 text-white/95 text-xs sm:text-sm">
              <MapPin className="w-4 h-4 text-[#E3B860] shrink-0" />
              <span className="truncate">{active.location}</span>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[var(--bg-surface)] rounded-2xl border border-[var(--border-subtle)] p-5 sm:p-8 flex flex-col justify-between shadow-[0_12px_32px_-20px_rgba(0,0,0,0.2)]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--brand-gold-text)]">
                {active.peetham}
              </p>
              <h3 className="font-serif-display text-2xl sm:text-3xl font-medium text-[var(--ink-primary)] mt-1">
                {active.name} Campus
              </h3>
              <p className="font-telugu text-sm text-[var(--brand-text)] font-medium mt-1.5 break-words">
                {active.telugu}
              </p>

              <p className="text-sm sm:text-[15px] text-[var(--ink-secondary)] leading-relaxed mt-4 sm:mt-5">
                {active.summary}
              </p>

              <div className="mt-6 space-y-2.5">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
                  Campus Highlights
                </p>
                <ul className="space-y-2">
                  {active.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-2.5 text-sm text-[var(--ink-primary)]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[var(--brand-gold)] shrink-0" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-7 pt-5 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs text-[var(--ink-muted)]">Official campus directory</span>
              <a
                href="#programmes"
                className="text-sm font-semibold text-[var(--brand-text)] hover:underline inline-flex items-center gap-1"
              >
                View courses
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
