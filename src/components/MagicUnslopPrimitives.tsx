import {
  useEffect,
  useRef,
  useState,
  type MouseEvent,
  type ReactNode,
} from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  animate,
  motion,
  useInView,
} from 'motion/react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Unslop motion curve from github.com/heydamir/unslop (tokens.md)
 * Single easing curve across hovers, switches, and scroll entrances.
 */
export const UNSLOP_CURVE = [0.22, 1, 0.36, 1] as const;
export const UNSLOP_GSAP_EASE = 'power3.out';

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Magic UI-style BlurFade (unslop edition):
 * Compositor-only transform + opacity entrance (no heavy blur filter lag).
 */
export function BlurFade({
  children,
  delay = 0,
  className = '',
  yOffset = 10,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  yOffset?: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.12 });

  return (
    <motion.div
      ref={ref}
      initial={prefersReducedMotion() ? false : { opacity: 0, y: yOffset }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: yOffset }}
      transition={{ duration: 0.42, delay, ease: UNSLOP_CURVE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * MagicCard — Zero-allocation CSS custom-property spotlight sheen.
 * Updates DOM CSS vars directly without React re-renders or MotionValue template strings.
 */
export function MagicCard({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
  spotlightColor?: string;
  darkSpotlightColor?: string;
}) {
  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <div
      onMouseMove={handleMove}
      className={`relative overflow-hidden spotlight-surface ${className}`}
    >
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

/**
 * Viewport-paused pure CSS conic border sweep (zero JS RAF ticks).
 */
export function HairlineBeam({
  active = true,
  radiusClass = 'rounded-[16px]',
}: {
  active?: boolean;
  radiusClass?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { margin: '150px 0px' });

  if (!active || prefersReducedMotion()) return null;

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 ${radiusClass} overflow-hidden p-px`}
      style={{
        WebkitMask:
          'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)',
        WebkitMaskComposite: 'xor',
        maskComposite: 'exclude',
      }}
    >
      <div
        className="absolute -inset-full animate-hairline-spin dark:hidden"
        style={{
          animationPlayState: inView ? 'running' : 'paused',
          background:
            'conic-gradient(from 0deg, transparent 0deg, transparent 280deg, rgba(29,29,27,0.26) 325deg, transparent 360deg)',
        }}
      />
      <div
        className="absolute -inset-full hidden dark:block animate-hairline-spin"
        style={{
          animationPlayState: inView ? 'running' : 'paused',
          background:
            'conic-gradient(from 0deg, transparent 0deg, transparent 280deg, rgba(247,244,240,0.32) 325deg, transparent 360deg)',
        }}
      />
    </div>
  );
}

/**
 * Magic UI-style NumberTicker (critically damped, zero bounce, tabular-nums).
 */
export function NumberTicker({
  value,
  decimals = 0,
  suffix = '',
  className = '',
}: {
  value: number;
  decimals?: number;
  suffix?: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [display, setDisplay] = useState(() =>
    prefersReducedMotion() ? value.toFixed(decimals) : (0).toFixed(decimals)
  );

  useEffect(() => {
    if (!inView || prefersReducedMotion()) {
      setDisplay(value.toFixed(decimals));
      return;
    }
    const controls = animate(0, value, {
      duration: 0.65,
      ease: UNSLOP_CURVE,
      onUpdate: (latest) => setDisplay(latest.toFixed(decimals)),
    });
    return () => controls.stop();
  }, [inView, value, decimals]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {display}
      {suffix}
    </span>
  );
}

/**
 * GSAP ScrollTrigger hairline rule & staggered reveal hook.
 * Safely scoped with gsap.context() and cleaned up on unmount.
 */
export function useGsapSectionMotion(
  containerRef: React.RefObject<HTMLElement | null>,
  deps: unknown[] = []
) {
  useEffect(() => {
    const el = containerRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      // Hairline divider scaleX draw (compositor transform only)
      const rules = el.querySelectorAll<HTMLElement>('[data-gsap-rule]');
      rules.forEach((rule) => {
        gsap.fromTo(
          rule,
          { scaleX: 0, transformOrigin: 'left center' },
          {
            scaleX: 1,
            duration: 0.55,
            ease: UNSLOP_GSAP_EASE,
            scrollTrigger: {
              trigger: rule,
              start: 'top 90%',
              once: true,
            },
          }
        );
      });

      // Scroll-scrubbed reading hairline bar at top of section
      const rail = el.querySelector<HTMLElement>('[data-gsap-rail]');
      if (rail) {
        gsap.fromTo(
          rail,
          { scaleX: 0, transformOrigin: 'left center' },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top 75%',
              end: 'bottom 45%',
              scrub: 0.35,
            },
          }
        );
      }

      // Staggered group items (max 6 items, 45ms stagger, 10px rise)
      const groups = el.querySelectorAll<HTMLElement>('[data-gsap-stagger]');
      groups.forEach((group) => {
        const items = group.querySelectorAll<HTMLElement>('[data-gsap-item]');
        if (items.length === 0) return;
        gsap.fromTo(
          items,
          { opacity: 0, y: 12 },
          {
            opacity: 1,
            y: 0,
            duration: 0.4,
            stagger: 0.05,
            ease: UNSLOP_GSAP_EASE,
            clearProps: 'transform',
            scrollTrigger: {
              trigger: group,
              start: 'top 86%',
              once: true,
            },
          }
        );
      });
    }, el);

    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

/**
 * GSAP-animated architectural tunnel route diagram for #privacy-network.
 * Pure monochrome ink hairlines + single active node accent (no neon glow).
 */
export function TunnelRouteDiagram({
  tunnelKey,
  hops,
  failSafeLabel,
}: {
  tunnelKey: string;
  hops: [string, string, string, string];
  failSafeLabel: string;
}) {
  const svgRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const paths = svg.querySelectorAll<SVGPathElement>('[data-hop-line]');
      const nodes = svg.querySelectorAll<SVGGElement>('[data-hop-node]');

      gsap.killTweensOf([...paths, ...nodes]);

      paths.forEach((path) => {
        const length = path.getTotalLength();
        gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
      });

      gsap.set(nodes, { opacity: 0.35, scale: 0.96, transformOrigin: 'center' });

      const tl = gsap.timeline({ defaults: { ease: UNSLOP_GSAP_EASE } });
      tl.to(nodes[0], { opacity: 1, scale: 1, duration: 0.16 });
      paths.forEach((path, i) => {
        tl.to(path, { strokeDashoffset: 0, duration: 0.24 }, '-=0.04');
        if (nodes[i + 1]) {
          tl.to(nodes[i + 1], { opacity: 1, scale: 1, duration: 0.18 }, '-=0.06');
        }
      });
    }, svg);

    return () => ctx.revert();
  }, [tunnelKey]);

  const xs = [64, 212, 360, 508];

  return (
    <div className="w-full pt-3 sm:pt-4">
      {/* Android / mobile crisp 2x2 route cards */}
      <div className="sm:hidden grid grid-cols-2 gap-2 text-[#2D201A] dark:text-[#FAF4EB]">
        {hops.map((label, i) => {
          const isEndpoint = i === 2;
          const stageLabel = i === 0 ? '01 Origin' : i === 1 ? '02 Partition' : i === 2 ? '03 Tunnel' : '04 Egress';
          return (
            <div
              key={`mob-${tunnelKey}-${label}-${i}`}
              className={`rounded-[3px] border px-2.5 py-2 ${
                isEndpoint
                  ? 'bg-[#2D201A]/[0.07] dark:bg-[#FAF4EB]/[0.08] border-[#2D201A]/35 dark:border-[#FAF4EB]/35'
                  : 'border-[var(--band-rule)] bg-[#FFFCF5]/60 dark:bg-white/[0.03]'
              }`}
            >
              <span className="block font-[family-name:var(--font-arch)] text-[10.5px] uppercase tracking-[0.04em] opacity-60">
                {stageLabel}
              </span>
              <span className="mt-0.5 block font-display text-[13.5px] font-medium truncate">
                {label}
              </span>
            </div>
          );
        })}
      </div>

      {/* Desktop & tablet GSAP-animated route diagram */}
      <svg
        ref={svgRef}
        viewBox="0 0 572 88"
        className="hidden sm:block w-full h-auto text-[#2D201A] dark:text-[#FAF4EB]"
        role="img"
        aria-label={`Network route: ${hops.join(' to ')}`}
      >
        {/* Static faint guide lines */}
        {[0, 1, 2].map((i) => (
          <path
            key={`guide-${i}`}
            d={`M ${xs[i] + 46} 32 L ${xs[i + 1] - 46} 32`}
            stroke="currentColor"
            strokeOpacity="0.14"
            strokeWidth="1.25"
            fill="none"
          />
        ))}

        {/* GSAP-animated active ink path */}
        {[0, 1, 2].map((i) => (
          <path
            key={`active-${tunnelKey}-${i}`}
            data-hop-line
            d={`M ${xs[i] + 46} 32 L ${xs[i + 1] - 46} 32`}
            stroke="currentColor"
            strokeOpacity={i === 2 ? '0.9' : '0.58'}
            strokeWidth="1.5"
            fill="none"
          />
        ))}

        {/* Clean uniform Quotient print-card nodes */}
        {hops.map((label, i) => {
          const isEndpoint = i === 2;
          return (
            <g key={`${tunnelKey}-${label}-${i}`} data-hop-node>
              <rect
                x={xs[i] - 46}
                y={13}
                width={92}
                height={38}
                rx={3}
                fill={isEndpoint ? 'currentColor' : 'var(--sketch-paper)'}
                fillOpacity={isEndpoint ? 0.08 : 0.72}
                stroke="currentColor"
                strokeOpacity={isEndpoint ? 0.48 : 0.22}
                strokeWidth="1.1"
              />
              <text
                x={xs[i]}
                y={36}
                textAnchor="middle"
                fill="currentColor"
                fontSize="12.5"
                fontWeight="500"
                fontFamily='"Newsreader", Georgia, serif'
                opacity={isEndpoint ? 1 : 0.88}
              >
                {label}
              </text>
              <text
                x={xs[i]}
                y={72}
                textAnchor="middle"
                fill="currentColor"
                fontSize="10"
                fontWeight="500"
                letterSpacing="0.04em"
                fontFamily='"Space Grotesk", "Inter", sans-serif'
                opacity="0.58"
              >
                {i === 0 ? 'ORIGIN' : i === 1 ? 'PARTITION' : i === 2 ? 'TUNNEL' : 'EGRESS'}
              </text>
            </g>
          );
        })}
      </svg>
      <p className="mt-2.5 sm:mt-2 font-[family-name:var(--font-arch)] text-[12px] sm:text-[12.5px] text-[#2D201A]/65 dark:text-[#FAF4EB]/65 leading-snug">
        {failSafeLabel}
      </p>
    </div>
  );
}
