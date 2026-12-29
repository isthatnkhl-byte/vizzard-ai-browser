export const VIZZARD_GITHUB_URL = 'https://github.com/isthatnkhl-byte/browzzer';
export const VIZZARD_RELEASES_URL = 'https://github.com/isthatnkhl-byte/vizzard-browser/releases';
export const VIZZARD_DOWNLOAD_URL =
  'https://github.com/isthatnkhl-byte/vizzard-browser/releases/download/v1.5.6/VizzardSetup.exe';

export interface OfficialCompanion {
  id: string;
  name: string;
  shortName: string;
  role: string;
  description: string;
  ctaLabel: string;
  image: string;
  tint: string;
  stageLight: string;
  stageDark: string;
  inkLight: string;
  inkDark: string;
  apps: string[];
  defaultInstruction: string;
  approvalRule: string;
  sampleGoal: string;
  browserUrl: string;
  browserTabTitle: string;
  steps: { label: string; detail: string; tab: string }[];
  rows: { col1: string; col2: string; col3: string }[];
  headers: [string, string, string];
  isCustom?: boolean;
}

export const PLAZA_DIORAMA_IMAGE =
  '/src/assets/images/vizzard_plaza_diorama_1797080926387.jpg';

export const CHIBI_SITTING_IMAGE = '/src/assets/images/chibi_sit.png';

