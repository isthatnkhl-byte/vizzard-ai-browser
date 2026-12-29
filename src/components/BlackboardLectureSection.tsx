import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { KodaAnimated } from './KodaAnimated';
import { UNSLOP_CURVE } from './MagicUnslopPrimitives';

interface BlackboardLectureSectionProps {
  isDark: boolean;
  heroUnlocked: boolean;
  scrollPaused: boolean;
  onLockChange: (locked: boolean, targetY: number | null) => void;
}

interface ChapterSpec {
  id: string;
  index: string;
  navLabel: string;
  title: string;
  modulePath: string;
  narration: string;
  kodaPose: 'teaching_right' | 'teaching_left';
  /** Normalized horizontal anchor (0 = left edge, 1 = right edge) along the chalk rail */
  kodaRailPos: number;
  side: 'left' | 'right';
  points: readonly { label: string; detail: string }[];
  diagramKind:
    | 'tools'
    | 'mcp'
    | 'vpn'
    | 'tab_split'
    | 'headless'
    | 'agentic'
    | 'subagents';
}

interface BoardPalette {
  ink: string;
  inkMuted: string;
  inkSoft: string;
  hairline: string;
  surface: string;
  surfaceSoft: string;
  accent: string;
  accentFill: string;
  markerSub: string;
  gridLine: string;
  gridOpacity: string;
}

const DARK_BOARD_PALETTE: BoardPalette = {
  ink: '#F2EFE9',
  inkMuted: 'rgba(242, 239, 233, 0.56)',
  inkSoft: 'rgba(242, 239, 233, 0.82)',
  hairline: 'rgba(242, 239, 233, 0.14)',
  surface: 'rgba(242, 239, 233, 0.045)',
  surfaceSoft: 'rgba(255, 255, 255, 0.02)',
  accent: '#E2C792',
  accentFill: 'rgba(226, 199, 146, 0.085)',
  markerSub: '#E2C792',
  gridLine: 'rgba(242, 239, 233, 0.45)',
  gridOpacity: 'opacity-[0.04]',
};

const LIGHT_WHITEBOARD_PALETTE: BoardPalette = {
  ink: '#241B16',
  inkMuted: 'rgba(36, 27, 22, 0.62)',
  inkSoft: 'rgba(36, 27, 22, 0.84)',
  hairline: 'rgba(36, 27, 22, 0.14)',
  surface: 'rgba(36, 27, 22, 0.032)',
  surfaceSoft: 'rgba(255, 253, 249, 0.85)',
  accent: '#3550DA',
  accentFill: 'rgba(53, 80, 218, 0.075)',
  markerSub: '#D95424',
  gridLine: 'rgba(53, 80, 218, 0.24)',
  gridOpacity: 'opacity-[0.045]',
};

const CHAPTERS: readonly ChapterSpec[] = [
  {
    id: 'tools',
    index: '01',
    navLabel: 'Tools',
    title: '37+ structured browser tools & sandboxed tab_run VM',
    modulePath: 'electron/main/agent/toolExecutor.ts · pageDiff.ts',
    narration:
      'I never guess pixels blind. Vizzard wires 37+ structured tools straight into Chromium—plus a locked tab_run VM that chains up to 20 actions in one turn.',
    kodaPose: 'teaching_right',
    kodaRailPos: 0.01,
    side: 'left',
    points: [
      {
        label: 'tab_read & tab_diff',
        detail: 'CDP accessibility refs paired with bounded Uint32Array LCS incremental diffs',
      },
      {
        label: 'tab_run VM',
        detail: 'Locked Node VM with eval and WASM disabled for multi-step batching',
      },
      {
        label: 'Document studios',
        detail: 'Native .docx, .pptx, zero-eval .xlsx formulas, and offline PDF tooling',
      },
    ],
    diagramKind: 'tools',
  },
  {
    id: 'mcp',
    index: '02',
    navLabel: 'MCP',
    title: 'Loopback MCP server & native W3C WebMCP',
    modulePath: 'electron/main/mcp/browserControlServer.ts · webMcp.ts',
    narration:
      'Claude Code or Cursor can drive your open tabs directly through a loopback-only 127.0.0.1 MCP server with memory-only Bearer tokens.',
    kodaPose: 'teaching_left',
    kodaRailPos: 0.99,
    side: 'right',
    points: [
      {
        label: '127.0.0.1 ephemeral',
        detail: 'Rejects browser Origin and public Host headers; scoped to one workspace',
      },
      {
        label: 'Read vs drive',
        detail: 'Read-only tab inspection by default with explicit opt-in for Drive actions',
      },
      {
        label: 'WebMCP runtime',
        detail: 'Exposes document.modelContext and declarative <form toolname> across iframes',
      },
    ],
    diagramKind: 'mcp',
  },
  {
    id: 'vpn',
    index: '03',
    navLabel: 'VPN',
    title: 'Per-workspace WireGuard, Cloudflare WARP & Tor',
    modulePath: 'electron/main/network/vpnManager.ts · leakGuard.ts',
    narration:
      'Each workspace session runs its own encrypted tunnel—route Research through Cloudflare WARP, Ops via WireGuard, or deep lookup over bundled Tor.',
    kodaPose: 'teaching_right',
    kodaRailPos: 0.03,
    side: 'left',
    points: [
      {
        label: 'Zero-daemon WARP',
        detail: 'Registers anonymous X25519 keys straight to Cloudflare without external apps',
      },
      {
        label: 'Tor & WireGuard',
        detail: 'Bundled lyrebird transport, SIGNAL NEWNYM rotation, and native .conf tunnels',
      },
      {
        label: 'Fail-closed guard',
        detail: 'KillSwitchRegistry, strict WebRTC leak block, and FingerprintShield',
      },
    ],
    diagramKind: 'vpn',
  },
  {
    id: 'tab_split',
    index: '04',
    navLabel: 'Split tabs',
    title: 'Keep 3 to 4 grouped live tabs on one page',
    modulePath: 'electron/main/browser/tabManager.ts · shared/types.ts',
    narration:
      'Stop flipping tabs every five seconds. Vizzard splits 2, 3, or 4 live Chromium views onto one viewport stage—like grid-2x2 or focus-left—with saved ratios.',
    kodaPose: 'teaching_left',
    kodaRailPos: 0.96,
    side: 'right',
    points: [
      {
        label: 'TabGroupRecord',
        detail: 'Mounts multiple live WebContentsViews side-by-side inside a single stage',
      },
      {
        label: 'Layout presets',
        detail: 'auto, columns, rows, grid-2x2, focus-left, focus-right, and focus-top',
      },
      {
        label: 'Persistent geometry',
        detail: 'Custom column and row split ratios save cleanly inside SQLite WAL',
      },
    ],
    diagramKind: 'tab_split',
  },
  {
    id: 'headless',
    index: '05',
    navLabel: 'Headless',
    title: 'Unthrottled headless tabs down-clocked to 4 Hz',
    modulePath: 'electron/main/browser/tabManager.ts · aiLoop.ts',
    narration:
      'Hidden tabs stay wide awake for automation. Vizzard keeps backgroundThrottling disabled while dropping off-screen paint from 90 Hz down to 4 Hz.',
    kodaPose: 'teaching_right',
    kodaRailPos: 0.01,
    side: 'left',
    points: [
      {
        label: 'backgroundThrottling: false',
        detail: 'JavaScript timers, fetches, and Web Audio never stall off-screen',
      },
      {
        label: '4 Hz compositing',
        detail: 'syncAgentRenderingMode saves GPU overhead during headless work',
      },
      {
        label: 'Smart hibernation',
        detail: 'Sleeps idle background tabs while honoring neverSleepHosts allowlists',
      },
    ],
    diagramKind: 'headless',
  },
  {
    id: 'agentic',
    index: '06',
    navLabel: 'Agentic',
    title: 'Agentic browsing with pre-flight probes & handoff',
    modulePath: 'electron/main/agent/aiLoop.ts · ssrfGuard.ts · challengeDetector.ts',
    narration:
      'Every DOM action passes CDP side-effect probes and DNS SSRF filtering before executing—and when a CAPTCHA or 2FA wall appears, you take over live.',
    kodaPose: 'teaching_left',
    kodaRailPos: 0.98,
    side: 'right',
    points: [
      {
        label: 'Anti-TOCTOU probes',
        detail: 'Pre-flight CDP throwOnSideEffect checks and ancestor form mutation gates',
      },
      {
        label: 'DNS-time SSRF guard',
        detail: 'Blocks localhost, RFC1918 LAN, link-local metadata, and IPv6 NAT64',
      },
      {
        label: 'BrowserHandoff',
        detail: 'Interactive takeover canvas for Turnstile, reCAPTCHA, and 10-minute RAM vault',
      },
    ],
    diagramKind: 'agentic',
  },
  {
    id: 'subagents',
    index: '07',
    navLabel: 'Subagents',
    title: 'Parallel subagents across 4 isolated worker tabs',
    modulePath: 'electron/main/agent/toolExecutor.ts · delegate_subagents',
    narration:
      'When research spans multiple sites, delegate_subagents launches 1 to 4 concurrent workers—each locked to its own tab—then returns a merged summary.',
    kodaPose: 'teaching_right',
    kodaRailPos: 0.02,
    side: 'left',
    points: [
      {
        label: '1–4 concurrent workers',
        detail: 'Runs parallel or sequential with dedicated per-worker tabId ownership locks',
      },
      {
        label: 'Scoped guardrails',
        detail: 'Per-worker readOnly mode and bounded maxSteps from 4 through 20',
      },
      {
        label: 'Live task tree',
        detail: 'Streams background tab thumbnails with optional closeTabsOnComplete',
      },
    ],
    diagramKind: 'subagents',
  },
];

