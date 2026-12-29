import {
  Suspense,
  useEffect,
  useRef,
  useState,
  type MouseEvent as ReactMouseEvent,
  type ReactNode,
} from 'react';
import {
  motion,
  useInView,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';

/**
 * Unified unslop motion curve — crisp, confident deceleration, zero bouncy slop.
 */
export const UNSLOP_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const VIEWPORT_CONFIG = {
  once: true,
  amount: 0.01 as const,
  margin: '120px 0px 120px 0px',
};

/**
 * Viewport-gated lazy renderer: keeps below-the-fold sections completely unmounted (zero DOM,
 * zero images decoded, zero GSAP/animation loops) until scrolled within `rootMargin` or
 * triggered by a navbar anchor click.
 */
export function DeferredSection({
  children,
  minHeight = 680,
  rootMargin = '750px 0px',
}: {
  children: ReactNode;
  minHeight?: number;
  rootMargin?: string;
}) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    if (mounted) return;
    const onForceMount = () => setMounted(true);
    window.addEventListener('vizzard:ensure-all-mounted', onForceMount);

    const el = hostRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setMounted(true);
      return () => window.removeEventListener('vizzard:ensure-all-mounted', onForceMount);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setMounted(true);
          observer.disconnect();
        }
      },
      { rootMargin, threshold: 0 },
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      window.removeEventListener('vizzard:ensure-all-mounted', onForceMount);
    };
  }, [mounted, rootMargin]);

  useEffect(() => {
    if (mounted) {
      window.dispatchEvent(new CustomEvent('vizzard:section-mounted'));
    }
  }, [mounted]);

  if (!mounted) {
    return (
      <div
        ref={hostRef}
        aria-hidden="true"
        style={{ minHeight: `${minHeight}px` }}
        className="w-full"
      />
    );
  }

  return <Suspense fallback={<div style={{ minHeight: `${minHeight}px` }} />}>{children}</Suspense>;
}

/**
 * Viewport pause guard for CSS marquees so off-screen tickers consume 0% GPU.
 */
export function ViewportMarquee({
  children,
  className = '',
  style,
}: {
  children: ReactNode;
  className?: string;
  style?: React.CSSProperties;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { margin: '240px 0px' });

  return (
    <div
      ref={ref}
      className={`${className} ${inView ? '' : 'marquee-paused'}`}
      style={style}
    >
      {children}
    </div>
  );
}

interface ReelSectionProps {
  children: ReactNode;
  id?: string;
  mode?: 'band' | 'hero' | 'footer';
  className?: string;
}

/**
 * 144Hz GPU-Pure Scrolling Reel Panel:
 * Strictly animates compositor-only `transform` (scale + translateY) and `opacity` directly from
 * Lenis's already silky time-eased scroll progress (no double-spring jitter, no borderRadius re-clip,
 * no full-section z-40 alpha overlay).
 */
export function ReelSection({
  children,
  id,
  mode = 'band',
  className = '',
}: ReelSectionProps) {
  const outerRef = useRef<HTMLDivElement | null>(null);

  const offset: NonNullable<Parameters<typeof useScroll>[0]>['offset'] =
    mode === 'hero'
      ? ['start start', 'end start']
      : mode === 'footer'
        ? ['start end', 'end end']
        : ['start end', 'end start'];

  const { scrollYProgress } = useScroll({
    target: outerRef,
    offset,
  });

  const scale = useTransform(
    scrollYProgress,
    mode === 'hero'
      ? [0, 0.08, 1]
      : mode === 'footer'
        ? [0, 0.68, 1]
        : [0, 0.2, 0.8, 1],
    mode === 'hero'
      ? [1, 1, 0.94]
      : mode === 'footer'
        ? [0.95, 1, 1]
        : [0.955, 1, 1, 0.955],
  );

  const y = useTransform(
    scrollYProgress,
    mode === 'hero'
      ? [0, 0.08, 1]
      : mode === 'footer'
        ? [0, 0.68, 1]
        : [0, 0.2, 0.8, 1],
    mode === 'hero'
      ? [0, 0, 26]
      : mode === 'footer'
        ? [-14, 0, 0]
        : [-16, 0, 0, 24],
  );

  const opacity = useTransform(
    scrollYProgress,
    mode === 'hero'
      ? [0, 0.1, 1]
      : mode === 'footer'
        ? [0, 0.65, 1]
        : [0, 0.18, 0.82, 1],
    mode === 'hero'
      ? [1, 1, 0.82]
      : mode === 'footer'
        ? [0.88, 1, 1]
        : [0.9, 1, 1, 0.88],
  );

  return (
    <div ref={outerRef} id={id} className={`relative w-full ${className}`}>
      <motion.div
        style={{
          scale,
          y,
          opacity,
          transformOrigin: '50% 50%',
        }}
        className="relative w-full will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * 144Hz GPU-composited hairline scroll progress bar.
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 95,
    damping: 26,
    mass: 0.45,
    restDelta: 0.0005,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX: smoothProgress, transformOrigin: '0% 50%' }}
      className="fixed top-0 left-0 right-0 h-[2px] z-50 bg-gradient-to-r from-[#6D28D9] via-[#0D9488] to-[#E14D2A] dark:from-[#A78BFA] dark:via-[#2DD4BF] dark:to-[#FF8562] opacity-85 pointer-events-none will-change-transform"
    />
  );
}