export const OFFICIAL_COMPANIONS: OfficialCompanion[] = [
  {
    id: 'vex',
    name: 'Vex',
    shortName: 'Vex',
    role: 'CDP AgentDOM & MCP Driver',
    description:
      'Drives live tabs with your Gemini, Anthropic, or OpenAI key—or directly from ChatGPT, Claude, and Antigravity over MCP.',
    ctaLabel: 'Launch Vex',
    image: '/src/assets/images/chibi_vex.png',
    tint: '#EABE9C',
    stageLight: '#F8EDE4',
    stageDark: '#261F1A',
    inkLight: '#8E544F',
    inkDark: '#F0C5A7',
    apps: ['ChatGPT MCP', 'Claude MCP', 'Antigravity', 'CDP AgentDOM', 'Page Diff'],
    defaultInstruction:
      'Use CDP accessibility refs to inspect open tabs, verify DOM diffs before clicking, and pause cleanly on any sign-in or checkout wall.',
    approvalRule: 'Drive State Machine pauses automatically for sign-in, payment & captcha',
    sampleGoal: 'Connect Claude via MCP, compare open GitHub PRs, and draft release notes.',
    browserUrl: 'github.com/isthatnkhl-byte/browzzer/pulls',
    browserTabTitle: 'Live MCP Session — AgentDOM Control',
    steps: [
      {
        label: 'Attached CDP AgentDOM & accessibility refs',
        detail: 'Mapped interactive nodes across 4 open workspace tabs',
        tab: 'MCP Server',
      },
      {
        label: 'Captured DOM page diffs & PR summaries',
        detail: 'Streamed structured context directly to Claude & Antigravity',
        tab: 'Page Diff',
      },
      {
        label: 'Paused cleanly at human approval checkpoint',
        detail: 'Ready for one-click Take Over or Hand Back in the sidebar',
        tab: 'Drive Gate',
      },
    ],
    headers: ['Action', 'Engine', 'State'],
    rows: [
      { col1: 'Read 4 active PR tabs', col2: 'CDP Accessibility Tree', col3: 'Verified ✓' },
      { col1: 'Diff changed UI states', col2: 'Vizzard PageDiff', col3: 'Synced ✓' },
      { col1: 'Draft release notes', col2: 'Claude MCP Server', col3: 'Awaiting OK ✓' },
    ],
  },
  {
    id: 'rhea',
    name: 'Rhea',
    shortName: 'Rhea',
    role: 'Local CLI Agent Bridge',
    description:
      'Runs Claude CLI, Codex CLI, Antigravity (agy), Gemini CLI, and OpenCode directly inside the Vizzard AI sidebar.',
    ctaLabel: 'Launch Rhea',
    image: '/src/assets/images/chibi_rhea.png',
    tint: '#B0D9B4',
    stageLight: '#E8F3E9',
    stageDark: '#1A241C',
    inkLight: '#567C4D',
    inkDark: '#B0D9B4',
    apps: ['claude CLI', 'codex CLI', 'agy CLI', 'gemini CLI', 'opencode'],
    defaultInstruction:
      'Stream non-interactive CLI tool calls over Vizzard MCP, respect reasoning effort levels, and allow live mid-run steering.',
    approvalRule: 'Scoped MCP tool permissions with instant stop & steer controls',
    sampleGoal: 'Run agy and claude CLI against my local dev tab to inspect and fix console errors.',
    browserUrl: 'localhost:3000 — Dev Workspace',
    browserTabTitle: 'Local CLI Sidebar — Stream JSON',
    steps: [
      {
        label: 'Spawned local CLI bot with MCP tool config',
        detail: 'Exposed mcp__vizzard__* browser controls without shell injection',
        tab: 'claude / agy',
      },
      {
        label: 'Reproduced UI issue & inspected live DOM',
        detail: 'Captured layout tree and network logs in active WebContentsView',
        tab: 'DevTools CDP',
      },
      {
        label: 'Verified fix with automated backup fallback',
        detail: 'Streamed real-time reasoning and ready-to-apply diff summary',
        tab: 'AI Sidebar',
      },
    ],
    headers: ['CLI Bot', 'Model / Route', 'Status'],
    rows: [
      { col1: 'Antigravity (agy)', col2: 'gemini-2.5-pro · stream-json', col3: 'Connected ✓' },
      { col1: 'Claude Code (claude)', col2: 'claude-sonnet-4-5 · MCP', col3: 'Connected ✓' },
      { col1: 'Codex CLI (codex)', col2: 'gpt-5 · read-only exec', col3: 'Ready ✓' },
    ],
  },
  {
    id: 'mira',
    name: 'Mira',
    shortName: 'Mira',
    role: 'Workspaces & Tab Organizer',
    description:
      'Keeps cookies isolated per workspace, groups domains automatically, hibernates idle tabs, and saves full layouts locally.',
    ctaLabel: 'Launch Mira',
    image: '/src/assets/images/chibi_mira.png',
    tint: '#92C6DC',
    stageLight: '#E3F0F6',
    stageDark: '#182228',
    inkLight: '#4B6889',
    inkDark: '#9BCBE0',
    apps: ['Isolated Workspaces', 'Split Tab Groups', 'Ctrl+K Palette', 'Saved Sessions', 'PWAs'],
    defaultInstruction:
      'Isolate work and personal cookies in separate persist:workspace-* partitions, deduplicate tabs, and hibernate inactive tabs.',
    approvalRule: 'Saves a restore snapshot to local SQLite before archiving stale tabs',
    sampleGoal: 'Deduplicate 26 open tabs, group by domain, and save my research workspace.',
    browserUrl: 'vizzard://history',
    browserTabTitle: 'Isolated Workspace — Tab Cleanup',
    steps: [
      {
        label: 'Isolated cookies across 3 active workspaces',
        detail: 'Zero session bleed between Work, Dev, and Personal partitions',
        tab: 'Workspaces',
      },
      {
        label: 'Closed 7 duplicate tabs & grouped by domain',
        detail: 'Applied persistent split-view ratios and hibernated idle tabs',
        tab: 'Tab Manager',
      },
      {
        label: 'Saved session snapshot to local SQLite',
        detail: 'Instant full-text search via Ctrl+K Command Palette',
        tab: 'Local Store',
      },
    ],
    headers: ['Workspace', 'Action', 'Result'],
    rows: [
      { col1: 'Engineering Partition', col2: '7 duplicates closed · split view', col3: '410 MB freed ✓' },
      { col1: 'Research Session', col2: 'Grouped across 4 domains', col3: 'Saved locally ✓' },
      { col1: 'Standalone Web Apps', col2: 'Chromeless PWA shortcuts', col3: 'vizzard://apps ✓' },
    ],
  },
  {
    id: 'orin',
    name: 'Orin',
    shortName: 'Orin',
    role: 'Shield, VPN & Document Studio',
    description:
      'Blocks trackers with Vizzard Shield, routes workspaces over WARP, WireGuard, or Tor, and extracts insights in Document Studio.',
    ctaLabel: 'Launch Orin',
    image: '/src/assets/images/chibi_orin.png',
    tint: '#E2A6E3',
    stageLight: '#F4E5F5',
    stageDark: '#241B25',
    inkLight: '#894F8E',
    inkDark: '#E2A6E3',
    apps: ['Vizzard Shield', 'WARP / WireGuard / Tor', 'DNS-over-HTTPS', 'Document Studio', 'Local Vault'],
    defaultInstruction:
      'Keep Ghostery adblock, WebRTC strict leak guard, Fingerprint Shield, and HTTPS-Only armed while summarizing PDFs in Document Studio.',
    approvalRule: 'Kill switch blocks traffic automatically if VPN drops; vault stays local',
    sampleGoal: 'Run a VPN leak diagnostic, arm Vizzard Shield, and inspect this 40-page PDF.',
    browserUrl: 'vizzard://passwords',
    browserTabTitle: 'Vizzard Shield & Document Studio',
    steps: [
      {
        label: 'Armed Vizzard Shield & Fingerprint Guard',
        detail: 'Blocked 42 ad/tracker requests with live allowlist inspector',
        tab: 'Vizzard Shield',
      },
      {
        label: 'Verified WARP / WireGuard / Tor leak checks',
        detail: 'DNS-over-HTTPS isolated, WebRTC strict, HTTPS-Only enforced',
        tab: 'Network Guard',
      },
      {
        label: 'Opened 40-page PDF in Document Studio',
        detail: 'Extracted structured notes locally using your chosen API key',
        tab: 'Doc Studio',
      },
    ],
    headers: ['Protection', 'Engine', 'Status'],
    rows: [
      { col1: 'Ad & Tracker Shield', col2: 'Built-in Ghostery engine', col3: '42 blocked ✓' },
      { col1: 'Per-Workspace VPN', col2: 'WARP · WireGuard · Tor', col3: 'Leak-free ✓' },
      { col1: 'Password & TOTP Vault', col2: 'Local encrypted userData', col3: 'Health OK ✓' },
    ],
  },
  {
    id: 'koda',
    name: 'Koda',
    shortName: 'Koda',
    role: 'Android · Coming Soon',
    description:
      'Bringing Vizzard’s local-first AI sidebar, MCP workflows, and encrypted workspace sync to Android phones next.',
    ctaLabel: 'Preview Android',
    image: '/src/assets/images/chibi_koda.png',
    tint: '#E09494',
    stageLight: '#F5E4E4',
    stageDark: '#261B1B',
    inkLight: '#6B4242',
    inkDark: '#E5A3A3',
    apps: ['Android (Coming Soon)', 'BYO API Keys', 'MCP Sync', 'Local Vault', 'Thumb Sheet'],
    defaultInstruction:
      'Designed for one-handed mobile browsing with your own Gemini, Anthropic, or OpenAI keys—coming soon alongside Windows, macOS & Linux desktop.',
    approvalRule: 'Same local-first privacy and explicit approval prompts on mobile',
    sampleGoal: 'Preview how Koda will bring BYO API keys and workspace tabs to Android.',
    browserUrl: 'vizzard://android-preview',
    browserTabTitle: 'Android Roadmap — Coming Soon',
    steps: [
      {
        label: 'Desktop browser shipping now on GitHub',
        detail: 'Windows Setup.exe installer + macOS & Linux from open source',
        tab: 'Desktop Live',
      },
      {
        label: 'Bring your own Gemini, Claude & OpenAI keys',
        detail: 'Same zero-subscription architecture planned for mobile',
        tab: 'BYO Keys',
      },
      {
        label: 'Join early release alerts for Android',
        detail: 'Get notified the day the open-source Android build drops',
        tab: 'Coming Soon',
      },
    ],
    headers: ['Platform', 'Availability', 'Model'],
    rows: [
      { col1: 'Windows (x64)', col2: 'Setup.exe & Portable', col3: 'Available ✓' },
      { col1: 'macOS & Linux', col2: 'Open-source Electron', col3: 'Available ✓' },
      { col1: 'Android App', col2: 'In active planning', col3: 'Coming Soon' },
    ],
  },
  {
    id: 'custom',
    name: 'Bring your own setup',
    shortName: 'Custom',
    role: 'Open-Source & Extensible',
    description:
      'Plug in Ollama, OpenRouter, Groq, any OpenAI-compatible endpoint, custom local CLIs, or your own Chrome extensions.',
    ctaLabel: 'Explore on GitHub',
    image: '/src/assets/images/chibi_silhouette.png',
    tint: '#E9E5E5',
    stageLight: '#F2F0F0',
    stageDark: '#222120',
    inkLight: '#847979',
    inkDark: '#B8B0AE',
    apps: ['Ollama Local', 'OpenRouter', 'Groq', 'Custom CLI', 'Chrome .crx Extensions'],
    defaultInstruction:
      'Configure primary & backup fallback models, load unpacked or Web Store Chrome extensions, and fork the full TypeScript codebase.',
    approvalRule: '100% local SQLite storage with zero forced cloud accounts',
    sampleGoal: 'Connect a local Ollama model or custom CLI bot to drive any tab privately.',
    browserUrl: 'github.com/isthatnkhl-byte/browzzer',
    browserTabTitle: 'Open-Source Custom Stack',
    steps: [
      {
        label: 'Pick any API key, local LLM, or CLI bot',
        detail: 'Gemini, Anthropic, OpenAI, Ollama, OpenRouter, Groq, or custom CLI',
        tab: 'AI Settings',
      },
      {
        label: 'Load Chrome extensions & standalone PWAs',
        detail: 'Full unpacked, .crx, and toolbar popup support built right in',
        tab: 'Extensions',
      },
      {
        label: 'Inspect or fork the open-source repo',
        detail: 'Electron, React, TypeScript, and Three.js—yours to customize',
        tab: 'GitHub',
      },
    ],
    headers: ['Layer', 'Supported', 'Cost'],
    rows: [
      { col1: 'API & Local Models', col2: 'Gemini · Claude · OpenAI · Ollama', col3: 'Free ($0) ✓' },
      { col1: 'MCP & CLI Bridges', col2: 'ChatGPT · Claude · Antigravity · agy', col3: 'Free ($0) ✓' },
      { col1: 'Browser Source Code', col2: 'github.com/isthatnkhl-byte/browzzer', col3: 'Open Source ✓' },
    ],
    isCustom: true,
  },
];

