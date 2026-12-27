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
  const [activeLeaderId, setActiveLeaderId] = useState<'vc' | 'registrar'>('vc');
  const [modalLeader, setModalLeader] = useState<Leader | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [inquiryOpen, setInquiryOpen] = useState(false);

  useEffect(() => {
    Promise.all([getOverview(), getCampuses()]).then(([ov, cs]) => {
      setOverview(ov);
      setCampuses(cs);
    });
  }, []);

  // Global Cmd/Ctrl+K shortcut — instant open, zero animation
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
      <div className="min-h-screen bg-[#FAF8F4] flex items-center justify-center">
        <div className="text-center space-y-2">
          <div className="w-8 h-8 rounded-full border-2 border-[#6E1B22]/25 border-t-[#6E1B22] animate-spin mx-auto" />
          <p className="text-xs font-medium text-[#7A6F64]">Loading PSTU portal…</p>
        </div>
      </div>
    );
  }

  const { university, heroSlides, flashNews, leadership, about, importantLinks, quickLinks, governanceLinks, banners } =
    overview;
  const activeLeader = leadership.find((l) => l.id === activeLeaderId) ?? leadership[0];

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F4] text-[#1C1814] overflow-x-clip">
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

        {/* 2. Flash News Live Marquee (matching official flow) */}
        <div className="bg-[#6E1B22] text-white border-b border-[#56141A]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-4 h-11">
            <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[#F4D38B] shrink-0">
              <span className="w-1.5 h-1.5 rounded-full bg-[#E3B860] animate-pulse" />
              Flash News
            </span>
            <span className="w-px h-4 bg-white/20 shrink-0" />
            <div className="ticker-wrap flex-1 overflow-hidden">
              <div className="ticker-track items-center gap-8 text-xs sm:text-[13px]">
                {[...flashNews, ...flashNews].map((item, i) => (
                  <a
                    key={`${item.id}-${i}`}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-white/90 hover:text-white whitespace-nowrap transition-colors"
                  >
                    <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-[#E3B860]/22 text-[#F4D38B]">
                      {item.badge}
                    </span>
                    <span>{item.title}</span>
                    <span className="text-white/45">·</span>
                    <span className="text-white/65">{item.date}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 3. Vice-Chancellor Desk + Important Links (matching official site split) */}
        <section id="vc-desk" className="py-14 sm:py-24 bg-[#FAF8F4]">
          <RevealBlock className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* VC / Registrar Desk Card */}
              <div className="lg:col-span-8 bg-white rounded-2xl border border-[var(--border-subtle)] p-6 sm:p-8 shadow-[0_14px_34px_-22px_rgba(28,24,20,0.14)]">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#6E1B22]">
                      University Leadership
                    </p>
                    <h2 className="font-serif-display text-2xl sm:text-3xl font-medium text-[#1C1814] mt-1 tracking-[-0.02em]">
                      Desk of the {activeLeader.role}
                    </h2>
                  </div>

                  <div className="flex items-center gap-1 bg-[#F4EFE7] p-1 rounded-xl">
                    {leadership.map((l) => (
                      <button
                        key={l.id}
                        type="button"
                        onClick={() => setActiveLeaderId(l.id as 'vc' | 'registrar')}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors btn-press cursor-pointer ${
                          activeLeaderId === l.id
                            ? 'bg-white text-[#6E1B22] shadow-sm'
                            : 'text-[#5E544B] hover:text-[#1C1814]'
                        }`}
                      >
                        {l.role}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-6 items-start">
                  <div className="w-40 sm:w-48 aspect-[4/5] rounded-xl overflow-hidden bg-[#EAE3D7] shrink-0 border border-[var(--border-subtle)]">
                    <img
                      key={activeLeader.id}
                      src={activeLeader.image}
                      alt={activeLeader.name}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-serif-display text-2xl font-medium text-[#1C1814]">
                      {activeLeader.name}
                    </h3>
                    <p className="text-xs font-medium text-[#6E1B22] mt-0.5">
                      {activeLeader.role} ·{' '}
                      <span className="font-telugu">{activeLeader.teluguRole}</span>
                    </p>

                    <blockquote className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#3E362F] border-l-2 border-[#B4842E] pl-4">
                      &ldquo;{activeLeader.excerpt}&rdquo;
                    </blockquote>

                    <div className="mt-5 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setModalLeader(activeLeader)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#6E1B22] hover:bg-[#56141A] text-white text-xs sm:text-sm font-semibold btn-press cursor-pointer"
                      >
                        Read Full Message
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                      <span className="text-xs text-[#7A6F64]">
                        Established {university.established}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Concise Vision & Mission summary directly beneath */}
                <div className="mt-8 pt-6 border-t border-[var(--border-subtle)] grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#B4842E]">
                      University Profile
                    </p>
                    <p className="text-sm text-[#4E463E] leading-relaxed mt-1.5">
                      {about.profile}
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#B4842E]">
                      Our Vision
                    </p>
                    <p className="text-sm text-[#4E463E] leading-relaxed mt-1.5">
                      {about.vision}
                    </p>
                  </div>
                </div>
              </div>

              {/* Important Links Sidebar (matching official layout) */}
              <aside className="lg:col-span-4 bg-white rounded-2xl border border-[var(--border-subtle)] p-6 shadow-[0_14px_34px_-22px_rgba(28,24,20,0.14)]">
                <div className="flex items-center justify-between gap-2 pb-4 border-b border-[var(--border-subtle)]">
                  <div className="flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-[#6E1B22]" />
                    <h3 className="font-serif-display text-xl font-medium text-[#1C1814]">
                      Important Links
                    </h3>
                  </div>
                  <span className="text-[11px] font-semibold text-[#7A6F64]">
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
                        className="group flex items-center justify-between gap-3 py-3 text-sm text-[#2E2722] hover:text-[#6E1B22] transition-colors"
                      >
                        <span className="leading-snug font-medium">{link.label}</span>
                        <span className="inline-flex items-center gap-1 shrink-0">
                          <span className="text-[10px] font-semibold uppercase tracking-wide px-1.5 py-0.5 rounded bg-[#F2EDE4] text-[#6E6359]">
                            {link.tag}
                          </span>
                          <ArrowUpRight className="w-3.5 h-3.5 text-[#8E8378] group-hover:text-[#6E1B22] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </aside>
            </div>
          </RevealBlock>
        </section>

        {/* 4. Our Schedules & Routines (Interactive Clip-Path Hub) */}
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
        <section className="py-12 sm:py-16 bg-[#FAF8F4] border-b border-[var(--border-subtle)]">
          <RevealBlock className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            <a
              href="https://teluguuniversity.ac.in/wp-content/uploads/2026/01/website-2025-26-prospectus-telugu.pdf"
              target="_blank"
              rel="noreferrer"
              className="group relative rounded-2xl overflow-hidden border border-[var(--border-subtle)] bg-white card-lift flex flex-col sm:flex-row"
            >
              <div className="sm:w-44 aspect-[16/10] sm:aspect-auto overflow-hidden bg-[#EAE3D7] shrink-0">
                <img
                  src={banners.cde}
                  alt="Centre for Distance Education"
                  className="w-full h-full object-cover img-zoom"
                />
              </div>
              <div className="p-5 flex flex-col justify-between gap-2">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#6E1B22]">
                    Centre for Distance Education
                  </span>
                  <h3 className="font-serif-display text-xl font-medium text-[#1C1814] mt-1">
                    CDE Admissions 2025–26
                  </h3>
                  <p className="text-xs sm:text-sm text-[#5E544B] mt-1">
                    Open the official Telugu prospectus &amp; admission circular for distance learning programmes.
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#6E1B22]">
                  Download Prospectus <ExternalLink className="w-3.5 h-3.5" />
                </span>
              </div>
            </a>

            <div className="rounded-2xl overflow-hidden border border-[var(--border-subtle)] bg-white flex flex-col sm:flex-row">
              <div className="sm:w-44 aspect-[16/10] sm:aspect-auto overflow-hidden bg-[#EAE3D7] shrink-0">
                <img
                  src={banners.antiRagging}
                  alt="Zero Tolerance Against Ragging"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-5 flex flex-col justify-between gap-2">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-emerald-800">
                    <ShieldCheck className="w-3.5 h-3.5" /> Safe Campus Initiative
                  </span>
                  <h3 className="font-serif-display text-xl font-medium text-[#1C1814] mt-1">
                    Anti-Ragging Cell
                  </h3>
                  <p className="text-xs sm:text-sm text-[#5E544B] mt-1">
                    PSTU maintains a strict zero-tolerance policy against ragging across all five campuses.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setInquiryOpen(true)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#6E1B22] hover:underline w-fit cursor-pointer"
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
      <footer className="bg-[#1C1412] text-[#E6DDD2]">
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
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#6E1B22] hover:bg-[#82222A] text-white text-xs font-semibold btn-press cursor-pointer"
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
            <p>Copyright © 2026 All Rights Reserved. Potti Sreeramulu Telugu University.</p>
            <div className="flex items-center gap-5">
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