/**
 * Smooth GPU fade-and-rise reveal for lower sections on scroll (transform + opacity only).
 */
interface RevealProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

export function Reveal({ children, delay = 0, y = 26, className = '' }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_CONFIG}
      transition={{
        duration: 0.88,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const DIVIDER_BAR_OFFSETS = [
  0.12, 0.38, 0.05, 0.48, 0.22, 0.62, 0.14, 0.44, 0.28, 0.56, 0.08, 0.42, 0.18, 0.52,
];

function DividerBar({
  progress,
  offset,
}: {
  progress: ReturnType<typeof useScroll>['scrollYProgress'];
  offset: number;
}) {
  const scaleY = useTransform(progress, [0, 0.52, 1], [0.18 + offset * 0.45, 0.95 - offset * 0.25, 0.14 + offset * 0.35]);
  return (
    <motion.div
      style={{
        scaleY,
        transformOrigin: '50% 100%',
        background:
          'linear-gradient(to top, rgba(86, 124, 77, 0.22) 0%, rgba(86, 242, 138, 0.10) 58%, transparent 100%)',
      }}
      className="flex-1 h-full dark:opacity-80"
    />
  );
}

/**
 * Subtle scroll-scrubbed 14-column architectural curtain strip bridging landing chapters.
 */
export function CurtainDivider() {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none relative w-full h-16 sm:h-24 overflow-hidden flex opacity-85"
      style={{
        maskImage: 'linear-gradient(to right, transparent, black 14%, black 86%, transparent)',
        WebkitMaskImage: 'linear-gradient(to right, transparent, black 14%, black 86%, transparent)',
      }}
    >
      {DIVIDER_BAR_OFFSETS.map((offset, idx) => (
        <DividerBar key={idx} progress={scrollYProgress} offset={offset} />
      ))}
    </div>
  );
}

/**
 * Staggered container for grids & lists (48ms unslop stagger cadence).
 */
interface StaggerGroupProps {
  children: ReactNode;
  className?: string;
  stagger?: number;
}

export function StaggerGroup({ children, className = '', stagger = 0.095 }: StaggerGroupProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_CONFIG}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = '',
  y = 26,
}: {
  children: ReactNode;
  className?: string;
  y?: number;
}) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.92, ease: [0.16, 1, 0.3, 1] },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Masked kinetic word-by-word headline entrance (Linear/Framer editorial polish).
 */
