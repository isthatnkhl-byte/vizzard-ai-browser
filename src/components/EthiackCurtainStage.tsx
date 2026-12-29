import { useRef } from 'react';
import { ArrowUpRight, Download } from 'lucide-react';
import { motion, useScroll, useSpring, useTransform, type MotionValue } from 'motion/react';
import { VIZZARD_GITHUB_URL, VIZZARD_RELEASES_URL } from '../data/vizzardData';
import { UNSLOP_CURVE } from './MagicUnslopPrimitives';
import { SketchShieldSeal } from './SketchDoodles';

interface EthiackCurtainStageProps {
  onOpenDownload: (platform?: 'android' | 'macos' | 'windows') => void;
  onSeeHowItWorks: () => void;
}

/**
 * Staggered phase offsets for the 18 vertical curtain columns.
 * Columns overlap slightly to prevent 1px subpixel seam lines on high-DPI displays.
 */
const COLUMN_DELAYS = [
  0.04, 0.14, 0.02, 0.18, 0.08, 0.21, 0.05, 0.16, 0.10,
  0.19, 0.06, 0.15, 0.01, 0.20, 0.09, 0.17, 0.03, 0.12,
];

function CurtainColumn({
  progress,
  delay,
  index,
}: {
  progress: MotionValue<number>;
  delay: number;
  index: number;
}) {
  const startAt = 0.16 + delay * 0.48;
  const endAt = Math.min(0.96, 0.76 + delay * 0.85);
  const y = useTransform(progress, [startAt, endAt], ['104vh', '-66vh']);

  return (
    <motion.div
      style={{
        y,
        marginLeft: index === 0 ? 0 : '-1px',
      }}
      className="relative flex-1 h-[178vh]"
    >
      <div
        className="w-[calc(100%+1px)] h-[64vh]"
        style={{
          background:
            'linear-gradient(to top, var(--curtain-solid) 0%, var(--curtain-plume-1) 28%, var(--curtain-plume-2) 62%, var(--curtain-plume-0) 100%)',
        }}
      />
      <div
        className="w-[calc(100%+1px)] h-[114vh]"
        style={{ backgroundColor: 'var(--curtain-solid)' }}
      />
    </motion.div>
  );
}

/**
 * Scroll-scrubbed vertical curtain and architectural closing showcase.
 * Reworked with heydamir/unslop restraint:
 * - Zero noisy floating pseudocode blocks
 * - Calm botanical tinted neutral ramp in both Light and Dark mode
 * - Subpixel-seamless curtain wipe (no dark vertical seam lines)
 * - Clean sentence-case display typography, unified CTA radius, and quiet footer rail
 */
