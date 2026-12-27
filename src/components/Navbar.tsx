import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Mail, Menu, Phone, Search, X, ExternalLink } from 'lucide-react';
import type { UniversityInfo } from '../types';

interface NavbarProps {
  university: UniversityInfo;
  onOpenSearch: () => void;
  onOpenInquiry: () => void;
  governanceLinks: Array<{ label: string; href: string }>;
}

const NAV_GROUPS = [
  {
    label: 'About',
    items: [
      { label: 'University Profile', href: '#vc-desk' },
      { label: 'Vision & Mission', href: '#vc-desk' },
      { label: 'Vice-Chancellor Desk', href: '#vc-desk' },
      { label: 'Registrar Message', href: '#vc-desk' },
    ],
  },
  {
    label: 'Academics',
    items: [
      { label: 'Programmes Offered (65+)', href: '#programmes' },
      { label: 'Schools & Departments', href: '#programmes' },
      { label: 'Ph.D. Programmes', href: '#programmes' },
      { label: 'PG & UG Degrees', href: '#programmes' },
      { label: 'Diplomas & Certificates', href: '#programmes' },
    ],
  },
  {
    label: 'Campuses',
    items: [
      { label: 'Hyderabad – Lalithakala Kshetram', href: '#campuses' },
      { label: 'Warangal – Potana Peetham', href: '#campuses' },
      { label: 'Rajahmundry – Nannaya Peetham', href: '#campuses' },
      { label: 'Srisailam – Palkuriki Peetham', href: '#campuses' },
      { label: 'Kuchipudi – Siddendra Kala Peetham', href: '#campuses' },
    ],
  },
];

