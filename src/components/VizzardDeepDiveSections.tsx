import { useRef, useState } from 'react';
import {
  ArrowUpRight,
  FileSpreadsheet,
  KeyRound,
  MonitorPlay,
  ShieldCheck,
  Wifi,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  BlurFade,
  HairlineBeam,
  MagicCard,
  NumberTicker,
  TunnelRouteDiagram,
  UNSLOP_CURVE,
  useGsapSectionMotion,
} from './MagicUnslopPrimitives';
import { KodaAnimated } from './KodaAnimated';
import { ReelSection } from './MotionPrimitives';
import {
  SketchKeyTag,
  SketchNotebookStudio,
  SketchShieldSeal,
  SketchTerminalCard,
  SketchVaultPadlock,
} from './SketchDoodles';

type TunnelId = 'wireguard' | 'warp' | 'tor' | 'socks5';
type PermissionModeId = 'ask-all' | 'ask-necessary' | 'autopilot';

interface TunnelSpec {
  id: TunnelId;
  label: string;
  mode: string;
  highlight: string;
  summary: string;
  mechanism: string;
  isolation: string;
  failSafe: string;
  hops: [string, string, string, string];
}

const TUNNELS: TunnelSpec[] = [
  {
    id: 'wireguard',
    label: 'WireGuard',
    mode: 'Native config',
    highlight: 'Separate encrypted routes for Work and Personal profiles',
    summary:
      'Import standard WireGuard configs and bind tunnels per workspace—never altering system-wide routing.',
    mechanism: 'Per-Workspace Tunnel',
    isolation: 'Separate cookies & sockets',
    failSafe: 'Kill switch pauses traffic on drop',
    hops: ['Active tab', 'Workspace', 'WireGuard', 'Peer exit'],
  },
  {
    id: 'warp',
    label: 'Cloudflare WARP',
    mode: 'Built-in X25519',
    highlight: 'One-click encrypted browsing without external apps',
    summary:
      'Built directly inside the browser so each workspace connects cleanly without extra desktop software.',
    mechanism: 'Native Key Exchange',
    isolation: 'Dedicated WARP space',
    failSafe: 'Leak check + kill switch armed',
    hops: ['Active tab', 'Workspace', 'WARP', 'Edge exit'],
  },
  {
    id: 'tor',
    label: 'Tor network',
    mode: '.onion + rotate',
    highlight: 'Rotate exit circuits on demand without closing tabs',
    summary:
      'Route sensitive research through Tor with .onion site discovery and one-click new circuit identity.',
    mechanism: 'Onion Circuit Guard',
    isolation: 'Hardened WebRTC block',
    failSafe: 'Traffic halts if circuit closes',
    hops: ['Active tab', 'Tor space', 'Tor guard', '.onion exit'],
  },
  {
    id: 'socks5',
    label: 'SOCKS5 proxy',
    mode: 'Custom egress',
    highlight: 'Staging tunnels and everyday browsing side by side',
    summary:
      'Point any single workspace to an SSH tunnel or staging proxy while keeping HTTPS-Only and DNS guard active.',
    mechanism: 'Workspace Proxy Rule',
    isolation: 'Scoped strictly per space',
    failSafe: 'Strict leak check verification',
    hops: ['Active tab', 'Dev space', 'SOCKS5', 'Custom host'],
  },
];

const PROTECTION_LAYERS = [
  {
    index: '01',
    title: 'Kill switch',
    detail: 'Stops tab traffic if a workspace VPN drops',
  },
  {
    index: '02',
    title: 'WebRTC leak guard',
    detail: 'Hides your LAN and real IP from trackers',
  },
  {
    index: '03',
    title: 'HTTPS-Only mode',
    detail: 'Upgrades plaintext pages and warns safely',
  },
  {
    index: '04',
    title: 'Fingerprint shield',
    detail: 'Reduces canvas and browser tracking',
  },
  {
    index: '05',
    title: 'Ghostery blocker',
    detail: 'Blocks ads and trackers with a live log',
  },
];

