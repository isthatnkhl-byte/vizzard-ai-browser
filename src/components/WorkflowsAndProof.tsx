import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { ChibiVariant } from '../three/chibiModels';
import type { CompanionActivity } from '../three/companionModels';
import { KodaAnimated } from './KodaAnimated';
import {
  ReelSection,
  Reveal,
  UNSLOP_EASE,
} from './MotionPrimitives';
import { VizzardHomepageShowcase } from './VizzardHomepageShowcase';
import {
  QuotientAsciiCluster,
  SketchNotebookStudio,
  SketchPaperPlane,
  SketchShieldSeal,
} from './SketchDoodles';

interface WorkflowsAndProofProps {
  isDark?: boolean;
  onLaunchInHero: (companionId: string) => void;
  onOpenDownload?: (platform?: 'android' | 'macos' | 'windows') => void;
}

interface DisciplineItem {
  id: string;
  label: string;
  companionId: 'vex' | 'mira' | 'rhea' | 'orin' | 'koda';
  companionVariant: ChibiVariant;
  companionActivity: CompanionActivity;
  companionName: string;
  accentColor: string;
  leadBefore: string;
  leadUnderlineOne: string;
  leadMiddle: string;
  leadUnderlineTwo: string;
  leadAfter: string;
  summary: string;
  apps: string;
  metric: string;
}

const EDITORIAL_DISCIPLINES: DisciplineItem[] = [
  {
    id: 'studio',
    label: 'Studio',
    companionId: 'vex',
    companionVariant: 'vex',
    companionActivity: 'typing',
    companionName: 'Vex · Document Studio',
    accentColor: '#EC6A37',
    leadBefore: 'Draft and edit across ',
    leadUnderlineOne: 'PDFs & Markdown',
    leadMiddle: ', ',
    leadUnderlineTwo: 'live spreadsheets',
    leadAfter: ', and slides.',
    summary:
      'Create and edit Markdown, Word, Slides, and spreadsheets with safe built-in formulas—plus offline PDF merge, split, and notes.',
    apps: 'Docs · Sheets · Slides · Offline PDF',
    metric: 'Zero external tools',
  },
  {
    id: 'speed',
    label: 'Parallel',
    companionId: 'rhea',
    companionVariant: 'rhea',
    companionActivity: 'reading',
    companionName: 'Rhea · Runtime Speed',
    accentColor: '#3550DA',
    leadBefore: 'Automate faster with ',
    leadUnderlineOne: '4 parallel tabs',
    leadMiddle: ', ',
    leadUnderlineTwo: 'smart DOM diffs',
    leadAfter: ', and sandboxes.',
    summary:
      'Chain steps inside a locked sandbox, track only changed page diffs, and fan out 4 background research tabs in parallel.',
    apps: 'Isolated Runner · Smart Diffs · Parallel Tabs',
    metric: '4 parallel workers',
  },
  {
    id: 'shield',
    label: 'Shield',
    companionId: 'orin',
    companionVariant: 'orin',
    companionActivity: 'shield',
    companionName: 'Orin · Shield & VPN',
    accentColor: '#0E7B34',
    leadBefore: 'Browse privately using ',
    leadUnderlineOne: 'Ghostery blocker',
    leadMiddle: ' and ',
    leadUnderlineTwo: 'per-space VPN',
    leadAfter: ' built in.',
    summary:
      'Combine Ghostery adblocking, fingerprint protection, and per-workspace Cloudflare WARP, WireGuard, or Tor with a kill switch.',
    apps: 'Vizzard Shield · WARP · WireGuard · Tor',
    metric: 'Fail-closed kill switch',
  },
  {
    id: 'spaces',
    label: 'Spaces',
    companionId: 'mira',
    companionVariant: 'mira',
    companionActivity: 'lookout',
    companionName: 'Mira · Spaces & Vault',
    accentColor: '#EE80B7',
    leadBefore: 'Separate every profile with ',
    leadUnderlineOne: 'cookie spaces',
    leadMiddle: ' and ',
    leadUnderlineTwo: 'encrypted 2FA',
    leadAfter: ' on disk.',
    summary:
      'Pause automatically at logins or captchas for live takeover, while keeping workspace cookies and 2FA codes strictly on your device.',
    apps: 'Live Takeover · 2FA Vault · Workspaces',
    metric: '100% local storage',
  },
];

const WORKFLOW_INDEX_ROWS = [
  {
    title: 'Multi-Format Office & PDF Studio',
    scope: 'Sheets Formulas → PDF Editor → Local Notes',
    cadence: 'Studio',
    companionId: 'vex',
  },
  {
    title: 'Parallel Tab Research & Diffs',
    scope: 'Smart Diffs → Sandboxed Runner → 4 Background Tabs',
    cadence: 'Speed',
    companionId: 'rhea',
  },
  {
    title: 'Isolated Workspace & Cleanup',
    scope: 'Domain Grouping → Tab Hibernation → Instant Search',
    cadence: 'Spaces',
    companionId: 'mira',
  },
  {
    title: 'Challenge Handoff & File Guard',
    scope: 'CAPTCHA Pause → Live Takeover → Safe Downloads',
    cadence: 'Trust',
    companionId: 'orin',
  },
];