/**
 * Architectural schematic adapting between Dark Blackboard chalk/brass
 * and Light Whiteboard dry-erase Cobalt & Tangerine ink.
 */
function ArchitectureDiagram({
  kind,
  palette,
}: {
  kind: ChapterSpec['diagramKind'];
  palette: BoardPalette;
}) {
  const arch = '"Space Grotesk", "Inter", sans-serif';
  const serif = '"Newsreader", Georgia, serif';
  const chalk = '"Caveat", cursive';
  const {
    ink,
    inkMuted,
    hairline,
    surface,
    surfaceSoft,
    accent,
    accentFill,
    markerSub,
  } = palette;

  if (kind === 'tools') {
    return (
      <svg viewBox="0 0 500 268" className="w-full h-auto select-none" fill="none" role="img" aria-label="Browser tool execution pipeline">
        {/* Node 1 */}
        <rect x="18" y="24" width="134" height="114" rx="5" fill={surface} stroke={hairline} strokeWidth="1" />
        <text x="85" y="54" textAnchor="middle" fill={ink} fontSize="14.5" fontFamily={serif} fontWeight="600">Tab Read</text>
        <text x="85" y="83" textAnchor="middle" fill={inkMuted} fontSize="11.5" fontFamily={arch}>CDP AX snapshot</text>
        <text x="85" y="111" textAnchor="middle" fill={markerSub} fontSize="13.5" fontFamily={chalk}>@ref to DOM node</text>

        {/* Arrow 1 */}
        <line x1="152" y1="81" x2="182" y2="81" stroke={accent} strokeWidth="1.5" />
        <path d="M176 76 L183 81 L176 86" stroke={accent} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />

        {/* Node 2 (Focal) */}
        <rect x="184" y="24" width="134" height="114" rx="5" fill={accentFill} stroke={accent} strokeWidth="1.25" />
        <text x="251" y="54" textAnchor="middle" fill={accent} fontSize="14.5" fontFamily={serif} fontWeight="600">Tab Diff</text>
        <text x="251" y="83" textAnchor="middle" fill={ink} fontSize="11.5" fontFamily={arch}>Uint32Array LCS</text>
        <text x="251" y="111" textAnchor="middle" fill={inkMuted} fontSize="13" fontFamily={chalk}>Incremental delta</text>

        {/* Arrow 2 */}
        <line x1="318" y1="81" x2="348" y2="81" stroke={accent} strokeWidth="1.5" />
        <path d="M342 76 L349 81 L342 86" stroke={accent} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />

        {/* Node 3 */}
        <rect x="350" y="24" width="132" height="114" rx="5" fill={surface} stroke={hairline} strokeWidth="1" />
        <text x="416" y="54" textAnchor="middle" fill={ink} fontSize="14.5" fontFamily={serif} fontWeight="600">Run VM</text>
        <text x="416" y="83" textAnchor="middle" fill={inkMuted} fontSize="11.5" fontFamily={arch}>20 actions per turn</text>
        <text x="416" y="111" textAnchor="middle" fill={markerSub} fontSize="13" fontFamily={chalk}>eval &amp; wasm off</text>

        {/* Vertical stem to Document Studios */}
        <line x1="251" y1="138" x2="251" y2="174" stroke={hairline} strokeWidth="1" strokeDasharray="3 3" />
        <rect x="18" y="174" width="464" height="72" rx="5" fill={surface} stroke={hairline} strokeWidth="1" />
        <text x="42" y="203" fill={ink} fontSize="13.5" fontFamily={serif} fontWeight="600">Integrated file &amp; document studios</text>
        <text x="42" y="227" fill={inkMuted} fontSize="11.5" fontFamily={arch}>Word · Slides · Zero-eval Sheets · Offline PDF engine</text>
      </svg>
    );
  }

  if (kind === 'mcp') {
    return (
      <svg viewBox="0 0 500 268" className="w-full h-auto select-none" fill="none" role="img" aria-label="Loopback MCP and WebMCP architecture">
        <rect x="18" y="28" width="134" height="134" rx="5" fill={surface} stroke={hairline} strokeWidth="1" />
        <text x="85" y="58" textAnchor="middle" fill={ink} fontSize="14" fontFamily={serif} fontWeight="600">External client</text>
        <text x="85" y="85" textAnchor="middle" fill={inkMuted} fontSize="11" fontFamily={arch}>Claude Code · Cursor</text>
        <text x="85" y="110" textAnchor="middle" fill={inkMuted} fontSize="11" fontFamily={arch}>Local CLI agents</text>
        <text x="85" y="138" textAnchor="middle" fill={markerSub} fontSize="13" fontFamily={chalk}>RAM Bearer token</text>

        <line x1="152" y1="84" x2="182" y2="84" stroke={accent} strokeWidth="1.5" />
        <path d="M176 79 L183 84 L176 89" stroke={accent} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="182" y1="108" x2="152" y2="108" stroke={inkMuted} strokeWidth="1" strokeDasharray="3 3" />

        <rect x="184" y="18" width="144" height="154" rx="5" fill={accentFill} stroke={accent} strokeWidth="1.25" />
        <text x="256" y="48" textAnchor="middle" fill={accent} fontSize="14.5" fontFamily={serif} fontWeight="600">Loopback MCP</text>
        <text x="256" y="76" textAnchor="middle" fill={ink} fontSize="11.5" fontFamily={arch}>127.0.0.1 local only</text>
        <text x="256" y="100" textAnchor="middle" fill={inkMuted} fontSize="10.5" fontFamily={arch}>Origin &amp; Host blocked</text>
        <text x="256" y="124" textAnchor="middle" fill={inkMuted} fontSize="10.5" fontFamily={arch}>Read &amp; Drive opt-in</text>
        <text x="256" y="150" textAnchor="middle" fill={markerSub} fontSize="12.5" fontFamily={chalk}>One workspace scoped</text>

        <line x1="328" y1="95" x2="356" y2="95" stroke={accent} strokeWidth="1.5" />
        <path d="M350 90 L357 95 L350 100" stroke={accent} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />

        <rect x="358" y="28" width="124" height="134" rx="5" fill={surface} stroke={hairline} strokeWidth="1" />
        <text x="420" y="58" textAnchor="middle" fill={ink} fontSize="14" fontFamily={serif} fontWeight="600">WebMCP</text>
        <text x="420" y="85" textAnchor="middle" fill={inkMuted} fontSize="11" fontFamily={arch}>Model Context API</text>
        <text x="420" y="110" textAnchor="middle" fill={inkMuted} fontSize="11" fontFamily={arch}>Declarative forms</text>
        <text x="420" y="138" textAnchor="middle" fill={markerSub} fontSize="13" fontFamily={chalk}>Nested iframes</text>

        <rect x="18" y="194" width="464" height="54" rx="5" fill={surface} stroke={hairline} strokeWidth="1" />
        <text x="250" y="225" textAnchor="middle" fill={inkMuted} fontSize="12" fontFamily={arch}>
          External Apps Hub · HTTP/SSE with OAuth/PKCE &amp; local Stdio
        </text>
      </svg>
    );
  }

  if (kind === 'vpn') {
    return (
      <svg viewBox="0 0 500 268" className="w-full h-auto select-none" fill="none" role="img" aria-label="Per-workspace VPN routing diagram">
        <rect x="18" y="34" width="136" height="62" rx="5" fill={surface} stroke={hairline} strokeWidth="1" />
        <text x="86" y="60" textAnchor="middle" fill={ink} fontSize="13" fontFamily={serif} fontWeight="600">Work Profile</text>
        <text x="86" y="80" textAnchor="middle" fill={inkMuted} fontSize="10.5" fontFamily={arch}>Work partition</text>

        <rect x="18" y="116" width="136" height="62" rx="5" fill={accentFill} stroke={accent} strokeWidth="1.25" />
        <text x="86" y="142" textAnchor="middle" fill={accent} fontSize="13" fontFamily={serif} fontWeight="600">Research Tab</text>
        <text x="86" y="162" textAnchor="middle" fill={ink} fontSize="10.5" fontFamily={arch}>Isolated session</text>

        <line x1="154" y1="65" x2="194" y2="96" stroke={hairline} strokeWidth="1.2" />
        <line x1="154" y1="147" x2="194" y2="116" stroke={accent} strokeWidth="1.5" />

        <rect x="194" y="32" width="120" height="148" rx="5" fill={surface} stroke={accent} strokeWidth="1.15" />
        <text x="254" y="62" textAnchor="middle" fill={accent} fontSize="14.5" fontFamily={serif} fontWeight="600">SOCKS5</text>
        <text x="254" y="92" textAnchor="middle" fill={ink} fontSize="11.5" fontFamily={arch}>Kill Switch</text>
        <text x="254" y="118" textAnchor="middle" fill={inkMuted} fontSize="10.5" fontFamily={arch}>WebRTC leak guard</text>
        <text x="254" y="144" textAnchor="middle" fill={inkMuted} fontSize="10.5" fontFamily={arch}>Fingerprint Shield</text>

        <line x1="314" y1="76" x2="350" y2="46" stroke={hairline} strokeWidth="1.2" />
        <line x1="314" y1="108" x2="350" y2="108" stroke={accent} strokeWidth="1.5" />
        <line x1="314" y1="140" x2="350" y2="170" stroke={hairline} strokeWidth="1.2" />

        <rect x="350" y="18" width="132" height="52" rx="5" fill={surface} stroke={hairline} strokeWidth="1" />
        <text x="416" y="49" textAnchor="middle" fill={ink} fontSize="12.5" fontFamily={arch} fontWeight="600">WireGuard Config</text>

        <rect x="350" y="82" width="132" height="52" rx="5" fill={accentFill} stroke={accent} strokeWidth="1.25" />
        <text x="416" y="103" textAnchor="middle" fill={accent} fontSize="12" fontFamily={arch} fontWeight="600">Cloudflare WARP</text>
        <text x="416" y="122" textAnchor="middle" fill={markerSub} fontSize="12" fontFamily={chalk}>Anon X25519 key</text>

        <rect x="350" y="146" width="132" height="52" rx="5" fill={surface} stroke={hairline} strokeWidth="1" />
        <text x="416" y="167" textAnchor="middle" fill={ink} fontSize="12" fontFamily={arch} fontWeight="600">Tor + Lyrebird</text>
        <text x="416" y="186" textAnchor="middle" fill={inkMuted} fontSize="12" fontFamily={chalk}>Circuit rotation</text>

        <text x="250" y="236" textAnchor="middle" fill={inkMuted} fontSize="11.5" fontFamily={arch}>
          Fail-closed routing · HTTPS-Only enforcement · Ghostery blocking
        </text>
      </svg>
    );
  }

  if (kind === 'tab_split') {
    return (
      <svg viewBox="0 0 500 268" className="w-full h-auto select-none" fill="none" role="img" aria-label="Four grouped live tabs split inside one page">
        <rect x="18" y="14" width="464" height="206" rx="5" fill={surface} stroke={hairline} strokeWidth="1.2" />
        <line x1="18" y1="52" x2="482" y2="52" stroke={hairline} strokeWidth="1" />
        <text x="36" y="38" fill={inkMuted} fontSize="11.5" fontFamily={arch}>Grid 2x2 · Balanced 52 / 50 split</text>
        <text x="464" y="38" textAnchor="end" fill={markerSub} fontSize="13.5" fontFamily={chalk}>4 live views</text>

        {/* Pane 1 */}
        <rect x="30" y="64" width="220" height="68" rx="4" fill={accentFill} stroke={accent} strokeWidth="1.15" />
        <text x="44" y="92" fill={accent} fontSize="13.5" fontFamily={serif} fontWeight="600">1 · Specification</text>
        <text x="44" y="116" fill={inkMuted} fontSize="11" fontFamily={arch}>Web View #1</text>

        {/* Pane 2 */}
        <rect x="262" y="64" width="208" height="68" rx="4" fill={surfaceSoft} stroke={hairline} strokeWidth="1" />
        <text x="276" y="92" fill={ink} fontSize="13.5" fontFamily={serif} fontWeight="600">2 · Pull request</text>
        <text x="276" y="116" fill={inkMuted} fontSize="11" fontFamily={arch}>Web View #2</text>

        {/* Pane 3 */}
        <rect x="30" y="142" width="220" height="68" rx="4" fill={surfaceSoft} stroke={hairline} strokeWidth="1" />
        <text x="44" y="170" fill={ink} fontSize="13.5" fontFamily={serif} fontWeight="600">3 · Local preview</text>
        <text x="44" y="194" fill={inkMuted} fontSize="11" fontFamily={arch}>Web View #3</text>

        {/* Pane 4 */}
        <rect x="262" y="142" width="208" height="68" rx="4" fill={surfaceSoft} stroke={hairline} strokeWidth="1" />
        <text x="276" y="170" fill={ink} fontSize="13.5" fontFamily={serif} fontWeight="600">4 · API trace</text>
        <text x="276" y="194" fill={inkMuted} fontSize="11" fontFamily={arch}>Web View #4</text>

        {/* Resize intersection */}
        <circle cx="256" cy="137" r="4.5" fill={accent} />

        <text x="250" y="246" textAnchor="middle" fill={inkMuted} fontSize="11.5" fontFamily={arch}>
          Auto · Columns · Rows · Grid 2x2 · Focus Left · Focus Right · Focus Top
        </text>
      </svg>
    );
  }

  if (kind === 'headless') {
    return (
      <svg viewBox="0 0 500 268" className="w-full h-auto select-none" fill="none" role="img" aria-label="Visible tab versus 4 Hz headless tab">
        <rect x="18" y="24" width="208" height="146" rx="5" fill={surface} stroke={hairline} strokeWidth="1" />
        <text x="122" y="56" textAnchor="middle" fill={ink} fontSize="14.5" fontFamily={serif} fontWeight="600">Visible stage tab</text>
        <text x="122" y="82" textAnchor="middle" fill={inkMuted} fontSize="11.5" fontFamily={arch}>Foreground visibility on</text>
        <text x="122" y="122" textAnchor="middle" fill={ink} fontSize="26" fontFamily={serif} fontWeight="600">&gt;= 90 Hz</text>
        <text x="122" y="150" textAnchor="middle" fill={inkMuted} fontSize="13" fontFamily={chalk}>Full visual paint rate</text>

        <line x1="226" y1="97" x2="272" y2="97" stroke={accent} strokeWidth="1.5" strokeDasharray="4 4" />
        <path d="M266 92 L273 97 L266 102" stroke={accent} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />

        <rect x="274" y="24" width="208" height="146" rx="5" fill={accentFill} stroke={accent} strokeWidth="1.25" />
        <text x="378" y="56" textAnchor="middle" fill={accent} fontSize="14.5" fontFamily={serif} fontWeight="600">Headless tab</text>
        <text x="378" y="82" textAnchor="middle" fill={ink} fontSize="11.5" fontFamily={arch}>Unthrottled off-screen</text>
        <text x="378" y="122" textAnchor="middle" fill={accent} fontSize="26" fontFamily={serif} fontWeight="600">4 Hz</text>
        <text x="378" y="150" textAnchor="middle" fill={markerSub} fontSize="13" fontFamily={chalk}>Timers &amp; audio stay active</text>

        <rect x="18" y="192" width="464" height="54" rx="5" fill={surface} stroke={hairline} strokeWidth="1" />
        <text x="250" y="224" textAnchor="middle" fill={inkMuted} fontSize="11.5" fontFamily={arch}>
          Agent Render Sync · Automatically protects pinned hosts from sleep
        </text>
      </svg>
    );
  }

  if (kind === 'agentic') {
    return (
      <svg viewBox="0 0 500 268" className="w-full h-auto select-none" fill="none" role="img" aria-label="Agentic safety gate pipeline">
        {[
          { x: 18, num: '01', title: 'Tab lane', sub: 'Ordered queue', active: false },
          { x: 137, num: '02', title: 'SSRF guard', sub: 'DNS LAN block', active: true },
          { x: 256, num: '03', title: 'CDP probe', sub: 'Side-effect gate', active: false },
          { x: 375, num: '04', title: 'Trust gate', sub: 'Ask or autopilot', active: false },
        ].map((step, i) => (
          <g key={step.title}>
            <rect
              x={step.x}
              y="26"
              width="107"
              height="106"
              rx="5"
              fill={step.active ? accentFill : surface}
              stroke={step.active ? accent : hairline}
              strokeWidth={step.active ? '1.25' : '1'}
            />
            <text x={step.x + 14} y="53" fill={step.active ? accent : inkMuted} fontSize="11" fontFamily={arch} fontWeight="600">{step.num}</text>
            <text x={step.x + 14} y="82" fill={step.active ? accent : ink} fontSize="14" fontFamily={serif} fontWeight="600">{step.title}</text>
            <text x={step.x + 14} y="109" fill={inkMuted} fontSize="10.5" fontFamily={arch}>{step.sub}</text>
            {i < 3 && (
              <line x1={step.x + 107} y1="79" x2={step.x + 119} y2="79" stroke={accent} strokeWidth="1.4" />
            )}
          </g>
        ))}

        <path d="M428 132 L428 166 L250 166" stroke={hairline} strokeWidth="1.2" strokeDasharray="3 3" />
        <rect x="18" y="166" width="464" height="76" rx="5" fill={surface} stroke={hairline} strokeWidth="1" />
        <text x="42" y="196" fill={accent} fontSize="14" fontFamily={serif} fontWeight="600">Challenge Detector → Browser Handoff</text>
        <text x="42" y="222" fill={inkMuted} fontSize="11" fontFamily={arch}>
          Live interactive takeover for Turnstile, reCAPTCHA &amp; MFA with 10-min RAM vault
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 500 268" className="w-full h-auto select-none" fill="none" role="img" aria-label="Parallel subagent worker fan-out">
      <rect x="148" y="14" width="204" height="58" rx="5" fill={accentFill} stroke={accent} strokeWidth="1.25" />
      <text x="250" y="39" textAnchor="middle" fill={accent} fontSize="14" fontFamily={serif} fontWeight="600">Delegate Subagents</text>
      <text x="250" y="59" textAnchor="middle" fill={inkMuted} fontSize="11" fontFamily={arch}>parallel or sequential mode</text>

      {[66, 188, 310, 432].map((cx, i) => (
        <g key={cx}>
          <path d={`M250 72 C250 96, ${cx} 92, ${cx} 114`} stroke={i === 0 ? accent : hairline} strokeWidth="1.25" />
          <rect x={cx - 48} y="114" width="96" height="84" rx="5" fill={surface} stroke={i === 0 ? accent : hairline} strokeWidth="1" />
          <text x={cx} y="140" textAnchor="middle" fill={i === 0 ? accent : ink} fontSize="13.5" fontFamily={serif} fontWeight="600">Worker {i + 1}</text>
          <text x={cx} y="163" textAnchor="middle" fill={inkMuted} fontSize="10.5" fontFamily={arch}>Tab #{104 + i}</text>
          <text x={cx} y="184" textAnchor="middle" fill={markerSub} fontSize="12" fontFamily={chalk}>Isolated lock</text>
        </g>
      ))}

      <rect x="18" y="212" width="464" height="42" rx="5" fill={surface} stroke={hairline} strokeWidth="1" />
      <text x="250" y="237" textAnchor="middle" fill={inkMuted} fontSize="11.5" fontFamily={arch}>
        Optional read-only guard · 4 to 20 max steps · Auto-close worker tabs
      </text>
    </svg>
  );
}

export function BlackboardLectureSection({
  isDark,
  heroUnlocked,
  scrollPaused,
  onLockChange,
}: BlackboardLectureSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const railRef = useRef<HTMLDivElement | null>(null);
  const [chapterIdx, setChapterIdx] = useState(0);
  const [railWidth, setRailWidth] = useState(920);
  const [kodaSize, setKodaSize] = useState(200);

  const lockedRef = useRef(false);
  const completedDownRef = useRef(false);
  const chapterRef = useRef(0);
  const lastStepAtRef = useRef(0);
  const lockedAtRef = useRef(0);
  const unlockedAtRef = useRef(0);
  const reachedLastAtRef = useRef(0);
  const touchStartYRef = useRef<number | null>(null);
  const enabledRef = useRef(heroUnlocked && !scrollPaused);
  const anchorBypassUntilRef = useRef(0);

  useEffect(() => {
    enabledRef.current = heroUnlocked && !scrollPaused;
  }, [heroUnlocked, scrollPaused]);

  useEffect(() => {
    chapterRef.current = chapterIdx;
  }, [chapterIdx]);

  // Track chalk rail width for compositor-only `x` translation (zero layout thrash)
  useEffect(() => {
    const measureRail = () => {
      const w = railRef.current?.offsetWidth ?? window.innerWidth;
      setRailWidth(w);
      if (window.innerWidth < 640) setKodaSize(84);
      else if (window.innerWidth < 1024) setKodaSize(148);
      else setKodaSize(176);
    };
    measureRail();
    window.addEventListener('resize', measureRail);
    return () => window.removeEventListener('resize', measureRail);
  }, []);

  const measureSectionTop = useCallback(() => {
    const el = sectionRef.current;
    if (!el) return 0;
    return Math.round(el.getBoundingClientRect().top + window.scrollY);
  }, []);

  const engageLock = useCallback(
    (targetIdx?: number) => {
      const top = measureSectionTop();
      const now = performance.now();
      lockedRef.current = true;
      lockedAtRef.current = now;
      if (typeof targetIdx === 'number') {
        chapterRef.current = targetIdx;
        setChapterIdx(targetIdx);
        if (targetIdx === CHAPTERS.length - 1) {
          reachedLastAtRef.current = now;
        }
      }
      window.scrollTo(0, top);
      onLockChange(true, top);
    },
    [measureSectionTop, onLockChange],
  );

  const releaseLock = useCallback(
    (direction: 'up' | 'down') => {
      const now = performance.now();
      const top = measureSectionTop();
      lockedRef.current = false;
      unlockedAtRef.current = now;
      onLockChange(false, null);

      window.requestAnimationFrame(() => {
        if (direction === 'down') {
          completedDownRef.current = true;
          const nudgeY = top + 28;
          window.scrollTo(0, nudgeY);
          window.__vizzardLenis?.scrollTo(nudgeY, { immediate: true });
        } else {
          const nudgeY = Math.max(0, top - 36);
          window.scrollTo(0, nudgeY);
          window.__vizzardLenis?.scrollTo(nudgeY, { immediate: true });
        }
      });
    },
    [measureSectionTop, onLockChange],
  );

  useEffect(() => {
    const onResize = () => {
      if (!lockedRef.current) return;
      onLockChange(true, measureSectionTop());
    };

    const onFocusBlackboard = () => {
      completedDownRef.current = false;
      const top = measureSectionTop();
      window.scrollTo(0, top);
      engageLock(0);
    };

    const onAnchorClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest(
        'a[href^="#"]',
      ) as HTMLAnchorElement | null;
      const href = target?.getAttribute('href');
      if (!href || href === '#' || href === '#companions') return;
      anchorBypassUntilRef.current = performance.now() + 1800;
    };

    window.addEventListener('resize', onResize);
    window.addEventListener('vizzard:focus-blackboard', onFocusBlackboard);
    document.addEventListener('click', onAnchorClick);

    return () => {
      window.removeEventListener('resize', onResize);
      window.removeEventListener('vizzard:focus-blackboard', onFocusBlackboard);
      document.removeEventListener('click', onAnchorClick);
    };
  }, [engageLock, measureSectionTop, onLockChange]);

  useEffect(() => {
    const checkScrollEntry = () => {
      if (!enabledRef.current || lockedRef.current) return;
      const now = performance.now();
      if (now < anchorBypassUntilRef.current) return;
      if (now - unlockedAtRef.current < 480) return;

      const el = sectionRef.current;
      if (!el) return;
      const top = measureSectionTop();
      const h = el.offsetHeight || window.innerHeight;
      const y = window.scrollY;

      if (completedDownRef.current && y < top - 160) {
        completedDownRef.current = false;
        chapterRef.current = 0;
        setChapterIdx(0);
        return;
      }

      if (!completedDownRef.current && y >= top - 28 && y <= top + h * 0.88) {
        engageLock(chapterRef.current >= CHAPTERS.length ? 0 : chapterRef.current);
      }
    };

    const stepDirection = (dir: 1 | -1) => {
      const now = performance.now();
      if (now - lastStepAtRef.current < 480) return;

      const cur = chapterRef.current;
      if (dir === 1) {
        if (cur < CHAPTERS.length - 1) {
          const next = cur + 1;
          chapterRef.current = next;
          setChapterIdx(next);
          lastStepAtRef.current = now;
          if (next === CHAPTERS.length - 1) {
            reachedLastAtRef.current = now;
          }
        } else if (now - reachedLastAtRef.current > 480 && now - lockedAtRef.current > 540) {
          releaseLock('down');
        }
      } else {
        if (cur > 0) {
          const prev = cur - 1;
          chapterRef.current = prev;
          setChapterIdx(prev);
          lastStepAtRef.current = now;
        } else if (now - lockedAtRef.current > 540) {
          releaseLock('up');
        }
      }
    };

    const onWheel = (e: WheelEvent) => {
      if (!enabledRef.current) return;

      if (lockedRef.current) {
        e.preventDefault();
        if (Math.abs(e.deltaY) < 18) return;
        stepDirection(e.deltaY > 0 ? 1 : -1);
        return;
      }

      if (!completedDownRef.current && e.deltaY > 12 && performance.now() >= anchorBypassUntilRef.current) {
        const el = sectionRef.current;
        if (el) {
          const top = measureSectionTop();
          const curY = window.scrollY;
          if (curY >= top - 64 && curY < top + el.offsetHeight * 0.85) {
            e.preventDefault();
            engageLock(chapterRef.current);
          }
        }
      }
    };

    const onTouchStart = (e: TouchEvent) => {
      if (!enabledRef.current) return;
      touchStartYRef.current = e.touches[0]?.clientY ?? null;
    };

    const onTouchMove = (e: TouchEvent) => {
      if (!enabledRef.current || !lockedRef.current) return;
      e.preventDefault();
      if (touchStartYRef.current === null) return;
      const curY = e.touches[0]?.clientY ?? touchStartYRef.current;
      const delta = touchStartYRef.current - curY;
      if (Math.abs(delta) >= 40) {
        touchStartYRef.current = curY;
        stepDirection(delta > 0 ? 1 : -1);
      }
    };

    const onTouchEnd = () => {
      touchStartYRef.current = null;
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (!enabledRef.current || !lockedRef.current) return;
      if (e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === ' ' || e.key === 'ArrowRight') {
        e.preventDefault();
        stepDirection(1);
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp' || e.key === 'ArrowLeft') {
        e.preventDefault();
        stepDirection(-1);
      } else if (e.key === 'End' || e.key === 'Home') {
        e.preventDefault();
      }
    };

    window.addEventListener('scroll', checkScrollEntry, { passive: true });
    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: false });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('scroll', checkScrollEntry);
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [engageLock, measureSectionTop, releaseLock]);

  const activeChapter = CHAPTERS[chapterIdx];
  const palette = isDark ? DARK_BOARD_PALETTE : LIGHT_WHITEBOARD_PALETTE;
  const travelDistance = Math.max(0, railWidth - kodaSize);
  const kodaTargetX = Math.round(travelDistance * activeChapter.kodaRailPos);

  const handleJumpChapter = (idx: number) => {
    const now = performance.now();
    chapterRef.current = idx;
    setChapterIdx(idx);
    lastStepAtRef.current = now;
    if (idx === CHAPTERS.length - 1) {
      reachedLastAtRef.current = now;
    }
    if (!lockedRef.current && enabledRef.current) {
      engageLock(idx);
    }
  };

  const handleMobileStep = (dir: 1 | -1) => {
    const next = chapterIdx + dir;
    if (next < 0) {
      releaseLock('up');
    } else if (next >= CHAPTERS.length) {
      releaseLock('down');
    } else {
      handleJumpChapter(next);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="companions"
      aria-label={isDark ? 'Vizzard architecture blackboard walkthrough' : 'Vizzard architecture whiteboard walkthrough'}
      className="relative h-[100svh] w-full overflow-hidden flex flex-col justify-between transition-colors duration-300"
      style={{
        background: isDark
          ? 'radial-gradient(ellipse 68% 54% at 50% 46%, rgba(24, 35, 32, 0.72) 0%, transparent 74%), linear-gradient(180deg, #130F0C 0%, #121210 12%, #101715 26%, #101715 74%, #121210 88%, #130F0C 100%)'
          : 'radial-gradient(ellipse 74% 56% at 50% 46%, rgba(255, 255, 255, 0.94) 0%, transparent 76%), linear-gradient(180deg, #FBF4EA 0%, #FDF8EF 12%, #FFFDF9 26%, #FFFDF9 74%, #FDF8EF 88%, #FBF4EA 100%)',
        color: palette.ink,
      }}
    >
      {/* Subtle architectural ruling texture adapting cleanly between dark slate & bright whiteboard */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 ${palette.gridOpacity}`}
        style={{
          backgroundImage: `linear-gradient(to right, ${palette.gridLine} 1px, transparent 1px), linear-gradient(to bottom, ${palette.gridLine} 1px, transparent 1px)`,
          backgroundSize: '88px 88px',
          maskImage: 'linear-gradient(to bottom, transparent 0%, black 16%, black 84%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(to bottom, transparent 0%, black 16%, black 84%, transparent 100%)',
        }}
      />

      {/* Main Open Whiteboard / Blackboard Canvas — Zero nested boxes, clean generous padding */}
      <div className="relative z-10 flex-1 w-full max-w-[1240px] mx-auto px-3.5 sm:px-10 lg:px-14 pt-3.5 sm:pt-9 pb-1 sm:pb-2 flex flex-col justify-between min-h-0">
        {/* Top Index Strip — single hairline rule, quiet unboxed text buttons */}
        <div
          className="flex items-center justify-between gap-2.5 sm:gap-4 pb-2.5 sm:pb-4 border-b shrink-0"
          style={{ borderColor: palette.hairline }}
        >
          <p className="text-[12px] sm:text-[13px] font-semibold tracking-[-0.01em] text-[#241B16]/72 dark:text-[#F2EFE9]/72 whitespace-nowrap shrink-0">
            <span className="sm:hidden" style={{ color: palette.accent }}>{activeChapter.navLabel}</span>
            <span className="hidden sm:inline">Architecture walkthrough</span>
          </p>

          <nav
            aria-label="Architecture walkthrough chapters"
            className="flex items-center gap-0.5 sm:gap-5 overflow-x-auto no-scrollbar"
          >
            {CHAPTERS.map((chap, idx) => {
              const active = idx === chapterIdx;
              return (
                <button
                  key={chap.id}
                  type="button"
                  onClick={() => handleJumpChapter(idx)}
                  className="relative min-h-[38px] min-w-[30px] sm:min-w-0 sm:min-h-0 py-1 px-1.5 sm:px-0 text-[12px] sm:text-[13px] whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-1"
                  style={{
                    color: active
                      ? palette.accent
                      : idx < chapterIdx
                        ? palette.inkSoft
                        : palette.inkMuted,
                    fontWeight: active ? 600 : 500,
                  }}
                >
                  <span className="font-[family-name:var(--font-arch)] tabular-nums text-[11px] sm:mr-1.5 opacity-85">
                    {chap.index}
                  </span>
                  <span className="hidden md:inline font-[family-name:var(--font-arch)]">{chap.navLabel}</span>
                  {active && (
                    <motion.span
                      layoutId="slate-chapter-underline"
                      transition={{ duration: 0.48, ease: UNSLOP_CURVE }}
                      className="absolute left-0 right-0 -bottom-[11px] sm:-bottom-[17px] h-[2px]"
                      style={{ backgroundColor: palette.accent }}
                    />
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Center Editorial Stage: Alternating diagram & prose directly on the open slate */}
        <div className="flex-1 flex items-center py-2 sm:py-3 min-h-0 overflow-y-auto no-scrollbar">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeChapter.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.58, ease: UNSLOP_CURVE }}
              className="w-full my-auto grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-6 lg:gap-12 items-center"
            >
              {/* Prose Column */}
              <div
                className={`lg:col-span-6 flex flex-col justify-center ${
                  activeChapter.side === 'right' ? 'lg:order-2' : 'lg:order-1'
                }`}
              >
                <p
                  className="text-[11px] sm:text-[13px] font-[family-name:var(--font-arch)] font-semibold tracking-[0.02em] mb-1 sm:mb-2 truncate"
                  style={{ color: palette.accent }}
                >
                  {activeChapter.index} ·{' '}
                  <span className="font-normal" style={{ color: palette.inkMuted }}>
                    {activeChapter.modulePath}
                  </span>
                </p>

                <h2
                  className="font-display font-semibold tracking-[-0.032em] leading-[1.08] text-[#241B16] dark:text-[#F2EFE9]"
                  style={{
                    fontSize: 'clamp(1.2rem, 2.9vw, 2.4rem)',
                    textWrap: 'balance',
                  }}
                >
                  {activeChapter.title}
                </h2>

                <dl
                  className="mt-2.5 sm:mt-5 divide-y border-t"
                  style={{ borderColor: palette.hairline }}
                >
                  {activeChapter.points.map((pt) => (
                    <div
                      key={pt.label}
                      className="py-2 sm:py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 items-baseline"
                      style={{ borderColor: palette.hairline }}
                    >
                      <dt
                        className="sm:col-span-4 font-[family-name:var(--font-arch)] font-semibold text-[12px] sm:text-[13px]"
                        style={{ color: palette.accent }}
                      >
                        {pt.label}
                      </dt>
                      <dd
                        className="sm:col-span-8 text-[12px] sm:text-[14.5px] leading-[1.42] sm:leading-[1.52]"
                        style={{ color: palette.inkSoft }}
                      >
                        {pt.detail}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Clean Architectural Diagram Column — Directly on board surface */}
              <div
                className={`lg:col-span-6 flex items-center justify-center ${
                  activeChapter.side === 'right' ? 'lg:order-1' : 'lg:order-2'
                }`}
              >
                <div className="w-full max-w-[330px] sm:max-w-[440px] lg:max-w-[540px]">
                  <ArchitectureDiagram kind={activeChapter.diagramKind} palette={palette} />
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Android / Mobile Marker Rail: Overlap-free flex row + touch Prev/Next controls */}
        <div
          className={`sm:hidden shrink-0 pt-1.5 pb-1 flex items-end gap-2 ${
            activeChapter.side === 'right' ? 'flex-row-reverse' : 'flex-row'
          }`}
        >
          <div className="w-[82px] h-[82px] shrink-0 -mb-1 pointer-events-none">
            <KodaAnimated
              activity={activeChapter.kodaPose}
              pose="full"
              interactive={false}
              ariaLabel={`Koda pointing with wooden stick and explaining ${activeChapter.title}`}
              className="w-full h-full drop-shadow-[0_10px_18px_rgba(36,27,22,0.22)] dark:drop-shadow-[0_10px_20px_rgba(0,0,0,0.45)]"
            />
          </div>

          <div
            className={`flex-1 min-w-0 pb-1.5 ${
              activeChapter.side === 'right' ? 'text-right' : 'text-left'
            }`}
          >
            <p className="text-[12px] leading-[1.38] font-display text-[#241B16]/88 dark:text-[#F2EFE9]/88 line-clamp-3">
              “{activeChapter.narration}”
            </p>
            <div
              className={`mt-1.5 flex items-center gap-2 ${
                activeChapter.side === 'right' ? 'justify-end' : 'justify-between'
              }`}
            >
              <span
                className="text-[11px] font-[family-name:var(--font-arch)] font-semibold tabular-nums"
                style={{ color: palette.accent }}
              >
                Koda · {chapterIdx + 1}/{CHAPTERS.length}
              </span>
              <div className="inline-flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => handleMobileStep(-1)}
                  aria-label="Previous architecture chapter"
                  className="w-8 h-8 rounded-full border border-[#241B16]/20 dark:border-[#F2EFE9]/20 flex items-center justify-center text-[#241B16]/80 dark:text-[#F2EFE9]/80 active:scale-95 transition-transform cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleMobileStep(1)}
                  aria-label={chapterIdx === CHAPTERS.length - 1 ? 'Continue past board' : 'Next architecture chapter'}
                  className="h-8 px-2.5 rounded-full border border-[#3550DA]/40 dark:border-[#E2C792]/45 text-[11px] font-semibold text-[#3550DA] dark:text-[#E2C792] inline-flex items-center gap-0.5 active:scale-95 transition-transform cursor-pointer"
                >
                  <span>{chapterIdx === CHAPTERS.length - 1 ? 'Next section' : 'Next'}</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Desktop & Tablet Rail Track: Koda glides with compositor `x` + open editorial narration cleared safely */}
        <div
          ref={railRef}
          className="hidden sm:block relative sm:h-[192px] lg:h-[220px] mt-1 sm:mt-2 shrink-0"
        >
          {/* Open unboxed narration strictly offset past Koda + pointer clearance */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeChapter.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.52, ease: UNSLOP_CURVE }}
              style={
                activeChapter.side === 'left'
                  ? {
                      left: `${Math.round(kodaTargetX + kodaSize + 44)}px`,
                      right: '0px',
                      maxWidth: '540px',
                    }
                  : {
                      right: `${Math.round(Math.max(0, railWidth - kodaTargetX) + 44)}px`,
                      left: '0px',
                      marginLeft: 'auto',
                      maxWidth: '540px',
                    }
              }
              className={`absolute sm:bottom-8 lg:bottom-10 ${
                activeChapter.side === 'left' ? 'text-left' : 'text-right'
              }`}
            >
              <p className="font-display italic text-[16px] lg:text-[17px] leading-[1.48] text-[#241B16]/90 dark:text-[#F2EFE9]/90 font-normal">
                “{activeChapter.narration}”
              </p>
              <p
                className="mt-1.5 text-[12px] font-[family-name:var(--font-arch)] font-semibold tabular-nums"
                style={{ color: palette.accent }}
              >
                Koda · {chapterIdx + 1} of {CHAPTERS.length}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Moving Koda with 3D pointer stick — compositor-only x translation */}
          <motion.div
            animate={{ x: kodaTargetX }}
            transition={{
              type: 'spring',
              stiffness: 76,
              damping: 20,
              mass: 1.1,
            }}
            style={{ width: kodaSize, height: kodaSize }}
            className="pointer-events-none absolute bottom-0 left-0 will-change-transform"
          >
            <KodaAnimated
              activity={activeChapter.kodaPose}
              pose="full"
              interactive={false}
              ariaLabel={`Koda pointing with wooden stick and explaining ${activeChapter.title}`}
              className="w-full h-full drop-shadow-[0_12px_20px_rgba(36,27,22,0.22)] dark:drop-shadow-[0_14px_26px_rgba(0,0,0,0.45)]"
            />
          </motion.div>
        </div>
      </div>

      {/* Minimal Architectural Whiteboard Marker Ledge (Light) / Chalk Ledge (Dark) */}
      <div
        aria-hidden="true"
        className="relative z-20 h-[14px] w-full flex items-center justify-end gap-5 px-8 sm:px-16 border-t transition-colors duration-300"
        style={
          isDark
            ? {
                background: 'linear-gradient(180deg, #3A2B20 0%, #241A13 100%)',
                borderColor: 'rgba(226, 199, 146, 0.2)',
              }
            : {
                background: 'linear-gradient(180deg, #F3E9DB 0%, #E7D8C5 100%)',
                borderColor: 'rgba(36, 27, 22, 0.14)',
              }
        }
      >
        <span
          className={`h-[4px] w-7 rounded-full -translate-y-[6px] rotate-[-1.5deg] ${
            isDark ? 'bg-[#F2EFE9]/90' : 'bg-[#3550DA]/90'
          }`}
        />
        <span
          className={`h-[4px] w-6 rounded-full -translate-y-[6px] rotate-[2deg] ${
            isDark ? 'bg-[#E2C792]/90' : 'bg-[#EC6A37]/90'
          }`}
        />
        <span
          className={`h-[8px] w-12 rounded-[2px] -translate-y-[8px] ${
            isDark
              ? 'bg-[#1B1815] border-t border-[#C4A682]/80'
              : 'bg-[#FFFCF7] border-t border-[#3550DA]/75 shadow-xs'
          }`}
        />
      </div>
    </section>
  );
}
