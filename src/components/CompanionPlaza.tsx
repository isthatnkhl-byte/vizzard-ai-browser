import { memo, useEffect, useRef, useState, type FormEvent } from 'react';
import {
  ArrowUp,
  AtSign,
  Check,
  Play,
} from 'lucide-react';
import { AnimatePresence, motion, useInView } from 'motion/react';
import {
  APP_ICON_ROWS,
  PROMPT_EXAMPLES,
} from '../data/vizzardData';
import { BlackboardLectureSection } from './BlackboardLectureSection';
import { KodaAnimated } from './KodaAnimated';
import { McpAppIcon, type McpAppId } from './McpAppIcon';
import { HairlineBeam, MagicCard, UNSLOP_CURVE } from './MagicUnslopPrimitives';
import {
  AnimatedNumber,
  ReelSection,
  Reveal,
  UNSLOP_EASE,
  ViewportMarquee,
} from './MotionPrimitives';
import {
  QuotientChecklistSticker,
  SketchCompassGlobe,
  SketchCurvedArrow,
  SketchMarginSparkle,
  SketchMarginUnderline,
  SketchNotebookStudio,
  SketchPaperPlane,
  SketchPieCard,
} from './SketchDoodles';

interface CompanionPlazaProps {
  isDark: boolean;
  heroUnlocked: boolean;
  scrollPaused: boolean;
  onBlackboardLockChange: (locked: boolean, targetY: number | null) => void;
  onSelectCompanionForHero: (id: string) => void;
  onOpenDownload: (platform?: 'android' | 'macos' | 'windows') => void;
}

const CYCLE_WORDS = ['API', 'MCP', 'WebMCP', 'CLI'];

type IntegrationTabId = 'apis' | 'mcp' | 'webmcp' | 'cli';

const INTEGRATION_TABS: {
  id: IntegrationTabId;
  label: string;
  headline: string;
  summary: string;
  details: [string, string][];
}[] = [
  {
    id: 'apis',
    label: 'BYO APIs',
    headline: 'Your own keys, zero markups',
    summary:
      'Plug in Gemini, Claude, GPT-5, or local Ollama with adjustable reasoning depth and automatic fallback models.',
    details: [
      ['Streaming', 'Live native tokens'],
      ['Fallbacks', 'Primary + backup'],
      ['Local Mode', 'Ollama offline'],
    ],
  },
  {
    id: 'mcp',
    label: 'MCP Bridge',
    headline: 'Two-way control for external apps',
    summary:
      'Connect ChatGPT, Claude, and external tools over local loopback with OAuth/PKCE—no cloud relay required.',
    details: [
      ['Scope', '127.0.0.1 local only'],
      ['Auth', 'OAuth & short tokens'],
      ['Transports', 'HTTP/SSE · Stdio'],
    ],
  },
  {
    id: 'webmcp',
    label: 'WebMCP',
    headline: 'Tabs speak structured tools natively',
    summary:
      'Exposes page context and declarative form tools cleanly across main pages and nested frames.',
    details: [
      ['Forms', 'Structured schemas'],
      ['Tools', 'List & call live'],
      ['Scope', 'Pages + iframes'],
    ],
  },
  {
    id: 'cli',
    label: 'Local CLIs',
    headline: 'Terminal bots inside your sidebar',
    summary:
      'Run claude, codex, agy, gemini, and opencode directly beside open tabs with live mid-run steering.',
    details: [
      ['Bots', 'claude · codex · agy'],
      ['More', 'gemini · opencode'],
      ['Controls', 'Steer & pause'],
    ],
  },
];

const CyclingHireWord = memo(function CyclingHireWord() {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { amount: 0.1 });
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const interval = window.setInterval(() => {
      setWordIndex((prev) => (prev + 1) % CYCLE_WORDS.length);
    }, 2400);
    return () => window.clearInterval(interval);
  }, [inView]);

  return (
    <span ref={ref} className="inline-flex overflow-hidden align-bottom h-[1.12em]">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={CYCLE_WORDS[wordIndex]}
          initial={{ y: '100%', opacity: 0 }}
          animate={{ y: '0%', opacity: 1 }}
          exit={{ y: '-100%', opacity: 0 }}
          transition={{ duration: 0.34, ease: UNSLOP_EASE }}
          className="inline-block text-[#445BD1] dark:text-[#7C92FF]"
        >
          {CYCLE_WORDS[wordIndex]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
});