export function WorkflowsAndProof({
  isDark = false,
  onLaunchInHero,
  onOpenDownload,
}: WorkflowsAndProofProps) {
  const [activeDisciplineIdx, setActiveDisciplineIdx] = useState(0);
  const activeDiscipline = EDITORIAL_DISCIPLINES[activeDisciplineIdx];

  return (
    <>
      {/* SECTION 8A: Quotient Sand Band — Left-Rail Numbered Lifecycle Matrix */}
      <ReelSection id="workflows">
        <section className="py-14 sm:py-28 band-quotient-sand transition-colors duration-300">
          <div className="max-w-[1160px] mx-auto px-4 sm:px-8 lg:px-10">
            <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-8 sm:pb-12">
              <h2
                className="font-display font-semibold tracking-[-0.035em] leading-[1.04] text-[#2D201A] dark:text-[#FAF4EB]"
                style={{ fontSize: 'clamp(2.05rem, 4.3vw, 3.55rem)' }}
              >
                One browser for everything on the web.
              </h2>

              <QuotientAsciiCluster
                variant="ink"
                align="right"
                className="hidden lg:block opacity-70 shrink-0"
              />
            </Reveal>

            {/* Left Numbered Index Rail + Right Underlined Sticker Lead & Card Stage */}
            <div className="mt-4 sm:mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
              {/* Android 2x2 selector */}
              <div className="lg:hidden grid grid-cols-2 gap-2 w-full">
                {EDITORIAL_DISCIPLINES.map((item, idx) => {
                  const isActive = idx === activeDisciplineIdx;
                  return (
                    <button
                      key={`mob-${item.id}`}
                      type="button"
                      onClick={() => setActiveDisciplineIdx(idx)}
                      className={`text-left min-h-[54px] p-3 rounded-[3px] border transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#2D201A] text-[#FBF4EA] dark:bg-[#FAF4EB] dark:text-[#130F0C] border-transparent'
                          : 'bg-[#FFFCF5] dark:bg-[#221B17] border-[#2D201A]/18 dark:border-[#FAF4EB]/16 text-[#2D201A] dark:text-[#FAF4EB]'
                      }`}
                    >
                      <span className="block font-arch font-bold text-[11px] opacity-70 tabular-nums">
                        0{idx + 1}
                      </span>
                      <span className="mt-0.5 block font-display text-[15.5px] font-semibold leading-tight">
                        {item.label}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Desktop Signature Quotient Vertical Numbered Rail (01 Attract, 02 Collect...) */}
              <div className="hidden lg:flex lg:col-span-4 flex-col border-l border-[#2D201A]/20 dark:border-[#FAF4EB]/20">
                {EDITORIAL_DISCIPLINES.map((item, idx) => {
                  const isActive = idx === activeDisciplineIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setActiveDisciplineIdx(idx)}
                      onFocus={() => setActiveDisciplineIdx(idx)}
                      onClick={() => setActiveDisciplineIdx(idx)}
                      className={`relative text-left py-4 pl-6 pr-3 flex items-baseline gap-4 transition-opacity duration-200 cursor-pointer ${
                        isActive
                          ? 'opacity-100'
                          : 'opacity-40 hover:opacity-75'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="quotient-rail-cursor"
                          transition={{ duration: 0.24, ease: UNSLOP_EASE }}
                          className="absolute -left-[1.5px] top-3 bottom-3 w-[3px] bg-[#2D201A] dark:bg-[#FAF4EB]"
                        />
                      )}
                      <span className="font-arch font-bold text-[12px] text-[#2D201A]/75 dark:text-[#FAF4EB]/75 tabular-nums">
                        0{idx + 1}
                      </span>
                      <span
                        className="font-display font-semibold tracking-[-0.025em] text-[#2D201A] dark:text-[#FAF4EB]"
                        style={{ fontSize: 'clamp(1.75rem, 2.5vw, 2.25rem)', lineHeight: 1.08 }}
                      >
                        {item.label}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Right Side: Inline Sticker Sentence + Clean Floating Browser Workspace Card */}
              <div className="lg:col-span-8">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeDiscipline.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.26, ease: UNSLOP_EASE }}
                  >
                    {/* Underlined Lead Sentence with Hand-Drawn Inline Stickers (Quotient Signature) */}
                    <p className="text-[16.5px] sm:text-[18.5px] leading-[1.55] text-[#2D201A] dark:text-[#FAF4EB] mb-5 sm:mb-6">
                      {activeDiscipline.leadBefore}
                      <span className="underline underline-offset-4 decoration-[#2D201A]/70 dark:decoration-[#FAF4EB]/70 font-medium">
                        {activeDiscipline.leadUnderlineOne}
                      </span>{' '}
                      <SketchNotebookStudio className="inline-block w-7 h-6 align-middle -mt-1 mx-0.5" />
                      {activeDiscipline.leadMiddle}
                      <span className="underline underline-offset-4 decoration-[#2D201A]/70 dark:decoration-[#FAF4EB]/70 font-medium">
                        {activeDiscipline.leadUnderlineTwo}
                      </span>{' '}
                      {idxSticker(activeDisciplineIdx)}
                      {activeDiscipline.leadAfter}
                    </p>

                    <div className="rounded-[4px] sketch-paper-card p-5 sm:p-8 flex flex-col justify-between">
                      <div className="flex items-center justify-between gap-4">
                        <div className="min-w-0">
                          <span
                            className="inline-block px-2.5 py-0.5 rounded-[2px] font-arch text-[11px] font-bold uppercase tracking-[0.06em] text-[#FFFCF5] mb-2"
                            style={{ backgroundColor: activeDiscipline.accentColor }}
                          >
                            0{activeDisciplineIdx + 1} · {activeDiscipline.label}
                          </span>
                          <p className="text-[16px] sm:text-[17px] font-display font-semibold text-[#2D201A] dark:text-[#FAF4EB]">
                            {activeDiscipline.companionName}
                          </p>
                          <p className="mt-1 text-xs font-arch font-semibold text-[#2D201A]/68 dark:text-[#FAF4EB]/68 break-words">
                            {activeDiscipline.apps}
                          </p>
                        </div>

                        <div className="w-20 h-20 sm:w-28 sm:h-28 shrink-0">
                          <KodaAnimated
                            activity={activeDiscipline.companionActivity}
                            pose="full"
                            ariaLabel={activeDiscipline.companionName}
                            className="w-full h-full"
                          />
                        </div>
                      </div>

                      <p className="mt-4 sm:mt-5 text-[14.5px] sm:text-[16.5px] leading-[1.6] text-[#2D201A]/82 dark:text-[#FAF4EB]/82">
                        {activeDiscipline.summary}
                      </p>

                      <div className="mt-6 sm:mt-7 pt-4 border-t border-[var(--band-rule)] flex items-center justify-between gap-3">
                        <span className="font-arch font-semibold text-[12.5px] text-[#2D201A]/72 dark:text-[#FAF4EB]/72">
                          {activeDiscipline.metric}
                        </span>
                        <button
                          type="button"
                          onClick={() => onLaunchInHero(activeDiscipline.companionId)}
                          className="min-h-[42px] sm:min-h-[38px] px-4 rounded-[3px] bg-[#2D201A] dark:bg-[#FAF4EB] text-[#FBF4EA] dark:text-[#130F0C] text-xs font-medium inline-flex items-center gap-1.5 hover:opacity-90 active:scale-[0.97] transition-[opacity,transform] duration-150 shrink-0 cursor-pointer"
                        >
                          <span>Try live</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Full-Width Hairline Index Rows */}
            <div className="mt-12 sm:mt-16">
              <p className="font-arch font-bold text-[12px] uppercase tracking-[0.08em] text-[#2D201A]/65 dark:text-[#FAF4EB]/65 mb-3 sm:mb-4">
                Quick-launch workflows
              </p>
              <div className="border-t border-[var(--band-rule)]">
                {WORKFLOW_INDEX_ROWS.map((row) => (
                  <button
                    key={row.title}
                    type="button"
                    onClick={() => onLaunchInHero(row.companionId)}
                    className="editorial-index-row w-full text-left grid grid-cols-1 md:grid-cols-12 gap-1.5 md:gap-4 items-center py-4 sm:py-5 px-2.5 sm:px-4 border-b border-[var(--band-rule)] text-[#2D201A] dark:text-[#FAF4EB] hover:bg-[#2D201A] hover:text-[#FBF4EA] dark:hover:bg-[#FAF4EB] dark:hover:text-[#130F0C] cursor-pointer"
                  >
                    <span className="editorial-index-title md:col-span-5 font-display text-[17.5px] sm:text-[20.5px] font-semibold tracking-[-0.02em]">
                      {row.title}
                    </span>
                    <span className="md:col-span-5 text-[12.5px] sm:text-[14px] font-medium opacity-75">
                      {row.scope}
                    </span>
                    <span className="md:col-span-2 md:text-right font-arch font-bold text-[12px] uppercase tracking-[0.05em] tabular-nums opacity-85 inline-flex md:justify-end items-center gap-1">
                      <span>{row.cadence}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>
      </ReelSection>

      {/* SECTION 8B: Interactive Vizzard Homepage Showcase & 2x2 Architecture Bento */}
      <VizzardHomepageShowcase
        siteIsDark={isDark}
        onLaunchKoda={() => onLaunchInHero('koda')}
        onOpenDownload={onOpenDownload}
      />
    </>
  );
}

function idxSticker(idx: number) {
  if (idx === 2) {
    return <SketchShieldSeal className="inline-block w-6 h-6 align-middle -mt-1 mx-0.5" />;
  }
  return <SketchPaperPlane className="inline-block w-7 h-6 align-middle -mt-1 mx-0.5" />;
}