export const TRUSTED_COMPANIES = [
  'CDP AgentDOM',
  'W3C WebMCP',
  'WireGuard',
  'Cloudflare WARP',
  'Tor .onion',
  'Ghostery Shield',
  'AES-256 Vault',
  '2FA TOTP',
  'PDF & Office Studio',
  'SQLite WAL + FTS5',
  'Live Handoff',
  'Download Quarantine',
];

export interface McpAppRowItem {
  id:
    | 'github'
    | 'slack'
    | 'notion'
    | 'linear'
    | 'figma'
    | 'gmail'
    | 'gdrive'
    | 'hubspot'
    | 'jira'
    | 'stripe'
    | 'supabase'
    | 'postgres'
    | 'cloudflare'
    | 'vercel'
    | 'sentry'
    | 'airtable'
    | 'gcalendar'
    | 'asana'
    | 'discord'
    | 'zapier'
    | 'shopify'
    | 'intercom'
    | 'zendesk'
    | 'confluence'
    | 'postman'
    | 'mongodb'
    | 'dropbox';
  name: string;
}

export const APP_ICON_ROWS: McpAppRowItem[][] = [
  [
    { id: 'github', name: 'GitHub' },
    { id: 'slack', name: 'Slack' },
    { id: 'notion', name: 'Notion' },
    { id: 'linear', name: 'Linear' },
    { id: 'figma', name: 'Figma' },
    { id: 'gmail', name: 'Gmail' },
    { id: 'gdrive', name: 'Google Drive' },
    { id: 'hubspot', name: 'HubSpot' },
    { id: 'jira', name: 'Jira' },
  ],
  [
    { id: 'stripe', name: 'Stripe' },
    { id: 'supabase', name: 'Supabase' },
    { id: 'postgres', name: 'PostgreSQL' },
    { id: 'cloudflare', name: 'Cloudflare WARP' },
    { id: 'vercel', name: 'Vercel' },
    { id: 'sentry', name: 'Sentry' },
    { id: 'airtable', name: 'Airtable' },
    { id: 'gcalendar', name: 'Google Calendar' },
    { id: 'asana', name: 'Asana' },
  ],
  [
    { id: 'discord', name: 'Discord' },
    { id: 'zapier', name: 'Zapier' },
    { id: 'shopify', name: 'Shopify' },
    { id: 'intercom', name: 'Intercom' },
    { id: 'zendesk', name: 'Zendesk' },
    { id: 'confluence', name: 'Confluence' },
    { id: 'postman', name: 'Postman' },
    { id: 'mongodb', name: 'MongoDB' },
    { id: 'dropbox', name: 'Dropbox' },
  ],
];

