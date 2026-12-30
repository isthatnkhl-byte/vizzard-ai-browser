import { useState } from 'react';
import { Mail, Play, Plus } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  FAQ_ITEMS,
  OFFICIAL_COMPANIONS,
  SECURITY_ITEMS,
  TRUSTED_COMPANIES,
  VIZZARD_DOWNLOAD_URL,
  VIZZARD_GITHUB_URL,
} from '../data/vizzardData';
import { KodaAnimated } from './KodaAnimated';
import { EthiackCurtainStage } from './EthiackCurtainStage';
import {
  ReelSection,
  Reveal,
  StaggerGroup,
  StaggerItem,
  UNSLOP_EASE,
  ViewportMarquee,
} from './MotionPrimitives';
import {
  QuotientAsciiCluster,
  QuotientFooterArtwork,
  SketchCompassGlobe,
  SketchMarginSparkle,
  SketchMarginUnderline,
  SketchPaperPlane,
  SketchPieCard,
  SketchVaultPadlock,
} from './SketchDoodles';
import { VizzardLogo } from './VizzardLogo';

interface FaqAndFooterProps {
  onOpenDownload: (platform?: 'android' | 'macos' | 'windows') => void;
  onSeeHowItWorks: () => void;
}

export function FaqAndFooter({ onOpenDownload, onSeeHowItWorks }: FaqAndFooterProps) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const readingCompanion = OFFICIAL_COMPANIONS[1];

  return (
    <>
      {/* SECTION 09: Privacy & Security — Quotient Archival Paper Canvas */}
      <ReelSection>
        <section className="py-14 sm:py-28 band-quotient-cream transition-colors duration-300">
          <div className="max-w-[1160px] mx-auto px-4 sm:px-8 lg:px-10">
            <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-5 sm:gap-6">
              <div>
                <p className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[2px] bg-[#E8D8C6] dark:bg-[#2A201B] font-arch font-bold text-[11.5px] uppercase tracking-[0.06em] text-[#2D201A]/85 dark:text-[#FAF4EB]/85 mb-3 tabular-nums">
                  <SketchMarginSparkle color="var(--accent-green)" className="w-3.5 h-3.5 shrink-0" />
                  <span>09 · Privacy &amp; security</span>
                </p>
                <h2
                  className="font-display font-semibold tracking-[-0.04em] leading-[1.05] text-[#2D201A] dark:text-[#FAF4EB] max-w-[17em]"
                  style={{ fontSize: 'clamp(1.85rem, 3.5vw, 2.85rem)' }}
                >
                  Private by{' '}
                  <span className="relative inline-block">
                    <span>default</span>
                    <SketchMarginUnderline
                      color="var(--accent-green)"
                      className="h-3 -bottom-1"
                    />
                  </span>
                  , encrypted on disk
                </h2>
              </div>

              <div className="flex items-center gap-3 self-start md:self-auto">
                <SketchVaultPadlock className="hidden sm:block w-16 h-16 -rotate-3 shrink-0" />
                <SketchPieCard className="hidden md:block w-16 h-16 rotate-3 shrink-0" />
                <button
                  type="button"
                  onClick={() => onOpenDownload()}
                  className="w-full min-[400px]:w-auto min-h-[46px] px-7 rounded-[3px] bg-[#2D201A] dark:bg-[#FAF4EB] text-[#FBF4EA] dark:text-[#130F0C] text-sm font-medium sb-btn-primary hover:opacity-90 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Download Free
                </button>
              </div>
            </Reveal>

            <StaggerGroup className="mt-9 sm:mt-14 grid grid-cols-1 min-[420px]:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 pt-8 sm:pt-10 border-t border-[var(--band-rule)]">
              {SECURITY_ITEMS.map((item, idx) => (
                <StaggerItem
                  key={item.title}
                  className="rounded-[4px] sketch-paper-card p-5 sm:p-6 flex flex-col justify-between"
                >
                  <div>
                    <span className="font-arch font-bold text-[12.5px] tabular-nums text-[#3550DA] dark:text-[#7C92FF]">
                      0{idx + 1}
                    </span>
                    <h3 className="mt-2 sm:mt-2.5 text-[16.5px] sm:text-[17.5px] font-display font-semibold text-[#2D201A] dark:text-[#FAF4EB]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 sm:mt-2.5 text-[13.5px] sm:text-[14.5px] leading-[1.56] text-[#2D201A]/70 dark:text-[#FAF4EB]/70">
                      {item.blurb}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </section>
      </ReelSection>

      {/* SECTION 10: FAQ Section — Editorial Hairline Accordion */}
      <ReelSection id="faq">
        <section className="py-14 sm:py-28 band-quotient-sand transition-colors duration-300">
          <div className="max-w-[1160px] mx-auto px-4 sm:px-8 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
              <Reveal className="lg:col-span-5 flex flex-col justify-between">
                <div>
                  <p className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[2px] bg-[#FFFCF5] dark:bg-[#261E19] border border-[#2D201A]/15 dark:border-[#FAF4EB]/15 font-arch font-bold text-[11.5px] uppercase tracking-[0.06em] text-[#2D201A]/85 dark:text-[#FAF4EB]/85 mb-3 tabular-nums">
                    <SketchMarginSparkle color="var(--accent-cobalt)" className="w-3.5 h-3.5 shrink-0" />
                    <span>10 · Questions</span>
                  </p>
                  <div className="flex items-end justify-between gap-3">
                    <h2
                      className="font-display font-semibold tracking-[-0.04em] leading-[1.05] text-[#2D201A] dark:text-[#FAF4EB]"
                      style={{ fontSize: 'clamp(1.85rem, 3.4vw, 2.75rem)' }}
                    >
                      <span className="relative inline-block">
                        <span>Frequently</span>
                        <SketchMarginUnderline
                          color="var(--accent-orange)"
                          className="h-3 -bottom-1"
                        />
                      </span>{' '}
                      asked
                    </h2>
                    <div className="lg:hidden w-16 h-16 shrink-0 -mb-1" aria-hidden="true">
                      <KodaAnimated
                        activity="reading"
                        pose="full"
                        ariaLabel={`${readingCompanion.name} reading FAQ animated in 3D`}
                        className="w-full h-full"
                      />
                    </div>
                  </div>
                  <p className="mt-3 sm:mt-3.5 text-[14.5px] sm:text-[16px] leading-[1.58] text-[#2D201A]/72 dark:text-[#FAF4EB]/72">
                    Free, open source, and stored locally on your machine.
                  </p>

                  <div className="mt-5 sm:mt-7 flex flex-col min-[380px]:flex-row flex-wrap items-stretch min-[380px]:items-center gap-2.5 sm:gap-3">
                    <a
                      href={VIZZARD_GITHUB_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center min-h-[46px] sm:min-h-[44px] px-6 rounded-[3px] bg-[#2D201A] dark:bg-[#FAF4EB] text-[#FBF4EA] dark:text-[#130F0C] text-sm font-medium sb-btn-primary hover:opacity-90"
                    >
                      View on GitHub
                    </a>
                    <button
                      type="button"
                      onClick={onSeeHowItWorks}
                      className="min-h-[46px] sm:min-h-[44px] px-4 rounded-[3px] sketch-paper-card text-[#2D201A] dark:text-[#FAF4EB] text-sm font-medium inline-flex items-center justify-center gap-2 hover:bg-[#E8D8C6] dark:hover:bg-[#2A201B] transition-colors active:scale-[0.975] cursor-pointer"
                    >
                      <Play className="w-3.5 h-3.5 fill-current text-[#EC6A37]" />
                      <span>See how it works</span>
                    </button>
                  </div>
                </div>

                <div className="mt-10 hidden lg:flex items-end gap-4">
                  <div className="w-52 h-52 shrink-0" title="Click to hop">
                    <KodaAnimated
                      activity="reading"
                      pose="full"
                      ariaLabel={`${readingCompanion.name} reading FAQ animated in 3D`}
                      className="w-full h-full"
                    />
                  </div>
                  <div className="pb-7 max-w-[190px]">
                    <SketchPaperPlane className="w-16 h-12 mb-2 -ml-1" />
                    <p className="text-xs text-[#2D201A]/64 dark:text-[#FAF4EB]/64 leading-relaxed">
                      {readingCompanion.name} keeps your browser shortcuts and approvals handy. Click any Koda to hop.
                    </p>
                  </div>
                </div>
              </Reveal>

              <Reveal
                delay={0.08}
                className="lg:col-span-7 divide-y divide-[var(--band-rule)] border-y border-[var(--band-rule)]"
              >
                {FAQ_ITEMS.map((item, idx) => {
                  const isOpen = openIdx === idx;
                  return (
                    <div key={item.question} className={isOpen ? 'editorial-plus-open' : ''}>
                      <button
                        type="button"
                        onClick={() => setOpenIdx(isOpen ? null : idx)}
                        aria-expanded={isOpen}
                        className="group w-full min-h-[60px] sm:min-h-[66px] py-4 sm:py-5 flex items-center justify-between gap-4 sm:gap-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D201A]/40 cursor-pointer"
                      >
                        <span className="text-[15.5px] sm:text-[17px] font-display font-medium text-[#2D201A] dark:text-[#FAF4EB] leading-snug">
                          {item.question}
                        </span>
                        <span
                          aria-hidden="true"
                          className="w-8 h-8 rounded-[2px] border border-[var(--band-rule)] bg-[#FFFCF5] dark:bg-[#1E1713] flex items-center justify-center shrink-0 text-[#2D201A]/75 dark:text-[#FAF4EB]/75"
                        >
                          <Plus className="w-4 h-4 editorial-plus-icon" />
                        </span>
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.34, ease: UNSLOP_EASE }}
                            className="overflow-hidden"
                          >
                            <div className="pb-5 pr-2 sm:pb-6 sm:pr-10 text-[14px] sm:text-[15px] leading-[1.6] sm:leading-[1.65] text-[#2D201A]/72 dark:text-[#FAF4EB]/72">
                              {item.answer}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </Reveal>
            </div>
          </div>
        </section>
      </ReelSection>

      {/* SECTION 11: Scroll-Scrubbed Curtain Showcase */}
      <EthiackCurtainStage
        onOpenDownload={onOpenDownload}
        onSeeHowItWorks={onSeeHowItWorks}
      />

      {/* SECTION 12: Full-Screen Horizontal Seamless Painterly Cobalt Contact Showcase */}
      <section
        id="contact"
        className="relative w-full gouache-contact-slab py-28 sm:py-40 px-4 sm:px-8 lg:px-12 text-center overflow-hidden isolate transition-colors duration-300"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-x-[4%] inset-y-0 -z-10 gouache-vertical-feather gouache-cobalt-aura"
        />

        <QuotientAsciiCluster
          variant="light"
          align="left"
          className="hidden sm:block absolute top-32 left-10 opacity-85"
        />
        <QuotientAsciiCluster
          variant="light"
          align="right"
          className="hidden sm:block absolute bottom-32 right-10 opacity-85"
        />
        <SketchPaperPlane className="hidden lg:block pointer-events-none absolute top-24 right-14 w-24 h-20 rotate-6 opacity-90" />
        <SketchCompassGlobe className="hidden lg:block pointer-events-none absolute bottom-20 left-12 w-24 h-24 -rotate-6 opacity-90" />

        <div className="relative z-10 max-w-[700px] mx-auto">
          <p className="font-arch font-bold text-[12px] uppercase tracking-[0.1em] text-[#FFFCF5]/88 mb-2.5">
            Contact
          </p>
          <h2
            className="font-display font-semibold tracking-[-0.03em] leading-[1.06] text-[#FFFCF5]"
            style={{ fontSize: 'clamp(1.95rem, 3.8vw, 3.1rem)' }}
          >
            Let’s connect.
          </h2>
          <p className="mt-3 text-[14.5px] sm:text-[16px] text-[#FFFCF5]/85">
            Reach out directly by email or connect via GitHub and LinkedIn.
          </p>

          <div className="mt-7 rounded-[6px] bg-[#FFFCF5]/98 dark:bg-[#1B1512]/97 border border-[#FBF4EA]/45 dark:border-[#FAF4EB]/12 p-5 sm:p-7 shadow-[0_22px_50px_rgba(16,24,78,0.22)] dark:shadow-[0_24px_56px_rgba(0,0,0,0.52)] flex flex-col sm:flex-row items-center justify-between gap-5">
            {/* Icon-only GitHub & LinkedIn logo buttons */}
            <div className="flex items-center gap-3.5">
              <a
                href="https://github.com/isthatnkhl-byte"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                title="GitHub"
                className="w-12 h-12 rounded-[3px] bg-[#FBF4EA] dark:bg-[#261E19] border border-[#2D201A]/18 dark:border-[#FAF4EB]/18 text-[#2D201A] dark:text-[#FAF4EB] flex items-center justify-center hover:bg-[#2D201A] hover:text-[#FFFCF5] dark:hover:bg-[#FAF4EB] dark:hover:text-[#130F0C] transition-colors"
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
                  <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                </svg>
              </a>

              <a
                href="https://www.linkedin.com/in/nikhil-goswami-798011445/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                title="LinkedIn"
                className="w-12 h-12 rounded-[3px] bg-[#FBF4EA] dark:bg-[#261E19] border border-[#2D201A]/18 dark:border-[#FAF4EB]/18 text-[#2D201A] dark:text-[#FAF4EB] flex items-center justify-center hover:bg-[#3550DA] hover:text-[#FFFCF5] hover:border-[#3550DA] transition-colors cursor-pointer"
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </a>
            </div>

            {/* Direct Mail Link */}
            <a
              href="mailto:nikhilggoswami5380@gmail.com"
              className="w-full sm:w-auto min-h-[48px] px-4 sm:px-5 rounded-[3px] bg-[#2D201A] dark:bg-[#FAF4EB] text-[#FBF4EA] dark:text-[#130F0C] text-[13.5px] sm:text-[14px] font-semibold inline-flex items-center justify-center gap-2.5 hover:opacity-90 transition-opacity"
            >
              <Mail className="w-4 h-4 shrink-0" />
              <span className="truncate">nikhilggoswami5380@gmail.com</span>
            </a>
          </div>
        </div>
      </section>

      {/* Quiet Ecosystem Strip leading cleanly into the Footer */}
      <ReelSection>
        <section className="py-8 sm:py-12 overflow-hidden band-quotient-cream transition-colors duration-300">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-16 text-center">
            <p className="text-[11.5px] font-arch font-bold uppercase tracking-[0.08em] text-[#2D201A]/65 dark:text-[#FAF4EB]/65 mb-4 sm:mb-5">
              Core engines built straight into Vizzard Browser
            </p>

            <ViewportMarquee
              className="relative overflow-hidden"
              style={{
                maskImage:
                  'linear-gradient(to right, transparent, black 12%, black 88%, transparent)',
                WebkitMaskImage:
                  'linear-gradient(to right, transparent, black 12%, black 88%, transparent)',
              }}
            >
              <div className="flex w-max animate-marquee-right-slow items-center">
                {[0, 1].map((half) => (
                  <div
                    key={half}
                    aria-hidden={half === 1 ? true : undefined}
                    className="flex shrink-0 items-center gap-9 sm:gap-20 pr-9 sm:pr-20"
                  >
                    {[...TRUSTED_COMPANIES, ...TRUSTED_COMPANIES].map((company, idx) => (
                      <span
                        key={`bottom-${half}-${company}-${idx}`}
                        className="text-[15px] sm:text-[18px] font-display font-medium tracking-[-0.02em] text-[#2D201A]/48 dark:text-[#FAF4EB]/48 whitespace-nowrap select-none"
                      >
                        {company}
                      </span>
                    ))}
                  </div>
                ))}
              </div>
            </ViewportMarquee>
          </div>
        </section>
      </ReelSection>

      {/* Full-Width Responsive Quotient-Inspired Asymmetric Gouache Envelope Footer */}
      <footer className="relative w-full band-quotient-cream border-t border-[var(--band-rule)] pt-12 pb-0 overflow-hidden transition-colors duration-300">
        <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pb-8 sm:pb-12">
            {/* Left Column: Wordmark + Signature Gouache Folder Artwork */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <a
                  href="#"
                  aria-label="Vizzard Browser — Free Open-Source AI Browser Home"
                  className="inline-flex items-center gap-2.5 text-[21px] font-display font-bold tracking-[-0.025em] text-[#2D201A] dark:text-[#FAF4EB]"
                >
                  <VizzardLogo className="w-7 h-7" />
                  <span>Vizzard</span>
                </a>
                <p className="mt-2.5 text-[13.5px] text-[#2D201A]/68 dark:text-[#FAF4EB]/68 max-w-[34ch]">
                  Free, open-source Chromium AI browser with local Document Studio, Shield, VPN, and BYO AI.
                </p>
              </div>

              <div className="mt-8 -ml-4 sm:-ml-8 lg:-mb-12 pointer-events-none select-none">
                <QuotientFooterArtwork className="w-64 h-48 sm:w-80 sm:h-60" />
              </div>
            </div>

            {/* Right Column: 4 Crisp Architectural Uppercase Link Columns */}
            <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8">
              <div className="space-y-3">
                <h4 className="font-arch font-bold text-[11.5px] uppercase tracking-[0.08em] text-[#2D201A]/65 dark:text-[#FAF4EB]/65">
                  Product
                </h4>
                <ul className="space-y-2 text-[13.5px] text-[#2D201A]/82 dark:text-[#FAF4EB]/82">
                  <li><a href="#use-cases" className="hover:underline underline-offset-4">Browser Agent</a></li>
                  <li><a href="#studio" className="hover:underline underline-offset-4">Document Studio</a></li>
                  <li><a href="#features" className="hover:underline underline-offset-4">Shield &amp; VPN</a></li>
                  <li><a href="#features" className="hover:underline underline-offset-4">Workspaces</a></li>
                  <li>
                    <button
                      type="button"
                      onClick={() => onOpenDownload()}
                      className="hover:underline underline-offset-4 cursor-pointer"
                    >
                      Download Free
                    </button>
                  </li>
                </ul>
              </div>

              <div className="space-y-3">
                <h4 className="font-arch font-bold text-[11.5px] uppercase tracking-[0.08em] text-[#2D201A]/65 dark:text-[#FAF4EB]/65">
                  Architecture
                </h4>
                <ul className="space-y-2 text-[13.5px] text-[#2D201A]/82 dark:text-[#FAF4EB]/82">
                  <li><a href="#privacy-network" className="hover:underline underline-offset-4">WARP &amp; WireGuard</a></li>
                  <li><a href="#security" className="hover:underline underline-offset-4">Trust Gate</a></li>
                  <li><a href="#studio" className="hover:underline underline-offset-4">Office &amp; PDF</a></li>
                  <li><a href="#vizzard-home" className="hover:underline underline-offset-4">Vizzard Home</a></li>
                  <li><a href="#use-cases" className="hover:underline underline-offset-4">AI Hub</a></li>
                </ul>
              </div>

              <div className="space-y-3">
                <h4 className="font-arch font-bold text-[11.5px] uppercase tracking-[0.08em] text-[#2D201A]/65 dark:text-[#FAF4EB]/65">
                  Explore
                </h4>
                <ul className="space-y-2 text-[13.5px] text-[#2D201A]/82 dark:text-[#FAF4EB]/82">
                  <li><a href="#companions" className="hover:underline underline-offset-4">3D Companions</a></li>
                  <li><a href="#workflows" className="hover:underline underline-offset-4">Use cases</a></li>
                  <li>
                    <button
                      type="button"
                      onClick={() => onOpenDownload('android')}
                      className="hover:underline underline-offset-4 text-left cursor-pointer"
                    >
                      Android (Soon)
                    </button>
                  </li>
                </ul>
              </div>

              <div className="space-y-3">
                <h4 className="font-arch font-bold text-[11.5px] uppercase tracking-[0.08em] text-[#2D201A]/65 dark:text-[#FAF4EB]/65">
                  Open Source
                </h4>
                <ul className="space-y-2 text-[13.5px] text-[#2D201A]/82 dark:text-[#FAF4EB]/82">
                  <li>
                    <a
                      href={VIZZARD_GITHUB_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline underline-offset-4"
                    >
                      GitHub Repo
                    </a>
                  </li>
                  <li>
                    <a
                      href={VIZZARD_DOWNLOAD_URL}
                      download="VizzardSetup.exe"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline underline-offset-4"
                    >
                      Windows Builds
                    </a>
                  </li>
                  <li><a href="#faq" className="hover:underline underline-offset-4">Privacy &amp; FAQ</a></li>
                </ul>
              </div>

              {/* Compact Colophon + Sitting Koda */}
              <div className="col-span-2 sm:col-span-4 mt-4 pt-6 border-t border-[var(--band-rule)] flex items-center justify-between gap-4 pb-6">
                <p className="text-[12.5px] text-[#2D201A]/66 dark:text-[#FAF4EB]/66">
                  Local-first storage · Zero accounts · BYO AI keys &amp; CLIs
                </p>
                <div className="w-20 h-20 shrink-0" title="Click to hop">
                  <KodaAnimated
                    activity="sitting"
                    pose="full"
                    ariaLabel="Koda sitting in the footer"
                    className="w-full h-full"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
