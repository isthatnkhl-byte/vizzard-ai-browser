import { useState } from 'react';
import { ArrowRight, Check, Lock, Play, ShieldCheck, Terminal } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { OFFICIAL_COMPANIONS } from '../data/vizzardData';
import type { CompanionActivity } from '../three/companionModels';
import { KodaAnimated } from './KodaAnimated';
import { ReelSection, Reveal, StaggerGroup, StaggerItem, UNSLOP_EASE } from './MotionPrimitives';
import {
  QuotientAsciiCluster,
  QuotientMegaphoneShowcase,
  SketchCursorTrail,
  SketchKeyTag,
  SketchMarginSparkle,
  SketchTabStack,
  SketchTerminalCard,
} from './SketchDoodles';

interface FeatureBentoProps {
  onOpenDownload: (platform?: 'android' | 'macos' | 'windows') => void;
}

type CategoryId = 'studio' | 'workspaces' | 'agents' | 'shield' | 'setup';

interface CapabilityCard {
  tag: string;
  tagAccent: string;
  miniHeadline: string;
  miniRows: string[];
  title: string;
  description: string;
}

interface CapabilityCategory {
  id: CategoryId;
  label: string;
  cards: [CapabilityCard, CapabilityCard, CapabilityCard];
}

const CAPABILITY_CATEGORIES: CapabilityCategory[] = [
  {
    id: 'studio',
    label: 'Document Studio',
    cards: [
      {
        tag: 'PDF ENGINE',
        tagAccent: '#EC6A37',
        miniHeadline: 'Offline PDF Merge & Split',
        miniRows: ['14 pages reordered · 0 uploads', 'Annotations saved locally'],
        title: 'Offline PDF Reader & Editor',
        description:
          'Merge, split, rotate, and annotate PDFs straight inside tabs without sending files to cloud viewers.',
      },
      {
        tag: 'SHEETS & DOCS',
        tagAccent: '#3550DA',
        miniHeadline: '=AVERAGE(B2:B14) · Live CSV',
        miniRows: ['SUM · IF · ROUND · CONCAT', 'Export XLSX, DOCX & Markdown'],
        title: 'Built-in Spreadsheets & Notes',
        description:
          'Draft Markdown docs, edit CSV spreadsheets with real formulas, and save Word or Slide decks offline.',
      },
      {
        tag: 'MEDIA HUB',
        tagAccent: '#0E7B34',
        miniHeadline: 'Auto-PiP · Per-tab Volume',
        miniRows: ['Spotify & OS media keys', 'Independent tab audio mixer'],
        title: 'Picture-in-Picture & Media Keys',
        description:
          'Pop tutorials out cleanly while working across tabs and control music playback directly from the bar.',
      },
    ],
  },
  {
    id: 'workspaces',
    label: 'Workspaces',
    cards: [
      {
        tag: 'ISOLATION',
        tagAccent: '#F28DC0',
        miniHeadline: 'Work · Personal · Staging',
        miniRows: ['Separate cookie jars per space', 'Zero cross-account leaks'],
        title: 'Cookie-Isolated Spaces',
        description:
          'Run work Gmail, personal tools, and staging logins side-by-side without private window juggling.',
      },
      {
        tag: 'CHROME UI',
        tagAccent: '#F7CA18',
        miniHeadline: 'Notch Bar · ⌘K Instant Switch',
        miniRows: ['Auto-hide top bar on hover', 'Shift+Click Link Peek drawer'],
        title: 'Floating Notch & Link Peek',
        description:
          'Hide browser clutter until needed, tile split panes side-by-side, and preview links without switching tabs.',
      },
      {
        tag: 'SQLITE SEARCH',
        tagAccent: '#3550DA',
        miniHeadline: '4,820 pages · 3ms lookup',
        miniRows: ['Full-text page memory offline', 'Auto-hibernate idle tabs'],
        title: 'Instant History & Hibernation',
        description:
          'Find anything you read weeks ago in milliseconds while idle background tabs sleep cleanly.',
      },
    ],
  },
  {
    id: 'agents',
    label: 'Agent Control',
    cards: [
      {
        tag: 'BYO ENGINE',
        tagAccent: '#EC6A37',
        miniHeadline: 'Claude · GPT · Gemini · Ollama',
        miniRows: ['Primary + fallback models', 'Direct key storage on disk'],
        title: 'Any Model or Local CLI',
        description:
          'Plug in your own API keys, MCP servers, or terminal CLIs right in the sidebar with zero credit markups.',
      },
      {
        tag: 'STEERING',
        tagAccent: '#0E7B34',
        miniHeadline: 'Live Visual Cursor · Pause/Steer',
        miniRows: ['Dry-run inspection before submit', 'Editable step instructions'],
        title: 'Mid-Run Steering & Checkpoints',
        description:
          'Watch Koda navigate tabs with a live cursor badge and redirect or pause any step instantaneously.',
      },
      {
        tag: 'TAKEOVER',
        tagAccent: '#F28DC0',
        miniHeadline: 'Paused · Login / Checkout Gate',
        miniRows: ['MFA & CAPTCHA handoff prompt', 'Resumes context after sign-in'],
        title: 'Safe Human Handoff',
        description:
          'Automatically stops before passwords, checkouts, and sensitive approvals so you stay in control.',
      },
    ],
  },
  {
    id: 'shield',
    label: 'Shield & VPN',
    cards: [
      {
        tag: 'PER-SPACE VPN',
        tagAccent: '#3550DA',
        miniHeadline: 'WARP · WireGuard · Tor',
        miniRows: ['Fail-closed kill switch armed', 'WebRTC LAN IP leak guard'],
        title: 'Built-In Per-Workspace VPN',
        description:
          'Bind WireGuard configs, Cloudflare WARP, or Tor circuits per workspace without altering system proxies.',
      },
      {
        tag: 'BLOCKER',
        tagAccent: '#EC6A37',
        miniHeadline: '36,981 Trackers Blocked',
        miniRows: ['Ghostery engine + live log', 'Canvas & font fingerprint shield'],
        title: 'Vizzard Shield Blocker',
        description:
          'Strip trackers, telemetry scripts, and ads cleanly inside Chromium with an inspectable real-time log.',
      },
      {
        tag: 'AES-256 VAULT',
        tagAccent: '#0E7B34',
        miniHeadline: 'Encrypted Disk · Built-In 2FA',
        miniRows: ['One-click Chrome CSV import', 'Local TOTP authenticator codes'],
        title: 'Encrypted Vault & 2FA',
        description:
          'Keep logins and one-time verification codes encrypted on your own device—never synced to third parties.',
      },
    ],
  },
  {
    id: 'setup',
    label: 'Quick Setup',
    cards: [
      {
        tag: '1-CLICK MIGRATE',
        tagAccent: '#F7CA18',
        miniHeadline: 'Bookmarks · Extensions · Keys',
        miniRows: ['Imports Chrome & Edge profiles', 'Keeps MV3 extensions working'],
        title: 'Import Your Browser World',
        description:
          'Bring extensions, bookmarks, and saved passwords straight into Vizzard in under two minutes.',
      },
      {
        tag: 'PRIVACY RULES',
        tagAccent: '#EC6A37',
        miniHeadline: 'SSRF Firewall · Keep-Out List',
        miniRows: ['Blocks 127.0.0.1 & metadata IPs', 'Custom domain blocklist'],
        title: 'Private Network Firewall',
        description:
          'Blocks local LAN and cloud metadata URLs from agent probes while guarding sensitive personal domains.',
      },
      {
        tag: 'OPEN SOURCE',
        tagAccent: '#3550DA',
        miniHeadline: 'Windows · macOS · Linux Build',
        miniRows: ['Inspectable source on GitHub', 'Zero accounts or telemetry'],
        title: 'Free & Open Source',
        description:
          'No logins, credit packs, or trial expiration—download binaries free on GitHub or build locally.',
      },
    ],
  },
];

