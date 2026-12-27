import { useEffect, useRef, useState, type ReactNode } from 'react';
import { motion, useInView, useReducedMotion, useScroll, useSpring } from 'motion/react';

/* GPU-composited scroll progress hairline anchored under the utility bar */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-[#6E1B22] via-[#B4842E] to-[#E3B860] origin-left z-50 pointer-events-none"
      style={{ scaleX }}
    />
  );
}

/* Scroll-triggered gentle reveal — opacity + translateY only, fires once */
export function RevealBlock({
  children,
  className = '',
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const reduce = useReducedMotion();

  return (
    <motion.div
      ref={ref}
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 14 }}
      animate={inView ? { opacity: 1, y: 0 } : reduce ? { opacity: 0 } : { opacity: 0, y: 14 }}
      transition={{ duration: reduce ? 0.2 : 0.45, delay, ease: [0.23, 1, 0.32, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* Animated stat counter (runs once on mount, respects reduced motion) */
export function AnimatedStat({ value }: { value: string }) {
  const match = /^(\d+)(.*)$/.exec(value.trim());
  const reduce = useReducedMotion();
  const target = match ? Number(match[1]) : 0;
  const suffix = match ? match[2] : '';
  const [display, setDisplay] = useState(match && !reduce ? (target > 100 ? target - 40 : 0) : target);

  useEffect(() => {
    if (!match || reduce) return;
    const startVal = target > 100 ? target - 40 : 0;
    const duration = 900;
    const startTime = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const t = Math.min(1, (now - startTime) / duration);
      // Cubic ease-out
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(Math.round(startVal + (target - startVal) * eased));
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, reduce]);

  if (!match) return <>{value}</>;
  return (
    <>
      {display}
      {suffix}
    </>
  );
}

/* Subtle decorative heritage emblem with rotating dashed temple ring */
export function HeritageEmblem({
  src,
  alt,
  size = 'md',
}: {
  src: string;
  alt: string;
  size?: 'sm' | 'md' | 'lg';
}) {
  const dims =
    size === 'lg'
      ? 'w-20 h-20 sm:w-24 sm:h-24'
      : size === 'sm'
        ? 'w-10 h-10 sm:w-11 sm:h-11'
        : 'w-12 h-12 sm:w-14 sm:h-14';

  return (
    <div className={`relative ${dims} shrink-0 flex items-center justify-center`}>
      {size === 'lg' && (
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full border border-dashed border-[#E3B860]/65 heritage-ring"
        />
      )}
      <img
        src={src}
        alt={alt}
        className={`rounded-full object-contain bg-white shadow-sm ring-1 ring-[#B4842E]/25 ${
          size === 'lg' ? 'w-[86%] h-[86%]' : 'w-full h-full'
        }`}
      />
    </div>
  );
}