export function EthiackCurtainStage({
  onOpenDownload,
  onSeeHowItWorks,
}: EthiackCurtainStageProps) {
  const runwayRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress: rawProgress } = useScroll({
    target: runwayRef,
    offset: ['start start', 'end end'],
  });
  const scrollYProgress = useSpring(rawProgress, {
    stiffness: 75,
    damping: 26,
    mass: 0.85,
  });

  const { scrollYProgress: reelProgress } = useScroll({
    target: runwayRef,
    offset: ['start end', 'end start'],
  });
  const reelScale = useTransform(reelProgress, [0, 0.24, 0.76, 1], [0.92, 1, 1, 0.9]);
  const reelRotateX = useTransform(reelProgress, [0, 0.24, 0.76, 1], [-8, 0, 0, 8]);
  const reelRadius = useTransform(reelProgress, [0, 0.24, 0.76, 1], [24, 0, 0, 24]);
  const reelShade = useTransform(reelProgress, [0, 0.24, 0.76, 1], [0.08, 0, 0, 0.12]);

  // Phase 1: Clean solid opening statement
  const stageOneOpacity = useTransform(scrollYProgress, [0.34, 0.6], [1, 0]);
  const stageOneY = useTransform(scrollYProgress, [0.28, 0.62], [0, -36]);
  const stageOneScale = useTransform(scrollYProgress, [0.3, 0.62], [1, 0.96]);
  const stageOnePointer = useTransform(scrollYProgress, (v) => (v < 0.54 ? 'auto' : 'none'));

  // Phase 3: Unveiled quiet closing stage
  const chamberOpacity = useTransform(scrollYProgress, [0.62, 0.84], [0, 1]);
  const chamberY = useTransform(scrollYProgress, [0.62, 0.86], [32, 0]);
  const chamberPointer = useTransform(scrollYProgress, (v) => (v > 0.66 ? 'auto' : 'none'));
  const wireframeScale = useTransform(scrollYProgress, [0.6, 1], [0.94, 1.03]);
  const wireframeOpacity = useTransform(scrollYProgress, [0.64, 0.86], [0, 1]);
  const topTailOpacity = useTransform(scrollYProgress, [0.72, 0.98], [0.24, 0.05]);

  return (
    <section
      aria-label="Activate Vizzard AI browsing"
      className="relative w-full overflow-x-clip"
    >
      <div ref={runwayRef} className="relative h-[225vh] sm:h-[295vh] w-full">
        <div
          className="sticky top-0 h-[100svh] w-full"
          style={{ perspective: '1350px', perspectiveOrigin: '50% 50%' }}
        >
          <motion.div
            style={{
              scale: reelScale,
              rotateX: reelRotateX,
              borderRadius: reelRadius,
              backgroundColor: 'var(--curtain-stage-bg)',
              transformOrigin: '50% 50%',
            }}
            className="relative h-full w-full overflow-hidden will-change-transform ring-1 ring-[#31231D]/[0.08] dark:ring-[#9CB0FF]/[0.12]"
          >
            {/* Atmospheric Crème Sunlight (Light) / Cosmic Space Nebula & Stars (Dark) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 dark:hidden"
              style={{
                background:
                  'radial-gradient(ellipse 68% 54% at 50% 42%, rgba(247, 202, 24, 0.16) 0%, rgba(236, 106, 55, 0.10) 44%, transparent 74%)',
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 hidden dark:block"
              style={{
                background:
                  'radial-gradient(ellipse 66% 52% at 50% 38%, rgba(91, 118, 247, 0.24) 0%, rgba(139, 92, 246, 0.14) 44%, rgba(8, 10, 20, 0) 76%), radial-gradient(circle at 18% 22%, rgba(255, 255, 255, 0.45) 1px, transparent 1.5px), radial-gradient(circle at 82% 28%, rgba(190, 210, 255, 0.45) 1px, transparent 1.5px), radial-gradient(circle at 26% 74%, rgba(255, 255, 255, 0.35) 1px, transparent 1.5px), radial-gradient(circle at 74% 68%, rgba(168, 186, 255, 0.4) 1px, transparent 1.5px)',
                backgroundSize: '100% 100%, 240px 240px, 310px 310px, 280px 280px, 350px 350px',
              }}
            />

            {/* Layer 1: Clean opening frame before curtain rises */}
            <motion.div
              style={{
                opacity: stageOneOpacity,
                y: stageOneY,
                scale: stageOneScale,
                pointerEvents: stageOnePointer,
              }}
              className="absolute inset-0 z-10 flex flex-col items-center justify-center px-5 sm:px-6 text-center will-change-transform"
            >
              <div className="max-w-[820px] mx-auto flex flex-col items-center">
                <SketchShieldSeal className="w-16 h-16 sm:w-20 sm:h-20 mb-3 sm:mb-4" />
                <p className="font-arch font-bold text-[12px] sm:text-[12.5px] uppercase tracking-[0.08em] text-[#2D201A]/70 dark:text-[#A8BAFF]/80 mb-2.5 sm:mb-3">
                  Free &amp; open-source browser
                </p>
                <h2
                  className="font-display font-semibold tracking-[-0.035em] leading-[1.03] text-[#2D201A] dark:text-[#F4F6FF] select-none"
                  style={{ fontSize: 'clamp(1.95rem, 6.2vw, 5.1rem)' }}
                >
                  Automate your browser before work piles up
                </h2>
                <p className="mt-4 sm:mt-5 max-w-[42ch] mx-auto text-[14.5px] sm:text-[16px] leading-[1.6] text-[#2D201A]/72 dark:text-[#D5DEFF]/74">
                  Isolated workspaces, built-in VPN, and offline document tools on your own machine.
                </p>
              </div>

              <div className="mt-6 sm:mt-8 flex flex-wrap items-center justify-center gap-3 w-full max-w-[260px] sm:max-w-none">
                <button
                  type="button"
                  onClick={() => onOpenDownload()}
                  className="w-full sm:w-auto h-11 px-6 rounded-[4px] bg-[#2D201A] dark:bg-[#EEF2FF] text-[#FCF9F4] dark:text-[#080A14] text-[14px] font-semibold inline-flex items-center justify-center gap-2 transition-transform duration-150 hover:opacity-90 active:scale-[0.98] cursor-pointer"
                >
                  <Download className="w-4 h-4" strokeWidth={1.7} />
                  <span>Try Vizzard</span>
                </button>
              </div>
            </motion.div>

            {/* Layer 2: Seamless 18-column rising curtain */}
            <div
              className="pointer-events-none absolute inset-0 z-20 flex w-full h-full overflow-hidden"
              aria-hidden="true"
            >
              {COLUMN_DELAYS.map((delay, idx) => (
                <CurtainColumn
                  key={`curtain-${idx}`}
                  index={idx}
                  progress={scrollYProgress}
                  delay={delay}
                />
              ))}
            </div>

            {/* Layer 3: Quiet unveiled closing stage */}
            <motion.div
              style={{ opacity: chamberOpacity, pointerEvents: chamberPointer }}
              className="absolute inset-0 z-30 flex flex-col justify-between overflow-hidden"
            >
              {/* Soft vertical fade trace along top edge */}
              <motion.div
                style={{ opacity: topTailOpacity }}
                className="pointer-events-none absolute inset-x-0 top-0 h-[26vh] flex w-full"
                aria-hidden="true"
              >
                {COLUMN_DELAYS.map((delay, idx) => (
                  <div
                    key={`tail-${idx}`}
                    className="flex-1 h-full"
                    style={{
                      marginLeft: idx === 0 ? 0 : '-1px',
                      background: `linear-gradient(to bottom, var(--curtain-tail-top) 0%, transparent ${40 + delay * 150}%)`,
                    }}
                  />
                ))}
              </motion.div>

              {/* Soft whisper-quiet perspective wireframe using currentColor */}
              <motion.div
                style={{ scale: wireframeScale, opacity: wireframeOpacity }}
                className="pointer-events-none absolute inset-0 flex items-center justify-center will-change-transform text-[#2D201A] dark:text-[#9CB0FF]"
                aria-hidden="true"
              >
                <svg
                  viewBox="0 0 1440 820"
                  preserveAspectRatio="xMidYMid slice"
                  className="w-full h-full opacity-[0.08] dark:opacity-[0.11]"
                  fill="none"
                >
                  <line x1="0" y1="0" x2="640" y2="385" stroke="currentColor" strokeWidth="1" />
                  <line x1="1440" y1="0" x2="800" y2="385" stroke="currentColor" strokeWidth="1" />
                  <line x1="0" y1="820" x2="640" y2="475" stroke="currentColor" strokeWidth="1" />
                  <line x1="1440" y1="820" x2="800" y2="475" stroke="currentColor" strokeWidth="1" />
                  <rect x="290" y="185" width="860" height="490" stroke="currentColor" strokeWidth="1" />
                  <rect x="465" y="285" width="510" height="290" stroke="currentColor" strokeWidth="0.9" />
                  <rect x="575" y="348" width="290" height="164" stroke="currentColor" strokeWidth="0.8" />
                </svg>
              </motion.div>

              {/* Spacer to clear floating top navbar cleanly */}
              <div className="h-16 sm:h-24 shrink-0" aria-hidden="true" />

              {/* Centerpiece Headline + Unified Actions */}
              <motion.div
                style={{ y: chamberY }}
                transition={{ ease: UNSLOP_CURVE }}
                className="relative z-10 max-w-[920px] mx-auto px-5 sm:px-6 text-center my-auto will-change-transform"
              >
                <p className="font-arch font-bold text-[11.5px] sm:text-[12.5px] uppercase tracking-[0.08em] text-[#2D201A]/75 dark:text-[#A8BAFF]/85 mb-3.5 sm:mb-5">
                  Local-first Chromium browser
                </p>

                <h2
                  className="font-display font-semibold tracking-[-0.04em] leading-[0.99] text-[#2D201A] dark:text-[#F4F6FF]"
                  style={{ fontSize: 'clamp(2.15rem, 6.8vw, 5.8rem)' }}
                >
                  Activate AI browsing
                </h2>

                <p className="mt-4 sm:mt-5 max-w-[44ch] mx-auto text-[14.5px] sm:text-[17px] leading-[1.6] text-[#2D201A]/72 dark:text-[#D5DEFF]/76">
                  Private workspaces, built-in VPN, and verifiable automation—kept strictly on your machine.
                </p>

                <div className="mt-6 sm:mt-9 flex flex-col min-[400px]:flex-row flex-wrap items-stretch min-[400px]:items-center justify-center gap-2.5 sm:gap-3">
                  <button
                    type="button"
                    onClick={() => onOpenDownload()}
                    className="h-12 px-6 rounded-[4px] bg-[#2D201A] dark:bg-[#EEF2FF] text-[#FCF9F4] dark:text-[#080A14] text-[14px] font-semibold inline-flex items-center justify-center gap-2 transition-transform duration-150 hover:opacity-90 active:scale-[0.98] cursor-pointer"
                  >
                    <Download className="w-4 h-4" strokeWidth={1.7} />
                    <span>Download Vizzard</span>
                  </button>

                  <button
                    type="button"
                    onClick={onSeeHowItWorks}
                    className="h-12 px-6 rounded-[4px] border border-[#2D201A]/24 dark:border-[#9CB0FF]/28 bg-[#FFFCF5]/75 dark:bg-[#131836]/75 text-[#2D201A] dark:text-[#EEF2FF] text-[14px] font-semibold inline-flex items-center justify-center gap-1.5 transition-colors duration-150 hover:bg-[#2D201A]/[0.06] dark:hover:bg-[#9CB0FF]/[0.12] active:scale-[0.98] cursor-pointer"
                  >
                    <span>Watch live demo</span>
                    <ArrowUpRight className="w-4 h-4" strokeWidth={1.6} />
                  </button>
                </div>
              </motion.div>

              {/* Quiet bottom hairline bar replacing noisy floating side docks */}
              <div className="relative z-10 w-full max-w-[1160px] mx-auto px-5 sm:px-8 pb-6 sm:pb-10">
                <div className="pt-3.5 sm:pt-4 border-t border-[#2D201A]/14 dark:border-[#9CB0FF]/18 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11.5px] sm:text-[12px] text-[#2D201A]/64 dark:text-[#D5DEFF]/66 font-medium">
                  <p>
                    Windows x64 installer · macOS and Linux from source · Android coming soon
                  </p>
                  <div className="flex items-center gap-5">
                    <a
                      href={VIZZARD_GITHUB_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#2D201A] dark:hover:text-[#EEF2FF] transition-colors"
                    >
                      GitHub
                    </a>
                    <a
                      href={VIZZARD_RELEASES_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#2D201A] dark:hover:text-[#EEF2FF] transition-colors"
                    >
                      Releases
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Subtle curved-reel shading on entry & exit */}
            <motion.div
              aria-hidden="true"
              style={{ opacity: reelShade }}
              className="pointer-events-none absolute inset-0 z-40 bg-[#EAD7BD] dark:bg-[#05060E]"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