export const PROMPT_EXAMPLES = [
  'Summarize my 4 open GitHub PRs and draft release notes',
  'Research this docs site across 4 tabs in parallel',
  'Turn on Cloudflare WARP and merge two PDFs in Studio',
  'Group my 24 tabs by domain and save this workspace',
];

export const TESTIMONIALS = [
  {
    quote:
      'No monthly credits or account walls. I plugged in my own Gemini and Claude keys on day one and never looked back.',
    name: 'Aarav Mehta',
    role: 'Full-Stack Engineer',
    initials: 'AM',
    tint: '#FFEFDE',
  },
  {
    quote:
      'Connecting external tools directly to live browser tabs replaced three fragile scripts in a single afternoon.',
    name: 'Elena Rostova',
    role: 'Indie Tools Builder',
    initials: 'ER',
    tint: '#DCEEE0',
  },
  {
    quote:
      'Fanning out 4 research tabs—and clicking Take Over whenever a login or captcha pops up—is how browsing should feel.',
    name: 'Marcus Chen',
    role: 'Staff Frontend Developer',
    initials: 'MC',
    tint: '#E1E6FA',
  },
  {
    quote:
      'Isolated workspaces plus built-in Ghostery blocking and WireGuard means I no longer juggle five browser profiles.',
    name: 'Sofia Lindqvist',
    role: 'Security Researcher',
    initials: 'SL',
    tint: '#FAE1ED',
  },
  {
    quote:
      'Every password, 2FA code, and workspace stays strictly on my machine—and the whole codebase is open to audit.',
    name: 'Devon Brooks',
    role: 'Open-Source Maintainer',
    initials: 'DB',
    tint: '#FBE5DB',
  },
  {
    quote:
      'Document Studio, Picture-in-Picture, and Chrome extension support made Vizzard my everyday daily driver.',
    name: 'Rohan Kulkarni',
    role: 'Product Designer',
    initials: 'RK',
    tint: '#F9EECE',
  },
];