const PromptTypewriterOverlay = memo(function PromptTypewriterOverlay({
  active,
  onPromptIndexChange,
}: {
  active: boolean;
  onPromptIndexChange: (idx: number) => void;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { amount: 0.1 });
  const [promptIndex, setPromptIndex] = useState(0);
  const [typedLength, setTypedLength] = useState(0);

  useEffect(() => {
    onPromptIndexChange(promptIndex);
  }, [promptIndex, onPromptIndexChange]);

  useEffect(() => {
    if (!active || !inView) return;
    const current = PROMPT_EXAMPLES[promptIndex];
    if (typedLength < current.length) {
      const jitter = (typedLength % 3) * 7;
      const timer = window.setTimeout(() => setTypedLength((n) => n + 1), 36 + jitter);
      return () => window.clearTimeout(timer);
    }
    const pause = window.setTimeout(() => {
      setTypedLength(0);
      setPromptIndex((prev) => (prev + 1) % PROMPT_EXAMPLES.length);
    }, 2100);
    return () => window.clearTimeout(pause);
  }, [active, inView, typedLength, promptIndex]);

  if (!active) return null;

  return (
    <div
      ref={ref}
      className="pointer-events-none absolute left-1.5 right-14 top-1/2 -translate-y-1/2 text-left text-[14px] sm:text-[16px] text-[#31231D]/48 dark:text-[#FAF5EE]/48 truncate"
    >
      <span>{PROMPT_EXAMPLES[promptIndex].slice(0, typedLength)}</span>
      <span className="inline-block w-[2px] h-[1.05em] bg-[#31231D] dark:bg-[#FAF5EE] align-middle ml-0.5 animate-caret" />
    </div>
  );
});