export function KineticWords({
  text,
  className = '',
  delayStart = 0.04,
}: {
  text: string;
  className?: string;
  delayStart?: number;
}) {
  const words = text.split(' ');
  return (
    <span className={className}>
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          className="inline-block overflow-hidden align-bottom pb-[0.06em] -mb-[0.06em]"
        >
          <motion.span
            className="inline-block will-change-transform"
            initial={{ y: '108%', opacity: 0 }}
            animate={{ y: '0%', opacity: 1 }}
            transition={{
              duration: 0.56,
              delay: delayStart + idx * 0.048,
              ease: UNSLOP_EASE,
            }}
          >
            {word}
            {idx < words.length - 1 ? '\u00A0' : ''}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

/**
 * Realistic variable-cadence cycling typewriter text with subtle caret.
 */
export function TypewriterCycle({
  phrases,
  className = '',
  typingSpeed = 46,
  deletingSpeed = 24,
  pauseMs = 1900,
}: {
  phrases: readonly string[];
  className?: string;
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseMs?: number;
}) {
  const containerRef = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(containerRef, { amount: 0.1 });
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (!inView) return;
    const current = phrases[phraseIdx];
    let timer: number;

    if (!isDeleting && charCount < current.length) {
      const jitter = (charCount % 3) * 8;
      timer = window.setTimeout(() => setCharCount((c) => c + 1), typingSpeed + jitter);
    } else if (!isDeleting && charCount === current.length) {
      timer = window.setTimeout(() => setIsDeleting(true), pauseMs);
    } else if (isDeleting && charCount > 0) {
      timer = window.setTimeout(() => setCharCount((c) => c - 1), deletingSpeed);
    } else {
      setIsDeleting(false);
      setPhraseIdx((i) => (i + 1) % phrases.length);
    }

    return () => window.clearTimeout(timer);
  }, [inView, charCount, isDeleting, phraseIdx, phrases, typingSpeed, deletingSpeed, pauseMs]);

  return (
    <span ref={containerRef} className={`inline-flex items-baseline ${className}`}>
      <span>{phrases[phraseIdx].slice(0, charCount)}</span>
      <span
        aria-hidden="true"
        className="inline-block w-[2px] h-[0.95em] bg-current ml-[2px] translate-y-[0.08em] animate-caret"
      />
    </span>
  );
}

/**
 * One-shot smooth streaming typewriter when a companion prompt changes.
 */
export function TypewriterStream({
  text,
  speedMs = 22,
  className = '',
}: {
  text: string;
  speedMs?: number;
  className?: string;
}) {
  const [len, setLen] = useState(0);

  useEffect(() => {
    setLen(0);
  }, [text]);

  useEffect(() => {
    if (len >= text.length) return;
    const t = window.setTimeout(() => setLen((n) => Math.min(text.length, n + 2)), speedMs);
    return () => window.clearTimeout(t);
  }, [len, text, speedMs]);

  return (
    <span className={className}>
      {text.slice(0, len)}
      {len < text.length && (
        <span
          aria-hidden="true"
          className="inline-block w-[1.5px] h-[0.95em] bg-current ml-0.5 align-middle animate-caret"
        />
      )}
    </span>
  );
}

/**
 * Scroll-linked 120fps pure GPU-composited depth glide for the Hero Browser Frame.
 */
export function ScrollDepthFrame({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'center center'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 55,
    damping: 22,
    mass: 1.1,
  });
  const scale = useTransform(smoothProgress, [0, 1], [0.972, 1]);
  const y = useTransform(smoothProgress, [0, 1], [28, 0]);

  return (
    <div ref={ref} className={className}>
      <motion.div
        style={{ scale, y, transformOrigin: '50% 0%' }}
        className="will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Zero-rerender, zero-reflow 120fps radial surface sheen card inspired by Linear & Raycast.
 */
export function SpotlightCard({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const rectRef = useRef<DOMRect | null>(null);

  const handleEnter = () => {
    if (ref.current) {
      rectRef.current = ref.current.getBoundingClientRect();
    }
  };

  const handleLeave = () => {
    rectRef.current = null;
  };

  const handleMove = (e: ReactMouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = rectRef.current || el.getBoundingClientRect();
    rectRef.current = rect;
    el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    el.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <div
      ref={ref}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      onMouseMove={handleMove}
      className={`spotlight-surface relative overflow-hidden ${className}`}
    >
      {children}
    </div>
  );
}

/**
 * Smooth tabular-nums count-up triggered once when scrolled into view.
 */
export function AnimatedNumber({
  value,
  prefix = '',
  suffix = '',
  decimals = 0,
  className = '',
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!inView) return;
    const duration = 680;
    const start = performance.now();
    let rafId = 0;

    const step = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      // Cubic ease-out matching unslop deceleration
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(value * eased);
      if (t < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        setDisplay(value);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [inView, value]);

  const formatted =
    decimals > 0 ? display.toFixed(decimals) : Math.round(display).toLocaleString('en-US');

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}
