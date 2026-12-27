import { useEffect, useState } from 'react';
import { Check, Copy, Download, ExternalLink, FileText, Search } from 'lucide-react';
import { getSchedules } from '../lib/api';
import type { ScheduleItem, ScheduleTab } from '../types';

const TABS: Array<{ id: ScheduleTab; label: string }> = [
  { id: 'news', label: 'News & Events' },
  { id: 'notifications', label: 'Notifications' },
  { id: 'circular', label: 'Circular' },
  { id: 'downloads', label: 'Downloads' },
];

const YEARS = ['all', '2026', '2025', '2024', '2023'];

export default function SchedulesHub() {
  const [activeTab, setActiveTab] = useState<ScheduleTab>('news');
  const [query, setQuery] = useState('');
  const [year, setYear] = useState('all');
  const [items, setItems] = useState<ScheduleItem[]>([]);
  const [counts, setCounts] = useState<Record<ScheduleTab, number>>({
    news: 0,
    notifications: 0,
    circular: 0,
    downloads: 0,
  });
  const [loading, setLoading] = useState(true);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    getSchedules(activeTab, query, year)
      .then((res) => {
        if (!active) return;
        setItems(res.items);
        setCounts(res.counts);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [activeTab, query, year]);

  const tabIndex = TABS.findIndex((t) => t.id === activeTab);

  // Emil's clip-path inset technique for seamless active tab color transition
  const clipLeft = `${(tabIndex * 100) / TABS.length}%`;
  const clipRight = `${100 - ((tabIndex + 1) * 100) / TABS.length}%`;

  const copyLink = async (item: ScheduleItem) => {
    try {
      await navigator.clipboard.writeText(item.href);
      setCopiedId(item.id);
      window.setTimeout(() => setCopiedId((id) => (id === item.id ? null : id)), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <section id="schedules" className="py-16 sm:py-24 bg-[#F2EDE4]/70 border-y border-[var(--border-subtle)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#6E1B22]">
              Official Updates &amp; Archive
            </p>
            <h2 className="font-serif-display text-3xl sm:text-4xl font-medium text-[#1C1814] mt-2 tracking-[-0.02em]">
              Our Schedules &amp; Routines
            </h2>
            <p className="text-sm sm:text-base text-[#5E544B] mt-2 max-w-xl">
              Live searchable hub for official notifications, admission circulars, examination
              results, and downloadable forms from teluguuniversity.ac.in.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
            <div className="relative flex-1 sm:w-72">
              <Search className="w-4 h-4 text-[#7A6F64] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter notices, Ph.D., GMDC..."
                aria-label="Filter schedules and notices"
                className="w-full h-11 pl-9 pr-3 rounded-xl bg-white border border-[var(--border-subtle)] text-sm text-[#1C1814] placeholder:text-[#8E8378] focus:outline-none focus:border-[#6E1B22]/50"
              />
            </div>

            <div className="flex items-center gap-1 bg-white border border-[var(--border-subtle)] rounded-xl p-1 overflow-x-auto">
              {YEARS.map((y) => (
                <button
                  key={y}
                  type="button"
                  onClick={() => setYear(y)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors btn-press cursor-pointer ${
                    year === y
                      ? 'bg-[#6E1B22] text-white'
                      : 'text-[#5E544B] hover:bg-[#F4EFE7] hover:text-[#1C1814]'
                  }`}
                >
                  {y === 'all' ? 'All Years' : y}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Emil's duplicate-list clip-path tab bar */}
        <div className="relative rounded-2xl bg-white border border-[var(--border-subtle)] p-1.5 shadow-[0_8px_24px_-16px_rgba(28,24,20,0.12)] mb-6 overflow-x-auto -mx-1 px-2 sm:mx-0 sm:px-1.5">
          <div className="relative min-w-[460px] sm:min-w-[520px] grid grid-cols-4" role="tablist" aria-label="Schedule categories">
            {/* Base layer (inactive) */}
            {TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.id}
                onClick={() => setActiveTab(tab.id)}
                className="h-11 px-4 rounded-xl text-sm font-medium text-[#5E544B] hover:text-[#1C1814] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <span>{tab.label}</span>
                <span className="text-[11px] tabular-nums px-1.5 py-0.5 rounded-full bg-[#F2EDE4] text-[#5E544B]">
                  {counts[tab.id] ?? 0}
                </span>
              </button>
            ))}

            {/* Clipped active overlay — smooth interruptible clip-path transition */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 grid grid-cols-4 bg-[#6E1B22] rounded-xl"
              style={{
                clipPath: `inset(0 ${clipRight} 0 ${clipLeft} round 0.75rem)`,
                transition: 'clip-path 260ms var(--ease-in-out)',
              }}
            >
              {TABS.map((tab) => (
                <div
                  key={tab.id}
                  className="h-11 px-4 text-sm font-medium text-white inline-flex items-center justify-center gap-2"
                >
                  <span>{tab.label}</span>
                  <span className="text-[11px] tabular-nums px-1.5 py-0.5 rounded-full bg-white/18 text-white">
                    {counts[tab.id] ?? 0}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Results list */}
        <div
          className="bg-white rounded-2xl border border-[var(--border-subtle)] overflow-hidden shadow-[0_12px_32px_-20px_rgba(28,24,20,0.12)]"
          style={{
            opacity: loading ? 0.65 : 1,
            transition: 'opacity 180ms ease',
          }}
        >
          {items.length === 0 ? (
            <div className="py-16 px-4 text-center">
              <p className="text-sm font-medium text-[#352E28]">No records match your current filter.</p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setYear('all');
                }}
                className="mt-3 text-xs font-semibold text-[#6E1B22] hover:underline cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[var(--border-subtle)]">
              {items.map((item) => (
                <li
                  key={item.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-5 py-4 hover:bg-[#FAF8F4] transition-colors"
                >
                  <div className="flex items-start gap-3.5 min-w-0">
                    <div className="w-9 h-9 rounded-lg bg-[#6E1B22]/8 text-[#6E1B22] flex items-center justify-center shrink-0 mt-0.5">
                      {item.type === 'PDF' ? (
                        <FileText className="w-4 h-4" />
                      ) : (
                        <ExternalLink className="w-4 h-4" />
                      )}
                    </div>
                    <div className="min-w-0">
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noreferrer"
                        className="text-sm sm:text-[15px] font-medium text-[#1C1814] hover:text-[#6E1B22] transition-colors leading-snug block"
                      >
                        {item.title}
                      </a>
                      <div className="flex items-center gap-2.5 mt-1 text-xs text-[#7A6F64]">
                        <span className="tabular-nums">{item.date}</span>
                        <span>·</span>
                        <span className="font-medium text-[#6E1B22]/80">{item.type}</span>
                        {item.year === '2026' && (
                          <span className="px-1.5 py-0.5 rounded bg-[#B4842E]/15 text-[#8A6118] text-[10px] font-semibold uppercase tracking-wide">
                            Latest
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 pl-12 sm:pl-0 shrink-0">
                    <button
                      type="button"
                      onClick={() => copyLink(item)}
                      aria-label={`Copy link for ${item.title}`}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-[#5E544B] hover:bg-[#F2EDE4] border border-[var(--border-subtle)] btn-press cursor-pointer"
                    >
                      {copiedId === item.id ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-700" />
                          <span className="text-emerald-700">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span className="hidden md:inline">Copy</span>
                        </>
                      )}
                    </button>

                    <a
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#6E1B22] hover:bg-[#56141A] text-white btn-press"
                    >
                      {item.type === 'PDF' ? (
                        <>
                          <Download className="w-3.5 h-3.5" />
                          Open PDF
                        </>
                      ) : (
                        <>
                          Visit
                          <ExternalLink className="w-3.5 h-3.5" />
                        </>
                      )}
                    </a>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