export const SECURITY_ITEMS = [
  {
    title: 'Pause for human takeover',
    blurb: 'Automation halts automatically on logins, payments, and captchas—step in anytime.',
  },
  {
    title: 'Built-in Shield & VPN',
    blurb: 'Ghostery blocking, fingerprint guard, and per-workspace WARP, WireGuard, or Tor.',
  },
  {
    title: 'Encrypted local vault',
    blurb: 'Passwords, 2FA codes, and history stay encrypted strictly on your own device.',
  },
  {
    title: 'Free & open source',
    blurb: 'No accounts, no usage credits, and no tracking—read every line on GitHub.',
  },
];

export const FAQ_ITEMS = [
  {
    question: 'Is Vizzard Browser really free and open source?',
    answer:
      'Yes—completely free with zero subscriptions. Grab the Windows installer from GitHub Releases or run directly from source on macOS and Linux.',
  },
  {
    question: 'Which AI keys and models work inside Vizzard?',
    answer:
      'Bring Gemini, Claude, OpenAI, DeepSeek, Kimi, OpenRouter, Groq, or offline Ollama models—plus automatic backup fallbacks.',
  },
  {
    question: 'How does Vizzard connect external AI apps?',
    answer:
      'Link ChatGPT, Claude, or Antigravity over local MCP, expose WebMCP page tools, or run local CLI bots right inside the sidebar.',
  },
  {
    question: 'What can Document Studio edit offline?',
    answer:
      'Create and edit Markdown, CSV, JSON, Word, Slides, and spreadsheets with safe formulas—plus merge, split, and annotate PDFs offline.',
  },
  {
    question: 'Which platforms are supported right now?',
    answer:
      'Windows ships with a one-click installer on GitHub. macOS and Linux run straight from source, with Android coming soon.',
  },
  {
    question: 'What happens when an agent hits a login or captcha?',
    answer:
      'Vizzard detects Turnstile, reCAPTCHA, and sign-in walls automatically, pauses safely, and hands you a live canvas for instant takeover.',
  },
  {
    question: 'How are VPN tunnels and downloads protected?',
    answer:
      'Bind WireGuard, WARP, or Tor per workspace with a fail-closed kill switch, leak guard, and automatic file quarantine.',
  },
  {
    question: 'Where is my browsing data stored?',
    answer:
      'Everything—workspaces, history search, and your AES-256 Password & 2FA Vault—lives locally in your OS folder.',
  },
];