interface PermissionMode {
  id: PermissionModeId;
  label: string;
  headline: string;
  detail: string;
  behavior: string[];
}

const PERMISSION_MODES: PermissionMode[] = [
  {
    id: 'ask-all',
    label: 'Ask before action',
    headline: 'Approve every click or form change first',
    detail:
      'Best for banking, admin panels, and sensitive accounts where you want final say before anything submits.',
    behavior: [
      'Dry-runs scripts to inspect side effects before executing',
      'Checks form destinations before any submission runs',
      'Redacts secrets automatically from logs and snapshots',
    ],
  },
  {
    id: 'ask-necessary',
    label: 'Ask necessary',
    headline: 'Smart pace with automatic safety pauses',
    detail:
      'Browses and reads smoothly, while pausing right before logins, checkouts, or blocked Keep-Out sites.',
    behavior: [
      'Blocks private network and local cloud metadata probes',
      'Pauses cleanly on logins, MFA prompts, and captchas',
      'Enforces your personal Keep-Out domain blocklist',
    ],
  },
  {
    id: 'autopilot',
    label: 'Autopilot',
    headline: 'Multi-tab research with regular checkpoints',
    detail:
      'Ideal for parallel reading across open tabs—with automatic checkpoints every 5 minutes.',
    behavior: [
      'Runs scripts inside an isolated sandbox with eval disabled',
      'Works across up to 4 background research tabs at once',
      'Still halts for human sign-in, payment, and downloads',
    ],
  },
];

const SECURITY_PILLARS = [
  {
    index: '01',
    title: 'Pre-flight Trust Gate',
    summary:
      'Probes actions safely before mutating a page and masks secrets before logs leave a tab.',
    source: 'Dry-run verification',
    metric: 'Pre-flight check',
  },
  {
    index: '02',
    title: 'Private Network Firewall',
    summary:
      'Blocks localhost, local LAN ranges, and internal metadata URLs across browsing and AI search.',
    source: 'SSRF & Keep-Out Guard',
    metric: '6 blocked ranges',
  },
  {
    index: '03',
    title: 'Challenge Handoff Canvas',
    summary:
      'Detects Turnstile, reCAPTCHA, and MFA gates—pausing cleanly so you can solve them live.',
    source: 'Live Human Takeover',
    metric: 'Zero blind retries',
  },
  {
    index: '04',
    title: 'Download Quarantine',
    summary:
      'Checks downloaded files up to 50 MiB with SHA-256 verification and OS safety stamping.',
    source: 'Safe File Guard',
    metric: '50 MiB cap',
  },
];

const FORMULA_HIGHLIGHTS = [
  'SUM',
  'AVERAGE',
  'MIN',
  'MAX',
  'COUNT',
  'COUNTA',
  'ROUND',
  'ABS',
  'IF',
  'CONCAT',
];

function PrivacyNetworkSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [tunnelId, setTunnelId] = useState<TunnelId>('wireguard');
  const activeTunnel = TUNNELS.find((t) => t.id === tunnelId) ?? TUNNELS[0];

  useGsapSectionMotion(sectionRef, []);

  return (
    <ReelSection id="privacy-network">
      <section
        ref={sectionRef}
        className="relative py-16 sm:py-28 band-quotient-cream transition-colors duration-300"
      >

        <div className="max-w-[1160px] mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-12 items-end pb-8 sm:pb-12">
            <BlurFade className="lg:col-span-7">
              <p className="font-arch font-bold text-[12.5px] uppercase tracking-[0.06em] text-[#31231D]/70 dark:text-[#FAF5EE]/70 mb-3 tabular-nums">
                03. Network &amp; Shield
              </p>
              <h2
                className="font-display font-semibold tracking-[-0.03em] leading-[1.06] text-[#31231D] dark:text-[#FAF5EE]"
                style={{ fontSize: 'clamp(1.9rem, 3.8vw, 3.1rem)' }}
              >
                Per-workspace VPN, Tor, and fail-closed routing
              </h2>
            </BlurFade>
            <BlurFade delay={0.05} className="lg:col-span-5 flex items-end justify-between gap-3 sm:gap-4">
              <p className="text-[14.5px] sm:text-[15.5px] leading-[1.58] text-[#31231D]/70 dark:text-[#FAF5EE]/70 max-w-[36ch] pb-1 sm:pb-2">
                Bind encrypted tunnels directly to individual workspaces without OS proxy clutter.
              </p>
              <div className="w-20 h-20 sm:w-28 sm:h-28 md:w-32 md:h-32 shrink-0 -mb-3 sm:-mb-6">
                <KodaAnimated
                  activity="shield"
                  pose="full"
                  ariaLabel="Koda raising open palm in a shield protection pose"
                  className="w-full h-full"
                />
              </div>
            </BlurFade>
          </div>

          <div
            data-gsap-rule
            aria-hidden="true"
            className="h-px w-full bg-[var(--band-rule)]"
          />

          <div className="mt-8 sm:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 items-stretch">
            {/* 2x2 crisp mobile tunnel grid -> 1-column vertical list on lg desktop */}
            <div className="lg:col-span-4 grid grid-cols-2 lg:flex lg:flex-col gap-2 lg:gap-0 lg:divide-y divide-[var(--band-rule)] lg:border-y border-[var(--band-rule)]">
              {TUNNELS.map((tunnel) => {
                const active = tunnel.id === tunnelId;
                return (
                  <button
                    key={tunnel.id}
                    type="button"
                    onClick={() => setTunnelId(tunnel.id)}
                    className={`group text-left min-h-[56px] py-3 sm:py-4 px-3.5 sm:px-4 rounded-[3px] lg:rounded-none border lg:border-0 border-[var(--band-rule)] flex items-center justify-between gap-2 sm:gap-4 transition-colors duration-150 cursor-pointer active:scale-[0.99] ${
                      active
                        ? 'bg-[#2D201A] text-[#FBF4EA] dark:bg-[#FAF4EB] dark:text-[#130F0C]'
                        : 'bg-[#FFFCF5]/75 dark:bg-[#FAF4EB]/[0.03] lg:bg-transparent text-[#2D201A] dark:text-[#FAF4EB] hover:bg-[#2D201A]/[0.05] dark:hover:bg-[#FAF4EB]/[0.05]'
                    }`}
                  >
                    <div className="min-w-0">
                      <span className="font-display text-[15px] sm:text-[18px] font-medium tracking-[-0.015em] block truncate">
                        {tunnel.label}
                      </span>
                      <span className="text-[11px] sm:text-[12px] opacity-65 block truncate">{tunnel.mode}</span>
                    </div>
                    <ArrowUpRight
                      strokeWidth={1.5}
                      className={`w-4 h-4 shrink-0 transition-transform duration-150 ${
                        active
                          ? 'opacity-100'
                          : 'opacity-40 group-hover:translate-x-0.5 group-hover:-translate-y-0.5'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* MagicCard + Sketch Route Diagram */}
            <div className="lg:col-span-8">
              <MagicCard className="h-full rounded-[4px] sketch-paper-card">
                <HairlineBeam radiusClass="rounded-[4px]" />
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTunnel.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22, ease: UNSLOP_CURVE }}
                    className="h-full p-4.5 sm:p-8 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-4 pb-3.5 sm:pb-4 border-b border-[var(--band-rule)]">
                        <span className="inline-flex items-center gap-2 text-[12.5px] sm:text-[13px] text-[#31231D]/70 dark:text-[#FAF5EE]/70">
                          <Wifi className="w-4 h-4 text-[#10762D] dark:text-[#58B978]" strokeWidth={1.7} />
                          <span>{activeTunnel.label}</span>
                          <span aria-hidden="true">·</span>
                          <span>{activeTunnel.mode}</span>
                        </span>
                        <span className="font-arch font-semibold text-[11.5px] sm:text-[12px] text-[#31231D]/65 dark:text-[#FAF5EE]/65">
                          {activeTunnel.mechanism}
                        </span>
                      </div>

                      <h3 className="mt-4 sm:mt-6 font-display text-[20px] sm:text-[25px] font-semibold leading-[1.2] tracking-[-0.02em] text-[#31231D] dark:text-[#FAF5EE]">
                        {activeTunnel.highlight}
                      </h3>

                      <p className="mt-2.5 sm:mt-3 text-[14px] sm:text-[15.5px] leading-[1.58] text-[#31231D]/72 dark:text-[#FAF5EE]/72 max-w-[56ch]">
                        {activeTunnel.summary}
                      </p>

                      {/* GSAP timeline packet route diagram */}
                      <div className="mt-5 sm:mt-6 pt-3 sm:pt-4 border-t border-[var(--band-rule)]">
                        <TunnelRouteDiagram
                          tunnelKey={activeTunnel.id}
                          hops={activeTunnel.hops}
                          failSafeLabel={`On disconnect: ${activeTunnel.failSafe}`}
                        />
                      </div>
                    </div>

                    <div className="mt-5 sm:mt-6 pt-3.5 sm:pt-4 border-t border-[var(--band-rule)] flex flex-wrap items-center justify-between gap-2 sm:gap-4 text-[12.5px] sm:text-[13px]">
                      <span className="text-[#31231D]/58 dark:text-[#FAF5EE]/58">
                        Partition scope
                      </span>
                      <span className="font-medium text-[#31231D] dark:text-[#FAF5EE]">
                        {activeTunnel.isolation}
                      </span>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </MagicCard>
            </div>
          </div>

          {/* 5 protection layers with GSAP ScrollTrigger stagger */}
          <div
            data-gsap-stagger
            className="mt-9 sm:mt-12 pt-7 sm:pt-8 border-t border-[var(--band-rule)] grid grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-6"
          >
            {PROTECTION_LAYERS.map((layer) => (
              <div key={layer.title} data-gsap-item className="last:col-span-2 lg:last:col-span-1">
                <span className="font-arch font-bold text-[12px] text-[#10762D] dark:text-[#58B978] tabular-nums">
                  {layer.index}
                </span>
                <h3 className="mt-1.5 sm:mt-2 text-[15.5px] sm:text-[16.5px] font-display font-semibold text-[#31231D] dark:text-[#FAF5EE]">
                  {layer.title}
                </h3>
                <p className="mt-1 sm:mt-1.5 text-[12.5px] sm:text-[13.5px] leading-[1.52] text-[#31231D]/68 dark:text-[#FAF5EE]/68">
                  {layer.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </ReelSection>
  );
}

function TrustGateSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [permId, setPermId] = useState<PermissionModeId>('ask-necessary');
  const activePerm = PERMISSION_MODES.find((p) => p.id === permId) ?? PERMISSION_MODES[1];

  useGsapSectionMotion(sectionRef, []);

  return (
    <ReelSection id="security">
      <section
        ref={sectionRef}
        className="relative py-16 sm:py-28 band-quotient-sand transition-colors duration-300"
      >

        <div className="max-w-[1160px] mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-12 items-end pb-8 sm:pb-12">
            <BlurFade className="lg:col-span-7">
              <div className="flex items-center gap-3 mb-3">
                <p className="text-[12.5px] font-arch font-bold uppercase tracking-[0.06em] text-[#2D201A]/75 dark:text-[#FAF4EB]/75 tabular-nums">
                  04 · Trust Gate &amp; Handoff
                </p>
                <SketchShieldSeal className="w-8 h-8" />
                <SketchTerminalCard className="hidden sm:block w-10 h-8 -rotate-3" />
              </div>
              <h2
                className="font-display font-semibold tracking-[-0.03em] leading-[1.06] text-[#2D201A] dark:text-[#FAF4EB]"
                style={{ fontSize: 'clamp(1.9rem, 3.8vw, 3.1rem)' }}
              >
                Safe automation you can interrupt anytime
              </h2>
            </BlurFade>
            <BlurFade delay={0.05} className="lg:col-span-5 flex items-end justify-between gap-3 sm:gap-4">
              <p className="text-[14.5px] sm:text-[15.5px] leading-[1.58] text-[#2D201A]/72 dark:text-[#FAF4EB]/72 max-w-[36ch] pb-1 sm:pb-2">
                Every action clears pre-flight checks, network rules, and human approval prompts before anything changes.
              </p>
              <div className="w-20 h-20 sm:w-28 sm:h-28 md:w-32 md:h-32 shrink-0 -mb-3 sm:-mb-6">
                <KodaAnimated
                  activity="confident"
                  pose="full"
                  ariaLabel="Koda standing confidently with hand on waist and left foot extended"
                  className="w-full h-full"
                />
              </div>
            </BlurFade>
          </div>

          <div
            data-gsap-rule
            aria-hidden="true"
            className="h-px w-full bg-[var(--band-rule)]"
          />

          {/* Compact single-surface permission mode switcher */}
          <div className="mt-8 sm:mt-12 rounded-[4px] sketch-paper-card overflow-hidden">
            <div className="p-3 sm:p-4 border-b border-[var(--band-rule)] flex flex-col sm:flex-row sm:flex-wrap items-start sm:items-center justify-between gap-2.5 sm:gap-4">
              <div className="w-full sm:w-auto grid grid-cols-3 sm:flex items-center gap-1 p-1 rounded-[2px] bg-[#E8D8C6]/80 dark:bg-[#2A201B]">
                {PERMISSION_MODES.map((mode) => {
                  const active = mode.id === permId;
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => setPermId(mode.id)}
                      className={`relative z-10 min-h-[44px] sm:min-h-0 sm:h-9 px-2 sm:px-4 py-1.5 sm:py-0 rounded-[2px] text-[11.5px] sm:text-[13px] font-medium leading-tight sm:whitespace-nowrap text-center shrink-0 transition-colors duration-150 cursor-pointer ${
                        active
                          ? 'text-[#FBF4EA] dark:text-[#130F0C]'
                          : 'text-[#2D201A]/75 dark:text-[#FAF4EB]/75 hover:text-[#2D201A] dark:hover:text-[#FAF4EB]'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="unslop-trust-mode"
                          transition={{ duration: 0.24, ease: UNSLOP_CURVE }}
                          className="absolute inset-0 rounded-[2px] bg-[#3550DA] dark:bg-[#5B76F7] -z-10"
                        />
                      )}
                      <span>{mode.label}</span>
                    </button>
                  );
                })}
              </div>

              <span className="text-[11.5px] sm:text-[12px] text-[#31231D]/58 dark:text-[#FAF5EE]/58 tabular-nums px-1 sm:px-0 sm:pr-2">
                <NumberTicker value={3} /> permission presets
              </span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activePerm.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: UNSLOP_CURVE }}
                className="p-4.5 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start"
              >
                <div className="lg:col-span-6">
                  <div className="inline-flex items-center gap-2 text-[13px] text-[#10762D] dark:text-[#58B978]">
                    <ShieldCheck className="w-4 h-4" strokeWidth={1.7} />
                    <span>{activePerm.label}</span>
                  </div>
                  <h3 className="mt-2.5 sm:mt-3 font-display text-[20px] sm:text-[25px] font-semibold leading-[1.2] tracking-[-0.02em] text-[#31231D] dark:text-[#FAF5EE]">
                    {activePerm.headline}
                  </h3>
                  <p className="mt-2.5 sm:mt-3 text-[14.5px] sm:text-[15.5px] leading-[1.58] text-[#31231D]/70 dark:text-[#FAF5EE]/70 max-w-[48ch]">
                    {activePerm.detail}
                  </p>
                </div>

                <div className="lg:col-span-6 divide-y divide-[var(--band-rule)] border-y border-[var(--band-rule)]">
                  {activePerm.behavior.map((line, i) => (
                    <motion.div
                      key={`${activePerm.id}-${i}`}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.28,
                        delay: i * 0.045,
                        ease: UNSLOP_CURVE,
                      }}
                      className="py-3 sm:py-3.5 flex items-baseline gap-3 sm:gap-4 text-[13.5px] sm:text-[14.5px]"
                    >
                      <span className="font-arch font-bold text-[12px] text-[#F27141] tabular-nums shrink-0">
                        0{i + 1}
                      </span>
                      <span className="text-[#31231D]/88 dark:text-[#FAF5EE]/88">{line}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* 4 hardened subsystems */}
          <div
            data-gsap-stagger
            className="mt-6 sm:mt-8 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6"
          >
            {SECURITY_PILLARS.map((pillar) => (
              <div key={pillar.title} data-gsap-item>
                <MagicCard className="h-full rounded-[4px] sketch-paper-card">
                  <article className="h-full p-5 sm:p-8 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-4 text-[12px] text-[#2D201A]/62 dark:text-[#FAF4EB]/62">
                        <span className="font-arch font-bold tabular-nums text-[#3550DA] dark:text-[#7C92FF]">{pillar.index}</span>
                        <span className="font-arch font-semibold">{pillar.metric}</span>
                      </div>
                      <h3 className="mt-3 sm:mt-4 font-display text-[19.5px] sm:text-[21.5px] font-semibold tracking-[-0.02em] text-[#2D201A] dark:text-[#FAF4EB]">
                        {pillar.title}
                      </h3>
                      <p className="mt-2 text-[14px] sm:text-[15px] leading-[1.58] text-[#2D201A]/72 dark:text-[#FAF4EB]/72">
                        {pillar.summary}
                      </p>
                    </div>
                    <p className="mt-5 sm:mt-6 pt-3.5 sm:pt-4 border-t border-[var(--band-rule)] font-arch font-semibold text-[12px] text-[#2D201A]/65 dark:text-[#FAF4EB]/65">
                      {pillar.source}
                    </p>
                  </article>
                </MagicCard>
              </div>
            ))}
          </div>
        </div>
      </section>
    </ReelSection>
  );
}

function StudioVaultChromeSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  useGsapSectionMotion(sectionRef, []);

  return (
    <ReelSection id="studio">
      <section
        ref={sectionRef}
        className="relative py-16 sm:py-28 band-quotient-cream transition-colors duration-300"
      >
        <div className="max-w-[1160px] mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-12 items-end pb-8 sm:pb-12">
            <BlurFade className="lg:col-span-7">
              <div className="flex items-center gap-3 mb-3">
                <p className="text-[12.5px] font-arch font-bold uppercase tracking-[0.06em] text-[#31231D]/70 dark:text-[#FAF5EE]/70 tabular-nums">
                  05. Studio, Vault &amp; Chrome
                </p>
                <SketchNotebookStudio className="w-9 h-8" />
              </div>
              <h2
                className="font-display font-semibold tracking-[-0.03em] leading-[1.06] text-[#31231D] dark:text-[#FAF5EE]"
                style={{ fontSize: 'clamp(1.9rem, 3.8vw, 3.1rem)' }}
              >
                One browser that replaces five side tools
              </h2>
            </BlurFade>
            <BlurFade delay={0.05} className="lg:col-span-5 flex items-end justify-between gap-4">
              <p className="text-[14.5px] sm:text-[15.5px] leading-[1.58] text-[#31231D]/70 dark:text-[#FAF5EE]/70 max-w-[44ch]">
                Create spreadsheets, edit PDFs offline, store 2FA codes, and search history from one desktop app.
              </p>
              <div className="hidden sm:flex items-end gap-1.5 shrink-0">
                <SketchVaultPadlock className="w-12 h-12 -rotate-3" />
                <SketchKeyTag className="w-13 h-13 rotate-3" />
              </div>
            </BlurFade>
          </div>

          <div
            data-gsap-rule
            aria-hidden="true"
            className="h-px w-full bg-[var(--band-rule)]"
          />

          {/* Asymmetric Bento Grid */}
          <div
            data-gsap-stagger
            className="mt-8 sm:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6"
          >
            {/* Primary Wide Feature (7 cols): Office & PDF Studio */}
            <div data-gsap-item className="lg:col-span-7">
              <MagicCard className="h-full rounded-[4px] sketch-paper-card">
                <article className="h-full p-5 sm:p-8 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <FileSpreadsheet className="w-4 h-4 text-[#445BD1] dark:text-[#7C92FF]" strokeWidth={1.7} />
                      <span className="font-arch font-semibold text-[12px] text-[#31231D]/62 dark:text-[#FAF5EE]/62 tabular-nums">
                        6 formats · offline PDF
                      </span>
                    </div>
                    <h3 className="mt-3.5 sm:mt-4 font-display text-[21px] sm:text-[23px] font-semibold tracking-[-0.02em] text-[#31231D] dark:text-[#FAF5EE]">
                      Office and PDF studio
                    </h3>
                    <p className="mt-2 sm:mt-2.5 text-[14.5px] sm:text-[15.5px] leading-[1.58] text-[#31231D]/72 dark:text-[#FAF5EE]/72 max-w-[52ch]">
                      Edit Markdown, CSV, Word, Slides, and spreadsheets with safe built-in formulas—plus offline PDF merge, split, rotate, and notes.
                    </p>
                  </div>

                  <div className="mt-6 sm:mt-8 pt-4 border-t border-[var(--band-rule)] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                    <div>
                      <div className="flex items-baseline gap-4 mb-2">
                        <span className="text-[12px] font-medium text-[#31231D]/62 dark:text-[#FAF5EE]/62">
                          Built-in spreadsheet formulas
                        </span>
                        <span className="font-arch font-bold text-[12px] text-[#31231D]/68 dark:text-[#FAF5EE]/68 tabular-nums">
                          <NumberTicker value={FORMULA_HIGHLIGHTS.length} /> functions
                        </span>
                      </div>
                      <p className="font-arch font-semibold text-[12.5px] sm:text-[13px] leading-[1.75] sm:leading-[1.8] text-[#31231D]/86 dark:text-[#FAF5EE]/86 max-w-[38ch]">
                        {FORMULA_HIGHLIGHTS.join(' · ')}
                      </p>
                    </div>
                    <div className="w-20 h-20 sm:w-28 sm:h-28 shrink-0 self-end sm:self-auto -mb-2 -mr-1 sm:-mr-2">
                      <KodaAnimated
                        activity="typing"
                        pose="full"
                        ariaLabel="Koda typing on keyboard inside Document Studio"
                        className="w-full h-full"
                      />
                    </div>
                  </div>
                </article>
              </MagicCard>
            </div>

            {/* Secondary Narrow Feature (5 cols): Encrypted Vault & TOTP */}
            <div data-gsap-item className="lg:col-span-5">
              <MagicCard className="h-full rounded-[4px] sketch-paper-card">
                <article className="h-full p-5 sm:p-8 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <KeyRound className="w-4 h-4 text-[#F27141]" strokeWidth={1.7} />
                      <span className="font-arch font-bold text-[12px] text-[#31231D]/65 dark:text-[#FAF5EE]/65 tabular-nums">
                        <NumberTicker value={256} suffix="-bit" />
                      </span>
                    </div>
                    <h3 className="mt-3.5 sm:mt-4 font-display text-[21px] sm:text-[23px] font-semibold tracking-[-0.02em] text-[#31231D] dark:text-[#FAF5EE]">
                      Encrypted vault and 2FA
                    </h3>
                    <p className="mt-2 sm:mt-2.5 text-[14.5px] sm:text-[15.5px] leading-[1.58] text-[#31231D]/72 dark:text-[#FAF5EE]/72">
                      Local password encryption with health checks, built-in 2FA codes, and one-click CSV import from Chrome or Edge.
                    </p>
                  </div>

                  <div className="mt-6 sm:mt-8 pt-4 border-t border-[var(--band-rule)] space-y-2 text-[13px] tabular-nums">
                    <div className="flex items-center justify-between">
                      <span className="text-[#31231D]/58 dark:text-[#FAF5EE]/58">Cipher</span>
                      <span className="font-arch font-bold text-[#31231D]/92 dark:text-[#FAF5EE]/92">AES-256-GCM</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[#31231D]/58 dark:text-[#FAF5EE]/58">Authenticator</span>
                      <span className="font-arch font-bold text-[#31231D]/92 dark:text-[#FAF5EE]/92">Built-in 2FA</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[#31231D]/58 dark:text-[#FAF5EE]/58">Account switch</span>
                      <span className="font-arch font-bold text-[#31231D]/92 dark:text-[#FAF5EE]/92">Multi-Google</span>
                    </div>
                  </div>
                </article>
              </MagicCard>
            </div>

            {/* Full-Width Horizontal Strip (12 cols): Floating Notch Chrome & Media Hub */}
            <div data-gsap-item className="lg:col-span-12">
              <MagicCard className="rounded-[4px] sketch-paper-card">
                <article className="p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-12 items-center">
                  <div className="lg:col-span-6">
                    <div className="flex items-center gap-2 text-[13px] font-medium text-[#31231D]/65 dark:text-[#FAF5EE]/65">
                      <MonitorPlay className="w-4 h-4 text-[#EE80B7]" strokeWidth={1.7} />
                      <span>Workspace chrome and media</span>
                    </div>
                    <h3 className="mt-2.5 sm:mt-3 font-display text-[21px] sm:text-[23px] font-semibold tracking-[-0.02em] text-[#31231D] dark:text-[#FAF5EE]">
                      Floating notch overlays and instant search
                    </h3>
                    <p className="mt-2 sm:mt-2.5 text-[14.5px] sm:text-[15.5px] leading-[1.58] text-[#31231D]/72 dark:text-[#FAF5EE]/72 max-w-[50ch]">
                      Keep the top bar tucked away, tile split panes cleanly, preview links with Link Peek, and control audio per tab.
                    </p>
                  </div>

                  <div className="lg:col-span-6 grid grid-cols-1 min-[420px]:grid-cols-3 gap-4 sm:gap-6 pt-4 lg:pt-0 border-t lg:border-t-0 lg:pl-8 lg:border-l border-[var(--band-rule)]">
                    <div>
                      <p className="text-[12px] text-[#31231D]/58 dark:text-[#FAF5EE]/58 font-medium">
                        History engine
                      </p>
                      <p className="mt-1 font-arch text-[14px] sm:text-[14.5px] font-bold text-[#31231D] dark:text-[#FAF5EE]">
                        Full-Text Local
                      </p>
                    </div>
                    <div>
                      <p className="text-[12px] text-[#31231D]/58 dark:text-[#FAF5EE]/58 font-medium">
                        Video and audio
                      </p>
                      <p className="mt-1 font-arch text-[14px] sm:text-[14.5px] font-bold text-[#31231D] dark:text-[#FAF5EE]">
                        Auto-PiP · Per-tab vol
                      </p>
                    </div>
                    <div>
                      <p className="text-[12px] text-[#31231D]/58 dark:text-[#FAF5EE]/58 font-medium">
                        Media bridge
                      </p>
                      <p className="mt-1 font-arch text-[14px] sm:text-[14.5px] font-bold text-[#31231D] dark:text-[#FAF5EE]">
                        Spotify · SMTC
                      </p>
                    </div>
                  </div>
                </article>
              </MagicCard>
            </div>
          </div>
        </div>
      </section>
    </ReelSection>
  );
}

export function VizzardDeepDiveSections() {
  return (
    <>
      <PrivacyNetworkSection />
      <TrustGateSection />
      <StudioVaultChromeSection />
    </>
  );
}