export function FeatureBento({ onOpenDownload }: FeatureBentoProps) {
  const [activeCategoryId, setActiveCategoryId] = useState<CategoryId>('studio');
  const [importItems, setImportItems] = useState<Record<string, boolean>>({
    Extensions: true,
    Bookmarks: true,
    Passwords: true,
  });

  const activeCategory =
    CAPABILITY_CATEGORIES.find((cat) => cat.id === activeCategoryId) ?? CAPABILITY_CATEGORIES[0];

  return (
    <>
      {/* SECTION 6: Quotient Centered Megaphone + Full-Width Feathered Cobalt Gouache Tab Matrix */}
      <ReelSection id="features">
        <section className="pt-16 sm:pt-28 pb-0 band-quotient-cream transition-colors duration-300 overflow-x-clip">
          <div className="max-w-[1200px] mx-auto px-3 sm:px-6 lg:px-8">
            {/* Centered Editorial Header with Hand-Drawn Browser Diorama */}
            <Reveal className="max-w-[760px] mx-auto text-center flex flex-col items-center">
              <div className="flex items-end justify-center gap-3 sm:gap-5 -mb-1">
                <SketchTabStack className="hidden md:block w-24 h-20 -rotate-6 shrink-0 mb-3" />
                <QuotientMegaphoneShowcase className="w-60 h-36 sm:w-80 sm:h-44" />
                <SketchTerminalCard className="hidden md:block w-24 h-20 rotate-6 shrink-0 mb-3" />
              </div>

              <h2
                className="font-display font-semibold tracking-[-0.03em] leading-[1.05] text-[#2D201A] dark:text-[#FAF4EB]"
                style={{ fontSize: 'clamp(2.05rem, 4.3vw, 3.35rem)' }}
              >
                Built for real browser work.
              </h2>
              <p className="mt-3 text-[15px] sm:text-[17px] leading-[1.55] text-[#2D201A]/74 dark:text-[#FAF4EB]/74 max-w-[46ch]">
                Edit documents offline, split isolated spaces, run agents safely, and route every workspace through VPN.
              </p>
            </Reveal>

            {/* Sharp Architectural Category Tab Strip */}
            <div
              role="tablist"
              aria-label="Vizzard capabilities by workspace category"
              className="mt-9 sm:mt-11 mb-2 sm:mb-3 flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 px-1"
            >
              {CAPABILITY_CATEGORIES.map((cat) => {
                const isActive = cat.id === activeCategoryId;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategoryId(cat.id)}
                    className={`min-h-[42px] sm:min-h-[40px] px-4 sm:px-5 rounded-[2px] text-[13px] font-semibold transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                      isActive
                        ? 'bg-[#3550DA] dark:bg-[#263BA8] text-[#FFFCF5]'
                        : 'bg-[#E8D8C6] dark:bg-[#241C17] text-[#2D201A]/82 dark:text-[#FAF4EB]/82 hover:bg-[#DECAB3] dark:hover:bg-[#31261F]'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Full-Screen-Width Seamless Feathered Cobalt Watercolor Cloud Blending Into Cream/Charcoal Paper */}
          <div className="relative w-full gouache-cobalt-slab pt-20 sm:pt-28 pb-24 sm:pb-36 px-3 sm:px-6 lg:px-8 isolate overflow-x-clip">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-x-[4%] inset-y-0 -z-10 gouache-vertical-feather gouache-cobalt-aura"
            />

            <div className="relative max-w-[1200px] mx-auto">
              {/* Top-Right & Bottom-Left White ASCII Arithmetic Scatter */}
              <QuotientAsciiCluster
                variant="light"
                align="right"
                className="hidden sm:block absolute top-1 right-2 z-10 opacity-85"
              />
              <SketchCursorTrail className="hidden lg:block pointer-events-none absolute -top-10 left-2 w-24 h-18 rotate-6 z-10 opacity-92" />
              <QuotientAsciiCluster
                variant="light"
                align="left"
                className="hidden sm:block absolute -bottom-2 left-2 z-10 opacity-85"
              />

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCategory.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.24, ease: UNSLOP_EASE }}
                  className="relative z-20 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5"
                >
                  {activeCategory.cards.map((card) => (
                    <article
                      key={card.title}
                      className="rounded-[6px] bg-[#FFFCF5]/98 dark:bg-[#1B1512]/97 border border-[#FBF4EA]/40 dark:border-[#FAF4EB]/12 p-3.5 sm:p-4 flex flex-col justify-between shadow-[0_20px_48px_rgba(24,36,108,0.18)] dark:shadow-[0_22px_52px_rgba(0,0,0,0.52)]"
                    >
                      {/* Warm Theme-Matched Card Preview Frame */}
                      <div>
                        <div className="rounded-[4px] bg-[#F3E9DC]/85 dark:bg-[#130F0C]/88 border border-[#2D201A]/10 dark:border-[#FAF4EB]/10 p-4 sm:p-5 h-[196px] sm:h-[212px] flex flex-col justify-center">
                          <div className="rounded-[4px] bg-[#FFFCF5] dark:bg-[#221A16] border border-[#2D201A]/10 dark:border-[#FAF4EB]/12 p-3.5 shadow-sm">
                            <span
                              className="inline-block px-2 py-0.5 rounded-[2px] font-arch text-[10.5px] font-bold tracking-[0.06em] uppercase text-[#FFFCF5]"
                              style={{ backgroundColor: card.tagAccent }}
                            >
                              {card.tag}
                            </span>
                            <p className="mt-2.5 font-display text-[16px] font-semibold leading-snug text-[#2D201A] dark:text-[#FAF4EB]">
                              {card.miniHeadline}
                            </p>
                            <div className="mt-2.5 space-y-1.5 border-t border-[#2D201A]/12 dark:border-[#FAF4EB]/12 pt-2">
                              {card.miniRows.map((row) => (
                                <p
                                  key={row}
                                  className="text-[11.5px] font-arch font-medium text-[#2D201A]/74 dark:text-[#FAF4EB]/74 truncate"
                                >
                                  · {row}
                                </p>
                              ))}
                            </div>
                          </div>
                        </div>

                        {/* Cream Card Body */}
                        <div className="pt-4 pb-1 px-1">
                          <h3 className="text-[19px] sm:text-[20.5px] font-display font-semibold tracking-[-0.02em] text-[#2D201A] dark:text-[#FAF4EB]">
                            {card.title}
                          </h3>
                          <p className="mt-2 text-[13.5px] sm:text-[14px] leading-[1.56] text-[#2D201A]/72 dark:text-[#FAF4EB]/72">
                            {card.description}
                          </p>
                        </div>
                      </div>

                      <div className="pt-4 px-1">
                        <button
                          type="button"
                          onClick={() => onOpenDownload()}
                          className="min-h-[38px] px-3.5 rounded-[3px] border border-[#2D201A]/20 dark:border-[#FAF4EB]/20 text-[12px] font-medium text-[#2D201A] dark:text-[#FAF4EB] hover:bg-[#E8D8C6] dark:hover:bg-[#2A201B] transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                        >
                          <span>Try in Vizzard</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </article>
                  ))}
                </motion.div>
              </AnimatePresence>

              {/* High-contrast Archival Cream CTA over Cobalt Core */}
              <div className="relative z-20 mt-8 sm:mt-10 flex justify-center">
                <button
                  type="button"
                  onClick={() => onOpenDownload()}
                  className="min-h-[44px] px-6 rounded-[3px] bg-[#FFFCF5] text-[#2840C4] hover:bg-[#F3E9DC] dark:bg-[#FAF4EB] dark:text-[#130F0C] dark:hover:bg-[#E8D8C6] text-[13px] font-semibold shadow-[0_12px_28px_rgba(24,36,108,0.22)] transition-colors inline-flex items-center gap-2 cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Explore {activeCategory.label} in Vizzard</span>
                </button>
              </div>
            </div>
          </div>
        </section>
      </ReelSection>

      {/* SECTION 7: "Running locally in minutes" — Warm Oatmeal Sand Band */}
      <ReelSection>
        <section className="py-14 sm:py-28 band-quotient-sand transition-colors duration-300">
          <div className="max-w-[1160px] mx-auto px-4 sm:px-8 lg:px-10">
            <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-end pb-8 sm:pb-12 border-b border-[var(--band-rule)]">
              <div className="lg:col-span-7">
                <p className="inline-flex items-center gap-2 px-2.5 py-1 rounded-[2px] bg-[#FFFCF5] dark:bg-[#261E19] border border-[#2D201A]/14 dark:border-[#FAF4EB]/14 font-arch font-bold text-[11.5px] uppercase tracking-[0.06em] text-[#2D201A]/85 dark:text-[#FAF4EB]/85 mb-3 tabular-nums">
                  <SketchMarginSparkle className="w-3.5 h-3.5" color="var(--accent-orange)" />
                  <span>02 · Open-source setup</span>
                </p>
                <h2
                  className="font-display font-semibold tracking-[-0.03em] leading-[1.04] text-[#2D201A] dark:text-[#FAF4EB]"
                  style={{ fontSize: 'clamp(1.95rem, 3.8vw, 3.05rem)' }}
                >
                  Running locally in minutes
                </h2>
              </div>
              <p className="lg:col-span-5 text-[15px] sm:text-[17px] leading-[1.58] text-[#2D201A]/72 dark:text-[#FAF4EB]/72">
                No sign-up or credit pack—install Vizzard, import your Chrome world, and plug in any key.
              </p>
            </Reveal>

            <StaggerGroup className="mt-10 sm:mt-14 grid grid-cols-1 md:grid-cols-3 gap-9 md:gap-0">
              <StaggerItem className="md:pr-10 flex flex-col justify-between">
                <div>
                  <span className="inline-flex items-center gap-2 font-arch font-bold text-[32px] sm:text-[36px] leading-none text-[#3550DA] dark:text-[#7C92FF] tabular-nums">
                    01
                    <Terminal className="w-5 h-5 opacity-70" />
                  </span>
                  <h3 className="mt-3.5 sm:mt-4 text-[18.5px] sm:text-[20.5px] font-display font-semibold tracking-[-0.02em] text-[#2D201A] dark:text-[#FAF4EB]">
                    Install Vizzard Free
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-[1.6] text-[#2D201A]/70 dark:text-[#FAF4EB]/70">
                    One-click Windows installer on GitHub, or build on macOS and Linux from source.
                  </p>
                </div>
                <div className="mt-6 sm:mt-8">
                  <button
                    type="button"
                    onClick={() => onOpenDownload()}
                    className="w-full sm:w-auto min-h-[46px] sm:min-h-[44px] px-7 rounded-[3px] bg-[#2D201A] dark:bg-[#FAF4EB] text-[#FBF4EA] dark:text-[#130F0C] text-sm font-semibold sb-btn-primary hover:opacity-90 cursor-pointer"
                  >
                    Download Free
                  </button>
                </div>
              </StaggerItem>

              <StaggerItem className="pt-8 sm:pt-10 md:pt-0 md:px-10 border-t md:border-t-0 md:border-l border-[var(--band-rule)] flex flex-col justify-between">
                <div>
                  <span className="inline-flex items-center gap-2.5 font-arch font-bold text-[32px] sm:text-[36px] leading-none text-[#EC6A37] tabular-nums">
                    02
                    <SketchKeyTag className="w-9 h-9 -mt-0.5 shrink-0" />
                  </span>
                  <h3 className="mt-3.5 sm:mt-4 text-[18.5px] sm:text-[20.5px] font-display font-semibold tracking-[-0.02em] text-[#2D201A] dark:text-[#FAF4EB]">
                    Import your browser world
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-[1.6] text-[#2D201A]/70 dark:text-[#FAF4EB]/70">
                    Pull bookmarks, passwords, and Chrome extensions straight into isolated workspaces.
                  </p>
                </div>

                <div className="mt-6 sm:mt-7 flex flex-wrap gap-2">
                  {(['Extensions', 'Bookmarks', 'Passwords'] as const).map((item) => {
                    const checked = importItems[item];
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() =>
                          setImportItems((prev) => ({ ...prev, [item]: !prev[item] }))
                        }
                        className={`min-h-[44px] sm:min-h-[38px] px-3.5 rounded-[2px] text-xs font-semibold inline-flex items-center gap-1.5 transition-colors active:scale-[0.97] cursor-pointer ${
                          checked
                            ? 'bg-[#2D201A] dark:bg-[#FAF4EB] text-[#FBF4EA] dark:text-[#130F0C]'
                            : 'bg-[#FFFCF5] dark:bg-[#241C17] text-[#2D201A]/75 dark:text-[#FAF4EB]/75 border border-[var(--band-rule)]'
                        }`}
                      >
                        <Check
                          className={`w-3.5 h-3.5 transition-opacity ${
                            checked ? 'opacity-100' : 'opacity-35'
                          }`}
                        />
                        <span>{item}</span>
                      </button>
                    );
                  })}
                </div>
              </StaggerItem>

              <StaggerItem className="pt-8 sm:pt-10 md:pt-0 md:pl-10 border-t md:border-t-0 md:border-l border-[var(--band-rule)] flex flex-col justify-between">
                <div>
                  <span className="inline-flex items-center gap-2 font-arch font-bold text-[32px] sm:text-[36px] leading-none text-[#0E7B34] dark:text-[#38A860] tabular-nums">
                    03
                    <ShieldCheck className="w-5 h-5 opacity-70" />
                    <Lock className="w-4 h-4 opacity-60" />
                  </span>
                  <h3 className="mt-3.5 sm:mt-4 text-[18.5px] sm:text-[20.5px] font-display font-semibold tracking-[-0.02em] text-[#2D201A] dark:text-[#FAF4EB]">
                    Enable Shield &amp; Vault
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-[1.6] text-[#2D201A]/70 dark:text-[#FAF4EB]/70">
                    Turn on Ghostery blocking, per-workspace VPN, and your encrypted local vault.
                  </p>
                </div>

                <div className="mt-5 flex items-end justify-between sm:justify-start sm:gap-1">
                  {(
                    [
                      { agent: OFFICIAL_COMPANIONS[2], activity: 'typing' },
                      { agent: OFFICIAL_COMPANIONS[1], activity: 'reading' },
                      { agent: OFFICIAL_COMPANIONS[3], activity: 'dancing' },
                    ] as Array<{ agent: (typeof OFFICIAL_COMPANIONS)[number]; activity: CompanionActivity }>
                  ).map(({ agent, activity }) => (
                    <div key={agent.id} className="w-20 h-20 sm:w-24 sm:h-24 shrink-0" title={`${agent.name} — Click to hop`}>
                      <KodaAnimated
                        activity={activity}
                        pose="full"
                        ariaLabel={`${agent.name} animated 3D companion (${activity})`}
                        className="w-full h-full"
                      />
                    </div>
                  ))}
                </div>
              </StaggerItem>
            </StaggerGroup>
          </div>
        </section>
      </ReelSection>
    </>
  );
}