export function CompanionPlaza({
  isDark,
  heroUnlocked,
  scrollPaused,
  onBlackboardLockChange,
  onSelectCompanionForHero,
  onOpenDownload,
}: CompanionPlazaProps) {
  const activePromptIdxRef = useRef(0);
  const [userPrompt, setUserPrompt] = useState('');
  const [promptSubmitted, setPromptSubmitted] = useState<string | null>(null);
  const [contextMenuOpen, setContextMenuOpen] = useState(false);
  const [attachedApp, setAttachedApp] = useState<string | null>(null);
  const [integrationTab, setIntegrationTab] = useState<IntegrationTabId>('apis');
  const promptInputRef = useRef<HTMLInputElement | null>(null);
  const activeIntegration =
    INTEGRATION_TABS.find((tab) => tab.id === integrationTab) ?? INTEGRATION_TABS[0];

  const handleFocusBlackboard = () => {
    window.dispatchEvent(new CustomEvent('vizzard:focus-blackboard'));
  };

  const handlePromptIndexChange = useRef((idx: number) => {
    activePromptIdxRef.current = idx;
  }).current;

  // Global Cmd/Ctrl+K shortcut to focus the live browser prompt bar
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        promptInputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        window.setTimeout(() => promptInputRef.current?.focus(), 220);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const handlePromptSubmit = (e: FormEvent) => {
    e.preventDefault();
    const activeText = userPrompt.trim() || PROMPT_EXAMPLES[activePromptIdxRef.current];
    setPromptSubmitted(activeText);
    setContextMenuOpen(false);
  };

  return (
    <>
      {/* SECTION 3: "Drive tabs with your own API/MCP setup" — Quotient Inline Sticker Hero */}
      <ReelSection id="use-cases">
        <section className="relative py-14 sm:py-28 overflow-x-clip band-quotient-cream transition-colors duration-300">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-7 relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-0 items-center">
            <Reveal className="lg:col-span-6 relative z-20">
              <p className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[2px] bg-[#E8D8C6] dark:bg-[#2A201B] font-arch font-bold text-[11.5px] uppercase tracking-[0.06em] text-[#2D201A]/85 dark:text-[#FAF4EB]/85 mb-4">
                <SketchMarginSparkle color="var(--accent-orange)" className="w-3.5 h-3.5 shrink-0" />
                <span>Works with your engine</span>
              </p>

              <h2
                className="font-display font-semibold tracking-[-0.03em] leading-[1.08] text-[#2D201A] dark:text-[#FAF4EB]"
                style={{ fontSize: 'clamp(2.05rem, 4.1vw, 3.25rem)' }}
              >
                Drive tabs{' '}
                <SketchNotebookStudio className="inline-block w-11 h-9 sm:w-14 sm:h-11 align-middle -mt-2 mx-0.5 rotate-2" />{' '}
                with{' '}
                <QuotientChecklistSticker className="inline-block w-9 h-9 sm:w-11 sm:h-11 align-middle -mt-1.5 mx-0.5 -rotate-6" />{' '}
                your own <CyclingHireWord />{' '}
                <SketchPieCard className="inline-block w-10 h-10 sm:w-12 sm:h-12 align-middle -mt-1.5 mx-0.5 rotate-3" />{' '}
                setup
              </h2>

              <p className="mt-3.5 sm:mt-4 text-[15px] sm:text-[17px] leading-[1.56] text-[#2D201A]/74 dark:text-[#FAF4EB]/74 max-w-[44ch]">
                Direct API keys, local MCP apps, native page tools, and terminal CLIs inside one speckled paper workspace.
              </p>

              {/* Single Consolidated Integration Switcher — Sharp Quotient Stationery Card */}
              <MagicCard className="mt-5 sm:mt-6 rounded-[4px] sketch-paper-card">
                <HairlineBeam radiusClass="rounded-[4px]" />
                <div className="p-3.5 sm:p-4">
                  <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-1.5">
                    {INTEGRATION_TABS.map((tab) => {
                      const active = tab.id === integrationTab;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => setIntegrationTab(tab.id)}
                          className={`relative z-10 min-h-[42px] sm:min-h-0 sm:h-8 px-3 rounded-[2px] text-[12px] font-medium whitespace-nowrap transition-colors duration-150 cursor-pointer ${
                            active
                              ? 'text-[#FBF4EA] dark:text-[#130F0C]'
                              : 'bg-[#E8D8C6]/80 dark:bg-[#2A201B] text-[#2D201A]/78 dark:text-[#FAF4EB]/78 hover:text-[#2D201A] dark:hover:text-[#FAF4EB]'
                          }`}
                        >
                          {active && (
                            <motion.span
                              layoutId="single-integration-tab"
                              transition={{ duration: 0.22, ease: UNSLOP_CURVE }}
                              className="absolute inset-0 rounded-[2px] bg-[#3550DA] dark:bg-[#5B76F7] -z-10"
                            />
                          )}
                          <span>{tab.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeIntegration.id}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.2, ease: UNSLOP_CURVE }}
                      className="pt-4"
                    >
                      <p className="text-[16px] font-display font-semibold text-[#2D201A] dark:text-[#FAF4EB]">
                        {activeIntegration.headline}
                      </p>
                      <p className="mt-1.5 text-[13.5px] leading-[1.58] text-[#2D201A]/74 dark:text-[#FAF4EB]/74">
                        {activeIntegration.summary}
                      </p>
                      <div className="mt-4 pt-3 border-t border-[var(--band-rule)] grid grid-cols-2 sm:grid-cols-3 gap-3 text-[12px]">
                        {activeIntegration.details.map(([k, v]) => (
                          <div key={k} className="last:col-span-2 sm:last:col-span-1">
                            <span className="block text-[#2D201A]/58 dark:text-[#FAF4EB]/58 font-medium">
                              {k}
                            </span>
                            <span className="font-arch font-semibold text-[#2D201A]/92 dark:text-[#FAF4EB]/92">
                              {v}
                            </span>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </MagicCard>

              <div className="mt-5 sm:mt-6 flex flex-col min-[380px]:flex-row flex-wrap items-stretch min-[380px]:items-center gap-2.5 sm:gap-3 relative">
                <button
                  type="button"
                  onClick={() => onOpenDownload()}
                  className="h-[46px] sm:h-[44px] px-6 rounded-[3px] bg-[#2D201A] dark:bg-[#FAF4EB] text-[#FBF4EA] dark:text-[#130F0C] text-sm font-medium sb-btn-primary hover:opacity-90 inline-flex items-center justify-center cursor-pointer"
                >
                  Download Free
                </button>

                <div className="relative">
                  <button
                    type="button"
                    onClick={() => onSelectCompanionForHero('vex')}
                    className="w-full min-[380px]:w-auto h-[46px] sm:h-[44px] px-4 rounded-[3px] bg-[#FFFCF5] dark:bg-[#201A17] text-[#2D201A] dark:text-[#FAF4EB] border border-[#2D201A]/24 dark:border-[#FAF4EB]/22 text-sm font-medium inline-flex items-center justify-center gap-2.5 hover:bg-[#E8D8C6]/75 dark:hover:bg-[#2A221D] transition-colors active:scale-[0.975] cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5 fill-current text-[#EC6A37]" />
                    <span>See how it works</span>
                  </button>
                  <SketchCurvedArrow
                    color="var(--accent-cobalt)"
                    className="hidden sm:block absolute left-1/2 -translate-x-1/2 -bottom-9 w-11 h-9 rotate-12 opacity-85 pointer-events-none"
                  />
                </div>
              </div>
            </Reveal>

            {/* Right: Real rigged 3D Mira looking left with open right palm facing up */}
            <Reveal
              delay={0.08}
              className="lg:col-span-6 flex justify-center lg:justify-start items-end self-end relative z-10 lg:-ml-16 pointer-events-none"
            >
              <div className="pointer-events-auto relative w-[220px] h-[220px] min-[400px]:w-[255px] min-[400px]:h-[255px] sm:w-[440px] sm:h-[440px] lg:w-[520px] lg:h-[520px] xl:w-[560px] xl:h-[560px] shrink-0">
                <KodaAnimated
                  activity="narrating"
                  pose="full"
                  ariaLabel="Mira 3D model looking left and presenting the text with her right hand open, palm facing up"
                  onSelect={handleFocusBlackboard}
                  className="w-full h-full"
                />
              </div>
            </Reveal>
          </div>
        </div>
        </section>
      </ReelSection>

      {/* SECTION 4: "There are 1.8 billion websites, Vizzard can use them all" */}
      <ReelSection>
        <section className="relative py-14 sm:py-28 overflow-hidden band-quotient-sand transition-colors duration-300">
        <Reveal className="relative max-w-[1080px] mx-auto px-4 sm:px-7 text-center">
          <div className="hidden md:block absolute -left-2 top-0 pointer-events-none">
            <SketchPaperPlane className="w-24 h-20 -rotate-6" />
          </div>
          <div className="hidden md:block absolute right-0 -top-2 pointer-events-none">
            <SketchCompassGlobe className="w-20 h-20 rotate-6" />
          </div>
          <div className="hidden md:block absolute right-20 top-2 pointer-events-none">
            <SketchMarginSparkle className="w-6 h-6" color="var(--accent-yellow)" />
          </div>

          <h2
            className="font-display font-semibold tracking-[-0.03em] leading-[1.08] text-[#2D201A] dark:text-[#FAF4EB] max-w-[18em] mx-auto"
            style={{ fontSize: 'clamp(1.95rem, 4vw, 3.1rem)' }}
          >
            There are{' '}
            <span className="relative inline-block">
              <AnimatedNumber value={1.8} decimals={1} suffix=" billion" />
              <SketchMarginUnderline
                color="var(--accent-orange)"
                className="h-3.5 -bottom-1.5"
              />
            </span>{' '}
            websites, Vizzard can use them all
          </h2>

          <p className="mt-3.5 sm:mt-4 max-w-[36rem] mx-auto text-[15px] sm:text-[17px] leading-[1.55] text-[#2D201A]/72 dark:text-[#FAF4EB]/72">
            Parallel background tabs, smart page diffs, and sandboxed script runs keep heavy multi-site tasks fast.
          </p>
        </Reveal>

        {/* 3 Scrolling Icon Rows behind Floating Prompt Composer */}
        <Reveal delay={0.08} className="relative mt-11 sm:mt-14 py-4 sm:py-6">
          <ViewportMarquee
            className="space-y-2.5 sm:space-y-3.5 opacity-92"
            aria-hidden="true"
            style={{
              maskImage:
                'linear-gradient(to right, transparent, black 12%, black 88%, transparent)',
              WebkitMaskImage:
                'linear-gradient(to right, transparent, black 12%, black 88%, transparent)',
            }}
          >
            {APP_ICON_ROWS.map((row, rowIdx) => (
              <div key={rowIdx} className="overflow-hidden">
                <div
                  className={`flex w-max items-center ${
                    rowIdx === 1 ? 'animate-marquee-right-slow' : 'animate-marquee-left-slow'
                  }`}
                >
                  {[0, 1].map((half) => (
                    <div
                      key={half}
                      aria-hidden={half === 1 ? true : undefined}
                      className="flex shrink-0 items-center gap-2.5 sm:gap-3.5 pr-2.5 sm:pr-3.5"
                    >
                      {[...row, ...row].map((icon, idx) => (
                        <div
                          key={`${half}-${icon.id}-${idx}`}
                          title={icon.name}
                          className="w-12 h-12 sm:w-16 sm:h-16 rounded-[4px] bg-[#FFFCF5] dark:bg-[#221B17] border border-[#2D201A]/18 dark:border-[#FAF4EB]/14 sb-shadow flex items-center justify-center shrink-0"
                        >
                          <McpAppIcon id={icon.id} />
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </ViewportMarquee>

          <div className="relative z-20 max-w-[725px] mx-auto px-3.5 sm:px-5 -mt-[106px] sm:-mt-[192px] mb-4 sm:mb-8">
            <div
              className="pointer-events-none absolute -top-[62px] right-4 md:-top-[106px] md:right-4 lg:-right-12 w-[72px] h-[72px] sm:w-20 sm:h-20 md:w-28 md:h-28 z-10"
              aria-hidden="true"
            >
              <KodaAnimated
                activity="searching"
                pose="full"
                interactive={false}
                ariaLabel="Koda searching with magnifying glass"
                className="w-full h-full"
              />
            </div>
            <form
              onSubmit={handlePromptSubmit}
              className="rounded-[4px] sketch-paper-card shadow-[6px_6px_0_var(--accent-cobalt)] p-3 sm:p-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] focus-within:scale-[1.01]"
            >
              <div className="min-h-[44px] flex items-center px-1.5 relative">
                <input
                  ref={promptInputRef}
                  type="text"
                  value={userPrompt}
                  onChange={(e) => {
                    setUserPrompt(e.target.value);
                    if (promptSubmitted) setPromptSubmitted(null);
                  }}
                  aria-label="Ask Vizzard companion to automate a browser task"
                  placeholder=""
                  className="w-full bg-transparent text-[15px] sm:text-[16px] text-[#2D201A] dark:text-[#FAF4EB] focus:outline-none relative z-10 pr-8 sm:pr-12"
                />
                <PromptTypewriterOverlay
                  active={userPrompt.length === 0}
                  onPromptIndexChange={handlePromptIndexChange}
                />
                <kbd
                  aria-hidden="true"
                  className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-[2px] bg-[#E8D8C6] dark:bg-[#2A221D] border border-[#2D201A]/18 dark:border-[#3A2F29] font-arch font-bold text-[11px] text-[#2D201A]/75 dark:text-[#FAF4EB]/75 shrink-0"
                >
                  ⌘K
                </kbd>
              </div>

              <div className="mt-3 flex items-center justify-between gap-2 relative">
                <div className="flex items-center gap-2 min-w-0">
                  <button
                    type="button"
                    onClick={() => setContextMenuOpen((prev) => !prev)}
                    aria-label="Attach website or tab context"
                    className="min-h-[42px] sm:min-h-[36px] px-3.5 sm:px-3 rounded-[2px] bg-[#E8D8C6] dark:bg-[#2A221D] text-[#2D201A]/86 dark:text-[#FAF4EB]/86 text-xs font-medium inline-flex items-center gap-1.5 hover:bg-[#DECBB5] dark:hover:bg-[#362C26] transition-colors truncate cursor-pointer"
                  >
                    <AtSign className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{attachedApp ? attachedApp : 'Pick skill or runtime'}</span>
                  </button>

                  {attachedApp && (
                    <button
                      type="button"
                      onClick={() => setAttachedApp(null)}
                      aria-label="Clear attached backend"
                      className="min-h-[40px] sm:min-h-0 px-2 text-xs text-[#2D201A]/58 dark:text-[#FAF4EB]/58 hover:text-[#2D201A] dark:hover:text-[#FAF4EB] shrink-0 cursor-pointer"
                    >
                      Clear
                    </button>
                  )}
                </div>

                <button
                  type="submit"
                  aria-label="Run browser prompt"
                  className="w-11 h-11 sm:w-9 sm:h-9 rounded-[2px] bg-[#2D201A] dark:bg-[#FAF4EB] text-[#FBF4EA] dark:text-[#130F0C] flex items-center justify-center sb-btn-primary hover:opacity-85 shrink-0 cursor-pointer"
                >
                  <ArrowUp className="w-4 h-4" />
                </button>

                <AnimatePresence>
                  {contextMenuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 6, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 4, scale: 0.98 }}
                      transition={{ duration: 0.18, ease: UNSLOP_EASE }}
                      className="absolute left-0 top-12 z-30 w-60 max-w-[calc(100vw-3rem)] rounded-[3px] bg-[#FFFCF5] dark:bg-[#201A17] border border-[#2D201A]/24 dark:border-[#3A2F29] shadow-xl p-1.5 text-left"
                    >
                      {(
                        [
                          { id: 'github', label: 'Page Summary Brief' },
                          { id: 'slack', label: 'Parallel Tab Research' },
                          { id: 'notion', label: 'Extract Structured JSON' },
                          { id: 'linear', label: 'Smart Page Diffs' },
                          { id: 'gmail', label: 'Sandboxed Tab Runner' },
                          { id: 'supabase', label: 'Saved Workflow Script' },
                        ] as { id: McpAppId; label: string }[]
                      ).map((connector) => (
                        <button
                          key={connector.id}
                          type="button"
                          onClick={() => {
                            setAttachedApp(connector.label);
                            setContextMenuOpen(false);
                          }}
                          className="w-full min-h-[42px] sm:min-h-[38px] px-2.5 rounded-[2px] text-xs font-medium text-[#2D201A] dark:text-[#FAF4EB] hover:bg-[#E8D8C6] dark:hover:bg-[#2A221D] flex items-center justify-between transition-colors cursor-pointer"
                        >
                          <span className="inline-flex items-center gap-2.5">
                            <McpAppIcon id={connector.id} className="w-4 h-4 shrink-0" />
                            <span>{connector.label}</span>
                          </span>
                          {attachedApp === connector.label && <Check className="w-3.5 h-3.5" />}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </form>

            <AnimatePresence>
              {promptSubmitted && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.24, ease: UNSLOP_EASE }}
                  className="mt-3 px-4 py-2.5 rounded-[3px] bg-[#FFFCF5] dark:bg-[#201A17] border border-[#2D201A]/24 dark:border-[#3A2F29] flex flex-wrap items-center justify-between gap-2 text-xs text-[#2D201A] dark:text-[#FAF4EB]"
                >
                  <span className="truncate max-w-[460px]">
                    Ready to run: “{promptSubmitted}”
                    {attachedApp ? ` via ${attachedApp}` : ''}
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenDownload()}
                    className="font-semibold underline underline-offset-2 whitespace-nowrap text-[#3550DA] dark:text-[#7C92FF] cursor-pointer"
                  >
                    Run in Vizzard →
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
        </section>
      </ReelSection>

      {/* SECTION 5: Koda Full-Viewport Blackboard Lecture (Scroll-Locked Until Complete) */}
      <BlackboardLectureSection
        isDark={isDark}
        heroUnlocked={heroUnlocked}
        scrollPaused={scrollPaused}
        onLockChange={onBlackboardLockChange}
      />
    </>
  );
}
