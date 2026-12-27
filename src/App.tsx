import { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import Navbar from './components/Navbar';
import HeroCarousel from './components/HeroCarousel';
import SchedulesHub from './components/SchedulesHub';
import CampusExplorer from './components/CampusExplorer';
import ProgrammesFinder from './components/ProgrammesFinder';
import GallerySection from './components/GallerySection';
import CommandPalette from './components/CommandPalette';
import LeadershipModal from './components/LeadershipModal';
import InquiryDrawer from './components/InquiryDrawer';
import { RevealBlock, ScrollProgressBar } from './components/MotionPrimitives';
import { getCampuses, getOverview } from './lib/api';
import type { Campus, Leader, OverviewPayload } from './types';

export default function App() {
  const [overview, setOverview] = useState<OverviewPayload | null>(null);
  const [campuses, setCampuses] = useState<Campus[]>([]);
  const [modalLeader, setModalLeader] = useState<Leader | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [inquiryOpen, setInquiryOpen] = useState(false);

  useEffect(() => {
    Promise.all([getOverview(), getCampuses()]).then(([ov, cs]) => {
      setOverview(ov);
      setCampuses(cs);
    });
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  if (!overview) {
    return (
      <div className="min-h-screen bg-[var(--bg-canvas)] flex items-center justify-center">
        <div className="text-center space-y-2">
          <div className="w-8 h-8 rounded-full border-2 border-[var(--border-strong)] border-t-[var(--brand-gold)] animate-spin mx-auto" />
          <p className="text-xs font-medium text-[var(--ink-muted)]">Loading PSTU portal…</p>
        </div>
      </div>
    );
  }

  const {
    university,
    heroSlides,
    flashNews,
    leadership,
    about,
    importantLinks,
    quickLinks,
    governanceLinks,
    banners,
  } = overview;

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-canvas)] text-[var(--ink-primary)] overflow-x-clip">
      <ScrollProgressBar />
      <Navbar
        university={university}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenInquiry={() => setInquiryOpen(true)}
        governanceLinks={governanceLinks}
      />

      <main className="flex-1">
        {/* 1. Hero Showcase */}
        <HeroCarousel slides={heroSlides} university={university} />

        {/* 2. Flash News Live Marquee */}
        <div className="bg-[var(--brand-maroon)] text-white border-b border-black/15">
          <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 flex items-center gap-3 sm:gap-4 h-11">
            <span className="inline-flex items-center gap-2 text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[#F4D38B] shrink-0">
              <span className="w-1.5 h-1.5 rounded-full bg-[#E3B860] animate-pulse" />
              Flash News
            </span>
            <span className="w-px h-4 bg-white/25 shrink-0" />
            <div className="ticker-wrap flex-1 overflow-hidden min-w-0">
              <div className="ticker-track items-center gap-8 text-xs sm:text-[13px]">
                {[...flashNews, ...flashNews].map((item, i) => (
                  <a
                    key={`${item.id}-${i}`}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-white/95 hover:text-white whitespace-nowrap transition-colors"
                  >
                    <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-[#E3B860]/25 text-[#F4D38B]">
                      {item.badge}
                    </span>
                    <span>{item.title}</span>
                    <span className="text-white/50">·</span>
                    <span className="text-white/75">{item.date}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 3. Leadership (BOTH Vice-Chancellor & Registrar with official portraits) + Important Links */}
        <section id="vc-desk" className="py-14 sm:py-24 bg-[var(--bg-canvas)]">
          <RevealBlock className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Leadership Column */}
              <div className="lg:col-span-8 space-y-6">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--brand-text)]">
                    University Leadership
                  </p>
                  <h2 className="font-serif-display text-2xl sm:text-3xl font-medium text-[var(--ink-primary)] mt-1 tracking-[-0.02em]">
                    Vice-Chancellor &amp; Registrar Desks
                  </h2>
                </div>

                {/* Both official leaders visible simultaneously */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {leadership.map((leader) => (
                    <article
                      key={leader.id}
                      className="bg-[var(--bg-surface)] rounded-2xl border border-[var(--border-subtle)] p-5 sm:p-6 shadow-[0_14px_34px_-22px_rgba(0,0,0,0.2)] flex flex-col justify-between gap-4 card-lift"
                    >
                      <div className="space-y-4">
                        <div className="flex items-center gap-4">
                          <div className="w-20 h-20 sm:w-22 sm:h-22 rounded-full overflow-hidden bg-[var(--bg-chip)] ring-2 ring-[var(--brand-gold)]/45 shrink-0">
                            <img
                              src={leader.image}
                              alt={`${leader.name}, ${leader.role}`}
                              className="w-full h-full object-cover object-top"
                            />
                          </div>
                          <div className="min-w-0">
                            <h3 className="font-serif-display text-xl font-medium text-[var(--ink-primary)] leading-snug break-words">
                              {leader.name}
                            </h3>
                            <p className="text-xs font-semibold text-[var(--brand-text)] mt-0.5">
                              {leader.role}
                            </p>
                            <p className="font-telugu text-xs text-[var(--ink-muted)] mt-0.5">
                              {leader.teluguRole}
                            </p>
                          </div>
                        </div>

                        <blockquote className="text-sm leading-relaxed text-[var(--ink-secondary)] border-l-2 border-[var(--brand-gold)] pl-3.5">
                          &ldquo;{leader.excerpt}&rdquo;
                        </blockquote>
                      </div>

                      <div className="pt-2 flex items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => setModalLeader(leader)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[38px] rounded-lg bg-[var(--brand-maroon)] hover:bg-[var(--brand-maroon-hover)] text-white text-xs font-semibold btn-press cursor-pointer"
                        >
                          Read Full Message
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </article>
                  ))}
                </div>

                {/* Concise Profile & Vision card */}
                <div className="bg-[var(--bg-surface)] rounded-2xl border border-[var(--border-subtle)] p-5 sm:p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--brand-gold-text)]">
                      University Profile · Est. {university.established}
                    </p>
                    <p className="text-sm text-[var(--ink-secondary)] leading-relaxed mt-1.5">
                      {about.profile}
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--brand-gold-text)]">
                      Our Vision
                    </p>
                    <p className="text-sm text-[var(--ink-secondary)] leading-relaxed mt-1.5">
                      {about.vision}
                    </p>
                  </div>
                </div>
              </div>

              {/* Important Links Sidebar */}
              <aside className="lg:col-span-4 bg-[var(--bg-surface)] rounded-2xl border border-[var(--border-subtle)] p-5 sm:p-6 shadow-[0_14px_34px_-22px_rgba(0,0,0,0.2)]">
                <div className="flex items-center justify-between gap-2 pb-4 border-b border-[var(--border-subtle)]">
                  <div className="flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-[var(--brand-text)]" />
                    <h3 className="font-serif-display text-xl font-medium text-[var(--ink-primary)]">
                      Important Links
                    </h3>
                  </div>
                  <span className="text-[11px] font-semibold text-[var(--ink-muted)]">
                    {importantLinks.length}
                  </span>
                </div>

                <ul className="divide-y divide-[var(--border-subtle)] mt-1">
                  {importantLinks.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noreferrer"
                        className="group flex items-center justify-between gap-3 py-3 text-sm text-[var(--ink-primary)] hover:text-[var(--brand-text)] transition-colors"
                      >
                        <span className="leading-snug font-medium min-w-0 break-words">
                          {link.label}
                        </span>
                        <span className="inline-flex items-center gap-1 shrink-0">
                          <span className="text-[10px] font-semibold uppercase tracking-wide px-1.5 py-0.5 rounded bg-[var(--bg-chip)] text-[var(--ink-secondary)]">
                            {link.tag}
                          </span>
                          <ArrowUpRight className="w-3.5 h-3.5 text-[var(--ink-muted)] group-hover:text-[var(--brand-text)] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </aside>
            </div>
          </RevealBlock>
        </section>

        {/* 4. Our Schedules & Routines */}
        <RevealBlock>
          <SchedulesHub />
        </RevealBlock>

        {/* 5. Quick Links & 5-Campus Explorer */}
        <RevealBlock>
          <CampusExplorer campuses={campuses} quickLinks={quickLinks} />
        </RevealBlock>

        {/* 6. Interactive Programmes & Schools Finder */}
        <RevealBlock>
          <ProgrammesFinder />
        </RevealBlock>

        {/* 7. Official CDE & Anti-Ragging Highlights */}
        <section className="py-12 sm:py-16 bg-[var(--bg-canvas)] border-b border-[var(--border-subtle)]">
          <RevealBlock className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            <a
              href="https://teluguuniversity.ac.in/wp-content/uploads/2026/01/website-2025-26-prospectus-telugu.pdf"
              target="_blank"
              rel="noreferrer"
              className="group relative rounded-2xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-surface)] card-lift flex flex-col sm:flex-row"
            >
              <div className="sm:w-44 aspect-[16/10] sm:aspect-auto overflow-hidden bg-[var(--bg-chip)] shrink-0">
                <img
                  src={banners.cde}
                  alt="Centre for Distance Education"
                  className="w-full h-full object-cover img-zoom"
                />
              </div>
              <div className="p-5 flex flex-col justify-between gap-2 min-w-0">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--brand-text)]">
                    Centre for Distance Education
                  </span>
                  <h3 className="font-serif-display text-xl font-medium text-[var(--ink-primary)] mt-1">
                    CDE Admissions 2025–26
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--ink-secondary)] mt-1">
                    Open the official Telugu prospectus &amp; admission circular for distance learning programmes.
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--brand-text)]">
                  Download Prospectus <ExternalLink className="w-3.5 h-3.5" />
                </span>
              </div>
            </a>

            <div className="rounded-2xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-surface)] flex flex-col sm:flex-row">
              <div className="sm:w-44 aspect-[16/10] sm:aspect-auto overflow-hidden bg-[var(--bg-chip)] shrink-0">
                <img
                  src={banners.antiRagging}
                  alt="Zero Tolerance Against Ragging"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-5 flex flex-col justify-between gap-2 min-w-0">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                    <ShieldCheck className="w-3.5 h-3.5" /> Safe Campus Initiative
                  </span>
                  <h3 className="font-serif-display text-xl font-medium text-[var(--ink-primary)] mt-1">
                    Anti-Ragging Cell
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--ink-secondary)] mt-1">
                    PSTU maintains a strict zero-tolerance policy against ragging across all five campuses.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setInquiryOpen(true)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--brand-text)] hover:underline w-fit cursor-pointer"
                >
                  Contact University Office <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </RevealBlock>
        </section>

        {/* 8. Official Gallery */}
        <RevealBlock>
          <GallerySection />
        </RevealBlock>
      </main>

      {/* 9. Official Footer */}
      <footer className="bg-[var(--bg-footer)] text-[#E6DDD2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4 space-y-4">
              <div className="flex items-center gap-3">
                <img
                  src={university.logo}
                  alt="Suravaram Prathapa Reddy Telugu University official emblem"
                  className="w-12 h-12 rounded-full object-contain bg-white ring-1 ring-[#E3B860]/50 shadow-sm shrink-0"
                />
                <div className="min-w-0 leading-tight">
                  <span className="block font-telugu text-[15px] font-semibold text-[#F4D38B]">
                    {university.teluguOfficialTitle}
                  </span>
                  <span className="block text-xs font-medium text-white/90">
                    {university.name}
                  </span>
                </div>
              </div>
              <p className="text-sm text-[#CBBFB2] leading-relaxed">
                {university.officialTitle} — a premier language university dedicated to Telugu
                language, literature, history, culture, and fine &amp; performing arts since 1985.
              </p>
              <button
                type="button"
                onClick={() => setInquiryOpen(true)}
                className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] rounded-lg bg-[var(--brand-maroon)] hover:bg-[var(--brand-maroon-hover)] text-white text-xs font-semibold btn-press cursor-pointer"
              >
                <Mail className="w-3.5 h-3.5" />
                Send an Inquiry
              </button>
            </div>

            <div className="lg:col-span-2 space-y-3">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#E3B860]">
                Important Links
              </h4>
              <ul className="space-y-2 text-sm">
                {importantLinks.slice(3).map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[#CBBFB2] hover:text-white transition-colors"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-3 space-y-3">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#E3B860]">
                Quick Links
              </h4>
              <ul className="space-y-2 text-sm">
                {quickLinks.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      target={l.href.startsWith('http') ? '_blank' : undefined}
                      rel={l.href.startsWith('http') ? 'noreferrer' : undefined}
                      className="text-[#CBBFB2] hover:text-white transition-colors"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-3 space-y-3">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#E3B860]">
                Contact Us
              </h4>
              <p className="text-sm font-medium text-white">{university.name}</p>
              <p className="text-xs leading-relaxed text-[#CBBFB2] flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#E3B860] shrink-0 mt-0.5" />
                <span>{university.address}</span>
              </p>
              <a
                href={`tel:${university.registrarPhone}`}
                className="text-xs text-[#CBBFB2] hover:text-white inline-flex items-center gap-2 transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#E3B860]" />
                <span>Registrar Peshi: {university.registrarPhone}</span>
              </a>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#A89B8D]">
            <p className="text-center sm:text-left">
              Copyright © 2026 All Rights Reserved. Potti Sreeramulu Telugu University.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-5">
              <a href="#top" className="hover:text-white transition-colors">
                Privacy Policy
              </a>
              <a href="#top" className="hover:text-white transition-colors">
                Terms &amp; Conditions
              </a>
              <a
                href={university.websiteUrl}
                target="_blank"
                rel="noreferrer"
                className="hover:text-white transition-colors"
              >
                Official Portal ↗
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Interactive overlays */}
      <CommandPalette open={searchOpen} onClose={() => setSearchOpen(false)} />
      <LeadershipModal leader={modalLeader} onClose={() => setModalLeader(null)} />
      <InquiryDrawer open={inquiryOpen} onClose={() => setInquiryOpen(false)} />
    </div>
  );
}