export interface OpenSourceMode {
  name: string;
  badge: string;
  headline: string;
  subtitle: string;
  blurb: string;
  cta: string;
  featured?: boolean;
  action: 'modal' | 'github';
}

export const OPEN_SOURCE_MODES: OpenSourceMode[] = [
  {
    name: 'Direct API Keys',
    badge: 'BYO Keys',
    headline: 'APIs',
    subtitle: 'Gemini · Anthropic · OpenAI',
    blurb:
      'Paste your own Gemini, Anthropic, OpenAI, Ollama, OpenRouter, or Groq key with reasoning effort controls and automatic backup fallbacks.',
    cta: 'Set Up API Keys',
    action: 'modal',
  },
  {
    name: 'Chat Apps via MCP',
    badge: 'MCP Server',
    headline: 'MCP',
    subtitle: 'ChatGPT · Claude · Antigravity',
    blurb:
      'Connect ChatGPT, Claude, and Antigravity straight to your open tabs over Vizzard’s built-in CDP AgentDOM MCP server.',
    cta: 'Connect MCP Apps',
    action: 'modal',
  },
  {
    name: 'Local CLI Agents',
    badge: 'Native CLI',
    headline: 'CLIs',
    subtitle: 'claude · codex · agy · gemini',
    blurb:
      'Run Claude Code, OpenAI Codex / ChatGPT, Antigravity (agy), Gemini, and OpenCode CLIs right inside the browser sidebar with live steering.',
    cta: 'Run Local CLIs',
    featured: true,
    action: 'modal',
  },
  {
    name: 'Free & Open Source',
    badge: 'GitHub',
    headline: '$0',
    subtitle: 'Forever · Zero Subscriptions',
    blurb:
      'Download the Windows installer from GitHub Releases or build on macOS & Linux from source. No credits, no lock-in, 100% local data.',
    cta: 'View on GitHub',
    action: 'github',
  },
];
