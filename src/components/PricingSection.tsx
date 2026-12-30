import { useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { TESTIMONIALS } from '../data/vizzardData';
import { ReelSection, Reveal, ViewportMarquee } from './MotionPrimitives';
import {
  QuotientAsciiCluster,
  SketchBookmarkRibbon,
  SketchMarginSparkle,
  SketchMarginUnderline,
  SketchSquiggleRule,
} from './SketchDoodles';

const QUOTE_ACCENTS = [
  '#EC6A37', // Tangerine Orange
  '#3550DA', // Cobalt Blue
  '#0E7B34', // Botanical Green
  '#D9659D', // Blossom Pink
  '#C98200', // Ochre Gold
  '#EC6A37', // Tangerine Orange
];

export function PricingSection() {
  const [paused, setPaused] = useState(false);

  return (
    <ReelSection>
      <section className="py-14 sm:py-28 band-quotient-sand transition-colors duration-300 overflow-x-clip">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-8 lg:px-10">
          <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 sm:pb-12 border-b border-[var(--band-rule)]">
            <div>
              <p className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[2px] bg-[#FFFCF5] dark:bg-[#261E19] border border-[#2D201A]/15 dark:border-[#FAF4EB]/15 font-arch font-bold text-[11.5px] uppercase tracking-[0.06em] text-[#2D201A]/85 dark:text-[#FAF4EB]/85 mb-3 tabular-nums">
                <SketchMarginSparkle color="var(--accent-pink)" className="w-3.5 h-3.5 shrink-0" />
                <span>08 · Builder stories</span>
              </p>
              <h2
                className="font-display font-semibold tracking-[-0.035em] leading-[1.04] text-[#2D201A] dark:text-[#FAF4EB] max-w-[15em]"
                style={{ fontSize: 'clamp(1.95rem, 4vw, 3.3rem)' }}
              >
                Power browsers are shipping{' '}
                <span className="relative inline-block">
                  <span>more</span>
                  <SketchMarginUnderline
                    color="var(--accent-orange)"
                    className="h-3 -bottom-1"
                  />
                </span>{' '}
                with Vizzard.
              </h2>
              <p className="mt-3 text-[15px] sm:text-[16.5px] leading-[1.56] text-[#2D201A]/74 dark:text-[#FAF4EB]/74 max-w-[44ch]">
                From offline document workflows to isolated research profiles, lean teams run daily work inside Vizzard.
              </p>
              <SketchSquiggleRule color="var(--accent-pink)" className="mt-4 w-32 h-3 opacity-80" />
            </div>

            <div className="flex items-center gap-4 self-start lg:self-end shrink-0">
              <SketchBookmarkRibbon className="hidden md:block w-12 h-15 -rotate-6 shrink-0" />
              <QuotientAsciiCluster
                variant="ink"
                align="right"
                className="hidden lg:block opacity-75"
              />
              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                aria-pressed={paused}
                aria-label={paused ? 'Resume scrolling reviews' : 'Pause scrolling reviews'}
                className="min-h-[40px] px-3.5 rounded-[2px] border border-[#2D201A]/24 dark:border-[#FAF4EB]/24 font-arch font-bold text-[11.5px] uppercase tracking-[0.06em] text-[#2D201A] dark:text-[#FAF4EB] inline-flex items-center gap-2 hover:bg-[#2D201A] hover:text-[#FFFCF5] dark:hover:bg-[#FAF4EB] dark:hover:text-[#130F0C] transition-colors cursor-pointer"
              >
                {paused ? <Play className="w-3.5 h-3.5 fill-current" /> : <Pause className="w-3.5 h-3.5" />}
                <span>{paused ? 'Resume' : 'Pause glide'}</span>
              </button>
            </div>
          </Reveal>
        </div>

        {/* Unboxed Cardless Editorial Quote Stream — Glides Right to Left Directly on Sand Paper */}
        <ViewportMarquee
          className="relative mt-8 sm:mt-12 overflow-hidden group"
          style={{
            maskImage: 'linear-gradient(to right, transparent, black 7%, black 93%, transparent)',
            WebkitMaskImage: 'linear-gradient(to right, transparent, black 7%, black 93%, transparent)',
          }}
        >
          <div
            className="flex w-max animate-marquee-left-slow group-hover:[animation-play-state:paused] items-stretch"
            style={paused ? { animationPlayState: 'paused' } : undefined}
          >
            {[0, 1].map((half) => (
              <div
                key={half}
                aria-hidden={half === 1 ? true : undefined}
                className="flex shrink-0 items-stretch"
              >
                {TESTIMONIALS.map((item, idx) => {
                  const accent = QUOTE_ACCENTS[idx % QUOTE_ACCENTS.length];
                  return (
                    <figure
                      key={`${half}-${item.name}`}
                      className="w-[300px] min-[440px]:w-[360px] sm:w-[460px] lg:w-[520px] shrink-0 px-6 sm:px-10 lg:px-12 py-2 border-l border-[var(--band-rule)] flex flex-col justify-between select-text"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-3 mb-3">
                          <span
                            aria-hidden="true"
                            className="font-display font-bold text-[46px] sm:text-[56px] leading-[0.7] select-none"
                            style={{ color: accent }}
                          >
                            “
                          </span>
                          <span className="font-arch font-bold text-[11px] uppercase tracking-[0.08em] text-[#2D201A]/52 dark:text-[#FAF4EB]/52 tabular-nums">
                            0{idx + 1} · {item.role}
                          </span>
                        </div>

                        <blockquote className="font-display font-medium text-[18.5px] sm:text-[22.5px] lg:text-[24px] leading-[1.36] tracking-[-0.02em] text-[#2D201A] dark:text-[#FAF4EB]">
                          {item.quote}
                        </blockquote>
                      </div>

                      <figcaption className="mt-6 sm:mt-7 pt-4 border-t border-[var(--band-rule)]/70 flex items-center gap-3.5">
                        <span
                          aria-hidden="true"
                          className="w-2 h-8 rounded-[1px] shrink-0"
                          style={{ backgroundColor: accent }}
                        />
                        <div className="min-w-0">
                          <p className="font-arch font-bold text-[14.5px] sm:text-[15px] tracking-[-0.01em] text-[#2D201A] dark:text-[#FAF4EB] truncate">
                            {item.name}
                          </p>
                          <p className="text-[12.5px] font-medium text-[#2D201A]/62 dark:text-[#FAF4EB]/62 truncate">
                            {item.role}
                          </p>
                        </div>
                      </figcaption>
                    </figure>
                  );
                })}
              </div>
            ))}
          </div>
        </ViewportMarquee>
      </section>
    </ReelSection>
  );
}