export default function Navbar({
  university,
  onOpenSearch,
  onOpenInquiry,
  governanceLinks,
}: NavbarProps) {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  return (
    <header
      ref={navRef}
      className={`sticky top-0 z-40 w-full transition-[background-color,box-shadow,border-color] duration-200 ${
        scrolled
          ? 'bg-[var(--bg-nav)] backdrop-blur-md border-b border-[var(--border-subtle)] shadow-[0_6px_24px_-16px_rgba(0,0,0,0.28)]'
          : 'bg-[var(--bg-canvas)] border-b border-[var(--border-subtle)]'
      }`}
    >
      {/* Top utility bar */}
      <div className="bg-[var(--bg-topbar)] text-[#FAF8F4]/95 text-xs">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-2">
          <div className="flex items-center gap-3 min-w-0">
            <a
              href={`tel:${university.registrarPhone}`}
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              <Phone className="w-3.5 h-3.5 text-[#E3B860]" />
              <span className="hidden sm:inline">Registrar Peshi:</span>
              <span className="font-medium tabular-nums">{university.registrarPhone}</span>
            </a>
            <span className="hidden md:inline-block text-white/25">|</span>
            <span className="hidden md:inline-block font-telugu text-[11px] text-[#F2DEC0] truncate">
              {university.teluguOfficialTitle}
            </span>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onOpenSearch}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-white/12 hover:bg-white/20 text-white transition-colors btn-press cursor-pointer"
              aria-label="Open quick search"
            >
              <Search className="w-3 h-3" />
              <span className="hidden sm:inline">Search</span>
              <kbd className="hidden sm:inline text-[10px] px-1 rounded bg-black/25 text-white/85 font-mono">
                ⌘K
              </kbd>
            </button>
            <a
              href={university.mailLoginUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors whitespace-nowrap"
            >
              <Mail className="w-3.5 h-3.5 text-[#E3B860]" />
              <span className="hidden sm:inline">Mail Login</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main sticky navigation */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 sm:h-[76px] flex items-center justify-between gap-2.5">
        <a
          href="#top"
          className="flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1 lg:flex-initial group focus-visible:rounded"
        >
          <img
            src={university.logo}
            alt="Suravaram Prathapa Reddy Telugu University official emblem"
            className="w-10 h-10 sm:w-12 sm:h-12 rounded-full object-contain bg-white ring-1 ring-[#B4842E]/40 shadow-sm shrink-0 transition-transform duration-200 group-hover:scale-[1.03]"
          />
          <div className="min-w-0 leading-tight">
            <span className="block font-telugu text-[13px] sm:text-[15px] font-bold text-[var(--brand-text)] truncate">
              {university.teluguOfficialTitle}
            </span>
            <span className="block text-[10px] sm:text-[11px] font-semibold tracking-[0.04em] uppercase text-[var(--ink-secondary)] truncate">
              {university.acronym} · Hyderabad · Est. 1985
            </span>
          </div>
        </a>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="Primary navigation">
          {NAV_GROUPS.map((group) => {
            const isOpen = openMenu === group.label;
            return (
              <div
                key={group.label}
                className="relative"
                onMouseEnter={() => setOpenMenu(group.label)}
                onMouseLeave={() => setOpenMenu(null)}
              >
                <button
                  type="button"
                  onClick={() => setOpenMenu(isOpen ? null : group.label)}
                  aria-expanded={isOpen}
                  className="inline-flex items-center gap-1 px-3 py-2 text-sm font-medium text-[var(--ink-primary)] hover:text-[var(--brand-text)] rounded-md hover:bg-[var(--brand-maroon-soft)] transition-colors cursor-pointer"
                >
                  {group.label}
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-150 ${
                      isOpen ? 'rotate-180 text-[var(--brand-text)]' : 'opacity-65'
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="absolute left-0 top-full pt-1.5 z-50">
                    <div
                      className="nav-dropdown w-64 bg-[var(--bg-surface)] rounded-xl border border-[var(--border-subtle)] shadow-[0_18px_40px_-16px_rgba(0,0,0,0.3)] p-1.5"
                      style={{ transformOrigin: 'top left' }}
                    >
                      {group.items.map((item) => (
                        <a
                          key={item.label}
                          href={item.href}
                          onClick={() => setOpenMenu(null)}
                          className="block px-3 py-2 rounded-lg text-sm text-[var(--ink-primary)] hover:bg-[var(--bg-chip)] hover:text-[var(--brand-text)] transition-colors"
                        >
                          {item.label}
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}

          <div
            className="relative"
            onMouseEnter={() => setOpenMenu('Governance')}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === 'Governance' ? null : 'Governance')}
              aria-expanded={openMenu === 'Governance'}
              className="inline-flex items-center gap-1 px-3 py-2 text-sm font-medium text-[var(--ink-primary)] hover:text-[var(--brand-text)] rounded-md hover:bg-[var(--brand-maroon-soft)] transition-colors cursor-pointer"
            >
              Governance
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  openMenu === 'Governance' ? 'rotate-180 text-[var(--brand-text)]' : 'opacity-65'
                }`}
              />
            </button>
            {openMenu === 'Governance' && (
              <div className="absolute left-0 top-full pt-1.5 z-50">
                <div
                  className="nav-dropdown w-64 bg-[var(--bg-surface)] rounded-xl border border-[var(--border-subtle)] shadow-[0_18px_40px_-16px_rgba(0,0,0,0.3)] p-1.5"
                  style={{ transformOrigin: 'top left' }}
                >
                  {governanceLinks.map((g) => (
                    <a
                      key={g.label}
                      href={g.href}
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => setOpenMenu(null)}
                      className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-sm text-[var(--ink-primary)] hover:bg-[var(--bg-chip)] hover:text-[var(--brand-text)] transition-colors"
                    >
                      <span>{g.label}</span>
                      <ExternalLink className="w-3 h-3 opacity-55 shrink-0" />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          <a
            href="#schedules"
            className="px-3 py-2 text-sm font-medium text-[var(--ink-primary)] hover:text-[var(--brand-text)] rounded-md hover:bg-[var(--brand-maroon-soft)] transition-colors"
          >
            Schedules
          </a>
          <a
            href="#gallery"
            className="px-3 py-2 text-sm font-medium text-[var(--ink-primary)] hover:text-[var(--brand-text)] rounded-md hover:bg-[var(--brand-maroon-soft)] transition-colors"
          >
            Gallery
          </a>
        </nav>

        {/* Actions */}
        <div className="hidden lg:flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenInquiry}
            className="px-3.5 py-2 text-sm font-medium text-[var(--brand-text)] border border-[var(--border-strong)] hover:bg-[var(--brand-maroon-soft)] rounded-lg btn-press cursor-pointer"
          >
            Contact
          </button>
          <a
            href={university.admissionPortalUrl}
            target="_blank"
            rel="noreferrer"
            className="px-4 py-2 text-sm font-medium text-white bg-[var(--brand-maroon)] hover:bg-[var(--brand-maroon-hover)] rounded-lg btn-press inline-flex items-center gap-1.5"
          >
            Admissions
            <ExternalLink className="w-3.5 h-3.5 opacity-85" />
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          className="lg:hidden shrink-0 inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[var(--border-strong)] text-[var(--ink-primary)] bg-[var(--bg-surface)] btn-press cursor-pointer"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-4 space-y-4 shadow-xl max-h-[calc(100svh-104px)] overflow-y-auto">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenSearch();
            }}
            className="w-full h-11 px-3.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex items-center gap-2.5 text-sm text-[var(--ink-secondary)] btn-press"
          >
            <Search className="w-4 h-4 text-[var(--brand-text)]" />
            <span>Search programmes, notices, campuses…</span>
          </button>

          {NAV_GROUPS.map((g) => (
            <div key={g.label} className="space-y-1">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)] px-2">
                {g.label}
              </p>
              <div className="grid grid-cols-1 gap-0.5">
                {g.items.slice(0, 4).map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="min-h-[44px] flex items-center px-2.5 py-2 rounded-lg text-sm font-medium text-[var(--ink-primary)] hover:bg-[var(--bg-chip)]"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </div>
          ))}

          <div className="grid grid-cols-2 gap-2 pt-1 border-t border-[var(--border-subtle)]">
            <a
              href="#schedules"
              onClick={() => setMobileOpen(false)}
              className="min-h-[44px] flex items-center justify-center rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-sm font-medium text-[var(--ink-primary)]"
            >
              Schedules
            </a>
            <a
              href="#gallery"
              onClick={() => setMobileOpen(false)}
              className="min-h-[44px] flex items-center justify-center rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-sm font-medium text-[var(--ink-primary)]"
            >
              Gallery
            </a>
          </div>

          <div className="pt-2 border-t border-[var(--border-subtle)] flex gap-2">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenInquiry();
              }}
              className="flex-1 min-h-[44px] text-sm font-medium rounded-lg border border-[var(--border-strong)] text-[var(--brand-text)] bg-[var(--bg-surface)] btn-press"
            >
              Contact
            </button>
            <a
              href={university.admissionPortalUrl}
              target="_blank"
              rel="noreferrer"
              className="flex-1 min-h-[44px] flex items-center justify-center text-sm font-medium rounded-lg bg-[var(--brand-maroon)] text-white btn-press"
            >
              Admissions
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
