import { useCallback, useEffect, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { AnimatedStat, HeritageEmblem } from './MotionPrimitives';
import type { HeroSlide, UniversityInfo } from '../types';

interface HeroCarouselProps {
  slides: HeroSlide[];
  university: UniversityInfo;
}

const SLIDE_DURATION_MS = 6200;

export default function HeroCarousel({ slides, university }: HeroCarouselProps) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState<'next' | 'prev'>('next');
  const [paused, setPaused] = useState(false);

  const goTo = useCallback(
    (target: number, dir?: 'next' | 'prev') => {
      setDirection(dir ?? (target >= index ? 'next' : 'prev'));
      setIndex((target + slides.length) % slides.length);
    },
    [index, slides.length]
  );

  const next = useCallback(() => {
    setDirection('next');
    setIndex((i) => (i + 1) % slides.length);
  }, [slides.length]);

  const prev = useCallback(() => {
    setDirection('prev');
    setIndex((i) => (i - 1 + slides.length) % slides.length);
  }, [slides.length]);

  useEffect(() => {
    if (paused || slides.length <= 1) return;
    const id = window.setInterval(next, SLIDE_DURATION_MS);
    return () => window.clearInterval(id);
  }, [paused, next, slides.length]);

  const current = slides[index] ?? slides[0];

  return (
    <section
      id="top"
      className="relative w-full h-auto min-h-[540px] sm:h-[calc(100svh-112px)] sm:min-h-[600px] sm:max-h-[840px] overflow-hidden bg-[#16100D]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-label="Campus showcase"
    >
      {/* Background slides — soft opacity crossfade + pausable Ken Burns slow settle */}
      {slides.map((slide, i) => {
        const active = i === index;
        return (
          <div
            key={slide.id}
            aria-hidden={!active}
            className={`absolute inset-0 transition-opacity duration-[650ms] ease-out ${
              active ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
          >
            <img
              key={active ? `${slide.id}-active-${index}` : slide.id}
              src={slide.image}
              alt={slide.title}
              className={`w-full h-full object-cover object-center ${active ? 'hero-kenburns' : ''}`}
              style={{ animationPlayState: paused ? 'paused' : 'running' }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#16100D]/92 via-[#16100D]/48 to-[#16100D]/26" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#16100D]/82 via-[#16100D]/32 to-transparent" />
          </div>
        );
      })}

      {/* Editorial overlay content — non-uniform reading order choreography */}
      <div className="relative z-10 h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-end pt-14 pb-10 sm:pb-16 lg:pb-20">
        <div className="flex items-end justify-between gap-6">
          <div className="max-w-3xl min-w-0">
            <div
              key={`${current.id}-kicker`}
              className="hero-kicker inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/12 backdrop-blur-md border border-white/20 text-[#F4D38B] text-[11px] sm:text-xs font-medium tracking-wide uppercase mb-4 sm:mb-5"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#E3B860]" />
              <span>{current.kicker}</span>
            </div>

            <h1
              key={`${current.id}-title`}
              className="hero-title-unveil font-serif-display text-white text-[34px] sm:text-5xl lg:text-[62px] font-medium leading-[1.08] tracking-[-0.02em]"
            >
              {current.title}
            </h1>

            <p
              key={`${current.id}-te-${direction}`}
              data-dir={direction}
              className="hero-telugu font-telugu text-[#F2DEC0] text-[15px] sm:text-lg mt-3 font-medium"
            >
              {current.telugu}
            </p>

            <p
              key={`${current.id}-sub-${direction}`}
              data-dir={direction}
              className="hero-desc text-white/85 text-sm sm:text-base lg:text-lg leading-relaxed mt-3 max-w-2xl"
            >
              {current.subtitle}
            </p>

            <div className="hero-ctas flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3 mt-6 sm:mt-7">
              <a
                href="#programmes"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-lg bg-[#6E1B22] hover:bg-[#82222A] text-white text-sm font-semibold btn-press shadow-lg shadow-black/25"
              >
                Explore Programmes
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={university.admissionPortalUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-lg bg-white/12 hover:bg-white/22 backdrop-blur-md border border-white/25 text-white text-sm font-semibold btn-press"
              >
                Online Admissions (PSTUCET)
              </a>
            </div>
          </div>

          {/* Official circular seal with subtle temple-gold orbiting ring (desktop) */}
          <div className="hidden lg:flex flex-col items-center gap-2.5 pb-1 shrink-0 hero-seal-enter">
            <HeritageEmblem
              src={university.logo}
              alt="Official University Seal"
              size="lg"
            />
            <span className="text-[10px] font-semibold tracking-[0.18em] uppercase text-[#F4D38B]/90">
              Official Seal
            </span>
          </div>
        </div>

        {/* Slide controls with live progress sweep + compact university stats bar */}
        <div className="mt-8 sm:mt-10 pt-5 border-t border-white/15 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="grid grid-cols-2 sm:flex items-center gap-x-6 gap-y-4 sm:gap-9">
            {university.stats.map((st) => (
              <div key={st.label}>
                <div className="text-xl sm:text-2xl font-serif-display font-semibold text-white tabular-nums leading-none">
                  <AnimatedStat value={st.value} />
                </div>
                <div className="text-[11px] sm:text-xs text-white/75 mt-1">{st.label}</div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between md:justify-end gap-2">
            <div className="flex items-center gap-1.5 mr-2" role="tablist" aria-label="Choose slide">
              {slides.map((s, i) => {
                const isActive = i === index;
                return (
                  <button
                    key={s.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Slide ${i + 1}: ${s.title}`}
                    onClick={() => goTo(i)}
                    className={`relative h-1.5 rounded-full overflow-hidden transition-[width,background-color] duration-200 cursor-pointer ${
                      isActive ? 'w-10 bg-white/30' : 'w-2.5 bg-white/35 hover:bg-white/60'
                    }`}
                  >
                    {isActive && (
                      <span
                        key={`progress-${index}`}
                        className="absolute inset-0 bg-[#E3B860] rounded-full hero-progress-fill"
                        style={{ animationPlayState: paused ? 'paused' : 'running' }}
                      />
                    )}
                  </button>
                );
              })}
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                aria-label={paused ? 'Resume slideshow' : 'Pause slideshow'}
                className="w-10 h-10 sm:w-9 sm:h-9 rounded-full bg-white/12 hover:bg-white/22 border border-white/20 flex items-center justify-center text-white btn-press cursor-pointer"
              >
                {paused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
              </button>
              <button
                type="button"
                onClick={prev}
                aria-label="Previous slide"
                className="w-10 h-10 sm:w-9 sm:h-9 rounded-full bg-white/12 hover:bg-white/22 border border-white/20 flex items-center justify-center text-white btn-press cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next slide"
                className="w-10 h-10 sm:w-9 sm:h-9 rounded-full bg-white/12 hover:bg-white/22 border border-white/20 flex items-center justify-center text-white btn-press cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
