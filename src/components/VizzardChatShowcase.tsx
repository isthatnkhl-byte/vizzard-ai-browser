import { useState, type FormEvent } from 'react';
import {
  ArrowRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Copy,
  Check,
  ExternalLink,
  Globe,
  Home,
  MessageSquare,
  Mic,
  Minus,
  Paperclip,
  PanelLeft,
  Plus,
  RotateCw,
  Search,
  Settings,
  ShieldCheck,
  Square,
  Volume2,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { CompanionActivity } from '../three/companionModels';
import { KodaAnimated } from './KodaAnimated';
import { UNSLOP_EASE } from './MotionPrimitives';
import { VizzardLogo } from './VizzardLogo';

type ChatPresetId = 'github' | 'dsavizco';

interface TracePill {
  id: string;
  label: string;
  detail: string;
  icon?: 'github';
}

interface ReplySection {
  heading: string;
  bullets: Array<{ label: string; value: string; code?: string }>;
}

interface SubagentBlock {
  header: string;
  actionLabel: string;
  badge: string;
  title: string;
  subtitle: string;
  taskStatus: string;
  tasks: string[];
}

interface ChatPreset {
  id: ChatPresetId;
  tabLabel: string;
  channel: string;
  status: string;
  title: string;
  prompt: string;
  reasoning?: string;
  reasoningDetail?: string;
  subagent?: SubagentBlock;
  kodaActivity: CompanionActivity;
  linkedTab: string;
  traces: TracePill[];
  intro: string;
  introCode?: string;
  introAfter?: string;
  sections: ReplySection[];
  closing?: string;
  attachedImageSrc: string;
  attachedImageAlt: string;
  attachedHref: string;
}

const MODEL_OPTIONS = [
  { provider: 'Google Gemini', model: 'Gemini 3.5 Flash Lite' },
  { provider: 'Google Gemini', model: 'Gemini 4 Hydrogen' },
  { provider: 'Anthropic', model: 'Claude Sonnet 4.6' },
  { provider: 'Local Ollama', model: 'Qwen3 14B' },
] as const;

const AUTOPILOT_OPTIONS = ['Autopilot', 'Ask necessary', 'Ask before'] as const;
const EFFORT_OPTIONS = ['Low', 'Medium', 'High'] as const;

const KODA_POSE_OPTIONS: Array<{ id: CompanionActivity; label: string }> = [
  { id: 'pointing_right', label: 'Presenting' },
  { id: 'waving_high', label: 'Wave' },
  { id: 'thinking', label: 'Thinking' },
  { id: 'typing', label: 'Typing' },
  { id: 'shield', label: 'Shield' },
  { id: 'dancing', label: 'Dance' },
];

const CHAT_PRESETS: ChatPreset[] = [
  {
    id: 'github',
    tabLabel: 'GitHub Insights',
    channel: 'General',
    status: 'Standby',
    title: 'open github and give me insights of my r...',
    prompt: 'open github and give me insights of my repo on vizzard browser',
    reasoning: 'Synthesizing repository presentation format',
    reasoningDetail:
      'Queried connected GitHub external app, opened github.com in a linked tab, and structured overview, languages, and latest repo commits.',
    kodaActivity: 'pointing_right',
    linkedTab: 'Vizzard — Koda 3D Int...',
    traces: [
      {
        id: 'app-1',
        label: 'Used external app',
        detail: 'GitHub · list_repositories(owner: "isthatnkhl-byte") -> 14 repositories returned',
      },
      {
        id: 'tab-1',
        label: 'Opened a tab',
        detail: 'tab_open("https://github.com") -> Linked to session #general',
      },
      {
        id: 'app-2',
        label: 'Used external app',
        detail: 'GitHub · fetch_repo_activity("vizzard-browser") -> latest commit Dec 18, 2026',
        icon: 'github',
      },
    ],
    intro:
      'GitHub has been successfully opened in your Vizzard browser tab. Here are the insights for your GitHub account (isthatnkhl-byte):',
    sections: [
      {
        heading: 'Account Overview',
        bullets: [
          { label: 'Total Repositories:', value: '14 (11 public, 3 private)' },
          { label: 'Primary Languages:', value: 'TypeScript, JavaScript, C++, HTML' },
          { label: 'Recent:', code: 'vizzard-v1-prototype-website', value: '(Updated: Dec 24, 2026)' },
          { label: 'Recent:', code: 'vizzard-browser', value: '(Updated: Dec 18, 2026, 1 Star)' },
          { label: 'Recent:', code: 'ui-ux-designer', value: '(Private, Updated: Dec 5, 2026)' },
          { label: 'Recent:', code: 'DSA.viz.co', value: '(Updated: Nov 25, 2026, 1 open issue)' },
        ],
      },
    ],
    closing: 'You can explore your repositories and profile directly in the open Vizzard browser tab.',
    attachedImageSrc: '/assets/aistudio/image_e3cd7aec.png',
    attachedImageAlt:
      'Attached GitHub tab returned in Vizzard agent chat showing Controlled by Koda bar',
    attachedHref: 'https://github.com/isthatnkhl-byte',
  },
  {
    id: 'dsavizco',
    tabLabel: 'dsavizco analysis using subagents',
    channel: 'Research',
    status: 'Completed',
    title: 'spawn subagents to research all subpages...',
    prompt: 'spawn subagents to research all subpages of dsavizco',
    kodaActivity: 'searching',
    linkedTab: 'dsavizco.vercel.app',
    subagent: {
      header: 'Delegated 1 subagent',
      actionLabel: 'Close 1 tab',
      badge: 'sub 1',
      title: 'DSA Vizco Explorer',
      subtitle: 'read page',
      taskStatus: '3/3 tasks',
      tasks: [
        'Mapped all navigation header links and interactive subpages',
        'Audited AI learning studio, whiteboard, and C++20 compiler sandbox',
        'Verified workspace key vault and legal / privacy disclosures',
      ],
    },
    traces: [],
    intro: 'Based on the exploration of DSA Vizco (',
    introCode: 'https://dsavizco.vercel.app',
    introAfter: '), here is a comprehensive research summary of all subpages, sections, and platform features:',
    sections: [
      {
        heading: '1. Main Navigation Header Links & Subpages',
        bullets: [
          { label: 'Overview:', value: 'Dashboard overview and platform introduction.' },
          {
            label: 'Problems:',
            value:
              'Catalog of 1,500+ interactive data structure and algorithmic problems with difficulty ratings, company tags (Meta, Amazon, Google, etc.), and test cases.',
          },
          {
            label: 'DSA Sheets:',
            value:
              "Curated roadmaps (Blind 75, Grind 75, Striver's A2Z, NeetCode 150, Love Babbar 450, etc.).",
          },
          {
            label: 'Visualizer:',
            value: 'Step-by-step interactive algorithm and memory pointer trace visualizer.',
          },
          {
            label: 'AI Learning:',
            value: 'AI-assisted learning whiteboard, notes, and Socratic study tools.',
          },
          {
            label: 'Compiler:',
            value: 'Sandboxed C++20 compiler and multi-language code execution environment.',
          },
          {
            label: 'Interview:',
            value: 'Live interview simulator and real-time coding assessment tools.',
          },
        ],
      },
      {
        heading: '2. Platform Sections & Sub-features',
        bullets: [
          {
            label: 'AI Notes & Handwritten PDF:',
            value: 'AI-generated notes and algorithmic breakdown documents.',
          },
          {
            label: 'AI Learning Whiteboard:',
            value: 'Interactive visual workspace for logic planning.',
          },
          {
            label: 'Interactive Playground:',
            value: 'Sandbox environment for testing algorithms.',
          },
          {
            label: 'C++20 Compiler Sandbox:',
            value: 'Dedicated code editor and compiler environment.',
          },
        ],
      },
      {
        heading: '3. Account & Workspace',
        bullets: [
          { label: 'Profile & Telemetry Hub:', value: 'User progress tracking and telemetry.' },
          { label: 'Sign In with Google:', value: 'Authentication integration.' },
          {
            label: 'GEMINI Key Vault:',
            value: 'Personal API key management persisted via Firebase + AES-256-GCM encryption.',
          },
          { label: 'AI Notes Bag:', value: 'Quick storage drawer for saved AI notes and annotations.' },
        ],
      },
      {
        heading: '4. Legal & Privacy Pages',
        bullets: [
          {
            label: 'Terms & Fair Use Notice:',
            value: '17 U.S.C. § 107 educational fair use disclosures.',
          },
          {
            label: 'Privacy & Security Policy:',
            value: 'Data handling and local media privacy details.',
          },
          { label: 'Cookie & Storage Policy:', value: 'Cookie usage and storage policies.' },
        ],
      },
    ],
    attachedImageSrc: '/assets/aistudio/image_01b04536.png',
    attachedImageAlt:
      'Attached DSA Vizco tab returned by Koda subagent showing Controlled by Koda bar',
    attachedHref: 'https://dsavizco.vercel.app',
  },
];

function GithubMark({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

function DsaVizcoMark({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id="dsaVizcoBgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0e1320" />
          <stop offset="100%" stopColor="#070a12" />
        </linearGradient>
        <linearGradient id="dsaVizcoBorderGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f43f5e" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#be123c" stopOpacity="0.2" />
        </linearGradient>
      </defs>
      <rect
        x="1"
        y="1"
        width="62"
        height="62"
        rx="16"
        fill="url(#dsaVizcoBgGrad)"
        stroke="url(#dsaVizcoBorderGrad)"
        strokeWidth="2"
      />
      <g transform="translate(7, 5.5) scale(0.50)">
        <g transform="translate(3.5, 4.5)" opacity="0.35">
          <path d="M 22 33 L 5 50 L 26 67" fill="none" stroke="#000000" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 78 33 L 95 50 L 74 67" fill="none" stroke="#000000" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="31" y1="90" x2="69" y2="10" stroke="#000000" strokeWidth="7" strokeLinecap="round" />
          <polygon points="22,33 78,33 74,67 26,67" fill="#000000" />
        </g>
        <g transform="translate(1.8, 2.2)" opacity="0.6">
          <path d="M 22 33 L 5 50 L 26 67" fill="none" stroke="#be123c" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 78 33 L 95 50 L 74 67" fill="none" stroke="#be123c" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="31" y1="90" x2="69" y2="10" stroke="#be123c" strokeWidth="6.5" strokeLinecap="round" />
          <polygon points="22,33 78,33 74,67 26,67" fill="#be123c" />
        </g>
        <path d="M 22 33 L 5 50 L 26 67" fill="none" stroke="#e11d48" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 78 33 L 95 50 L 74 67" fill="none" stroke="#e11d48" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="31" y1="90" x2="69" y2="10" stroke="#e11d48" strokeWidth="6.5" strokeLinecap="round" />
        <polygon points="22,33 78,33 74,67 26,67" fill="#e11d48" />
        <rect x="39.5" y="44" width="5.5" height="12" rx="2.75" fill="#ffffff" />
        <rect x="55" y="44" width="5.5" height="12" rx="2.75" fill="#ffffff" />
      </g>
    </svg>
  );
}

interface VizzardChatShowcaseProps {
  variant?: 'full' | 'compact';
  onOpenDownload?: (platform?: 'android' | 'macos' | 'windows') => void;
  onTryLive?: () => void;
  selectedId?: string;
}

function mapCompanionToPreset(id?: string): ChatPresetId {
  if (id === 'vex' || id === 'rhea') return 'dsavizco';
  return 'github';
}

export function VizzardChatShowcase({
  variant = 'full',
  onOpenDownload,
  onTryLive,
  selectedId,
}: VizzardChatShowcaseProps) {
  const [presetId, setPresetId] = useState<ChatPresetId>(() => mapCompanionToPreset(selectedId));
  const [modelIdx, setModelIdx] = useState(0);
  const [autopilotIdx, setAutopilotIdx] = useState(0);
  const [effortIdx, setEffortIdx] = useState(1);
  const [openReasoning, setOpenReasoning] = useState(false);
  const [openSubagent, setOpenSubagent] = useState(false);
  const [subagentClosed, setSubagentClosed] = useState(false);
  const [openTraceId, setOpenTraceId] = useState<string | null>(null);
  const [appsOpen, setAppsOpen] = useState(false);
  const [poseMenuOpen, setPoseMenuOpen] = useState(false);
  const [poseOverride, setPoseOverride] = useState<CompanionActivity | null>(null);
  const [copied, setCopied] = useState(false);
  const [takenOver, setTakenOver] = useState(false);
  const [ttsOn, setTtsOn] = useState(true);
  const [draft, setDraft] = useState('');
  const [followUps, setFollowUps] = useState<Array<{ q: string; a: string }>>([]);

  const preset = CHAT_PRESETS.find((p) => p.id === presetId) ?? CHAT_PRESETS[0];
  const activeModel = MODEL_OPTIONS[modelIdx];
  const activeKodaActivity = poseOverride ?? preset.kodaActivity;

  const handleSwitchPreset = (id: ChatPresetId) => {
    setPresetId(id);
    setPoseOverride(null);
    setPoseMenuOpen(false);
    setOpenReasoning(false);
    setOpenSubagent(false);
    setSubagentClosed(false);
    setOpenTraceId(null);
    setFollowUps([]);
    setTakenOver(false);
  };

  const handleCopy = () => {
    try {
      const body = preset.sections
        .map(
          (sec) =>
            `### ${sec.heading}\n${sec.bullets
              .map((b) => `- ${b.label} ${b.code ?? ''} ${b.value}`.replace(/\s+/g, ' ').trim())
              .join('\n')}`
        )
        .join('\n\n');
      void navigator.clipboard?.writeText(
        `${preset.intro}${preset.introCode ?? ''}${preset.introAfter ?? ''}\n\n${body}`
      );
    } catch {
      // Ignore clipboard failures in restricted iframes
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const handleSend = (e: FormEvent) => {
    e.preventDefault();
    const q = draft.trim();
    if (!q) return;
    setFollowUps((prev) => [
      ...prev.slice(-1),
      {
        q,
        a: `Queued inside ${preset.linkedTab} via ${activeModel.model} (${AUTOPILOT_OPTIONS[autopilotIdx]} · ${EFFORT_OPTIONS[effortIdx]}).`,
      },
    ]);
    setDraft('');
  };

  if (variant === 'compact') {
    return (
      <div className="rounded-[18px] overflow-hidden border border-[#E8CFD9] dark:border-[#3A2B32] bg-[#FAF9FA] dark:bg-[#171316] shadow-[0_8px_24px_rgba(29,29,27,0.06)]">
        {/* Blush mini top chrome */}
        <div className="px-3 py-2 bg-[#FCEBF1] dark:bg-[#241A1F] border-b border-[#F1D5E1] dark:border-[#382730] flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 min-w-0">
            <VizzardLogo className="w-4 h-4 shrink-0" />
            <span className="text-[11px] font-semibold text-[#1D1D1B] dark:text-[#F7F4F0]">
              Vizzard
            </span>
            <span className="px-1.5 py-0.5 rounded-full bg-[#F8C8DC] dark:bg-[#4B2838] text-[9.5px] font-semibold text-[#7A2347] dark:text-[#F8C8DC]">
              v1.5.7
            </span>
          </div>
          <div className="px-3 py-0.5 rounded-full bg-white dark:bg-[#181416] border border-[#F4A7C6] text-[10.5px] text-[#1D1D1B]/75 dark:text-[#F7F4F0]/75 truncate">
            vizzard://chat
          </div>
          <span className="text-[10px] text-[#226B41] dark:text-[#86E5AD] font-medium shrink-0">
            {takenOver ? 'Paused' : 'Autopilot'}
          </span>
        </div>

        {/* Mini chat body */}
        <div className="p-3.5 space-y-2.5">
          <div className="flex justify-end">
            <div className="max-w-[88%] rounded-[12px] bg-[#EDFDF3] dark:bg-[#12261B] border border-[#C6EED6] dark:border-[#245238] px-3 py-2 text-[11.5px] text-[#1D1D1B] dark:text-[#F7F4F0]">
              open github and give me insights of my repo
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white dark:bg-[#221D20] border border-[#E5E2E6] dark:border-[#342C31] text-[10.5px] text-[#1D1D1B]/75 dark:text-[#F7F4F0]/75">
              Used external app
              <ChevronDown className="w-3 h-3 opacity-60" />
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white dark:bg-[#221D20] border border-[#E5E2E6] dark:border-[#342C31] text-[10.5px] text-[#1D1D1B]/75 dark:text-[#F7F4F0]/75">
              Opened a tab
              <ChevronDown className="w-3 h-3 opacity-60" />
            </span>
            <GithubMark className="w-3.5 h-3.5 text-[#1D1D1B] dark:text-[#F7F4F0]" />
          </div>

          <div className="rounded-[12px] overflow-hidden border border-[#E8E5E8] dark:border-[#30292D] bg-white shadow-xs">
            <img
              src="/assets/aistudio/image_e3cd7aec.png"
              alt="Attached GitHub tab preview returned in Vizzard agent chat showing Controlled by Koda takeover bar"
              width={546}
              height={396}
              draggable={false}
              loading="lazy"
              decoding="async"
              className="w-full h-auto block select-none"
            />
          </div>

          <div className="flex items-center justify-between gap-2 text-[10.5px] px-0.5">
            <span className="text-[#1D1D1B]/65 dark:text-[#F7F4F0]/65 truncate">
              {takenOver ? 'Paused at human takeover' : 'isthatnkhl-byte · 14 repos attached'}
            </span>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => setTakenOver((prev) => !prev)}
                className="h-6 px-2.5 rounded-full bg-[#FAF8F9] dark:bg-[#282226] border border-[#E5E2E6] dark:border-[#3A3036] text-[10px] font-medium text-[#1D1D1B] dark:text-[#F7F4F0] cursor-pointer hover:opacity-85"
              >
                {takenOver ? 'Hand back' : 'Take over'}
              </button>
              {onTryLive && (
                <button
                  type="button"
                  onClick={onTryLive}
                  className="h-6 px-2.5 rounded-full bg-[#F3B9D1] dark:bg-[#6A354B] text-[#4C1A2F] dark:text-[#FFE4EF] text-[10px] font-semibold cursor-pointer hover:opacity-90"
                >
                  Open
                </button>
              )}
            </div>
          </div>

          {/* Mini composer pill */}
          <div className="rounded-[12px] bg-white dark:bg-[#1E1A1C] border border-[#E8E5E8] dark:border-[#30292D] px-2.5 py-1.5 flex items-center justify-between gap-2 text-[10.5px]">
            <div className="flex items-center gap-1.5 min-w-0">
              <span className="px-2 py-0.5 rounded-full border border-[#E2DFE4] dark:border-[#352E32] text-[#1D1D1B]/70 dark:text-[#F7F4F0]/70">
                / Skills
              </span>
              <span className="px-2 py-0.5 rounded-full bg-[#E6FBF0] dark:bg-[#152E21] border border-[#A8E6C3] dark:border-[#245A3D] text-[#1E6B42] dark:text-[#86E5AD] font-medium">
                Autopilot
              </span>
              <span className="hidden sm:inline px-2 py-0.5 rounded-full border border-[#E2DFE4] dark:border-[#352E32] text-[#1D1D1B]/70 dark:text-[#F7F4F0]/70">
                Medium
              </span>
            </div>
            <span className="px-2.5 py-1 rounded-[8px] bg-[#F3B9D1] dark:bg-[#6A354B] text-white font-semibold inline-flex items-center gap-1 shrink-0">
              Send <ArrowRight className="w-3 h-3" />
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-[18px] sm:rounded-[24px] overflow-hidden border border-[#FFFCF5]/45 dark:border-[#FAF4EB]/12 ring-1 ring-[#2D201A]/8 dark:ring-black/30 bg-[#FAFAFB] dark:bg-[#141113] shadow-[0_28px_72px_rgba(140,46,16,0.22)] dark:shadow-[0_32px_80px_rgba(0,0,0,0.62)]">
      {/* 1. REAL PASTEL-BLUSH VIZZARD TITLE BAR */}
      <div className="h-10 px-3.5 sm:px-4 bg-[#FCEBF1] dark:bg-[#22181D] border-b border-[#F2D8E3] dark:border-[#33242B] flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <VizzardLogo className="w-5 h-5" />
          <span className="text-[13px] font-semibold tracking-[-0.015em] text-[#1D1D1B] dark:text-[#F7F4F0]">
            Vizzard
          </span>
          <span className="px-2 py-0.5 rounded-full bg-[#F8C8DC] dark:bg-[#4B2838] text-[10.5px] font-semibold text-[#7A2347] dark:text-[#F9CBE0]">
            v1.5.7
          </span>
        </div>

        <span className="sm:hidden text-[11px] font-arch font-semibold text-[#7A2347]/85 dark:text-[#F8C8DC]/85">
          {preset.channel} · {preset.status}
        </span>

        <div className="hidden sm:flex items-center gap-4 text-[#1D1D1B]/60 dark:text-[#F7F4F0]/60">
          <span className="w-6 h-6 rounded-full bg-[#F7DCE7] dark:bg-[#312229] flex items-center justify-center">
            <ChevronLeft className="w-3.5 h-3.5" />
          </span>
          <Minus className="w-3.5 h-3.5" />
          <Square className="w-3 h-3" />
          <X className="w-3.5 h-3.5" />
        </div>
      </div>

      <div className="flex min-h-[540px] sm:min-h-[640px]">
        {/* 2. REAL LEFT VERTICAL ICON RAIL */}
        <aside
          aria-hidden="true"
          className="hidden sm:flex flex-col items-center justify-between w-[52px] py-3 bg-[#F9DDE8] dark:bg-[#1D1418] border-r border-[#F0CCD9] dark:border-[#302128] shrink-0"
        >
          <div className="flex flex-col items-center gap-2.5">
            <span className="w-8 h-8 rounded-[10px] bg-white/75 dark:bg-white/10 flex items-center justify-center text-[#1D1D1B]/70 dark:text-[#F7F4F0]/75">
              <Globe className="w-4 h-4" />
            </span>
            <span className="w-8 h-8 rounded-[10px] bg-white/60 dark:bg-white/5 flex items-center justify-center text-[#C81E3A]">
              <ShieldCheck className="w-4 h-4" />
            </span>
            <span className="w-8 h-8 rounded-[10px] bg-[#F5CBE0] dark:bg-[#492738] border border-[#E6AFC8] dark:border-[#6B3850] flex items-center justify-center text-[#8B2A55] dark:text-[#F9CBE0]">
              <MessageSquare className="w-4 h-4" />
            </span>

            <div className="w-5 h-px bg-[#E5B8CB] dark:bg-[#3F2A33] my-0.5" />

            {/* Pinned web apps matching screenshot */}
            <span className="w-8 h-8 rounded-full bg-white dark:bg-[#2A2226] flex items-center justify-center text-[12px] font-bold text-[#2563EB] shadow-xs">
              S
            </span>
            <span className="relative w-8 h-8 rounded-full bg-white dark:bg-[#2A2226] flex items-center justify-center text-[10px] font-bold text-[#4F46E5] shadow-xs">
              R
              <span className="absolute -bottom-0.5 -right-1 px-1 rounded-full bg-[#DC2626] text-[8.5px] font-bold text-white leading-[13px]">
                136
              </span>
            </span>
            <span className="w-8 h-8 rounded-full bg-white dark:bg-[#2A2226] flex items-center justify-center text-[#1D1D1B] dark:text-[#F7F4F0] shadow-xs">
              <GithubMark className="w-4 h-4" />
            </span>
            <span className="w-8 h-8 rounded-full bg-white/75 dark:bg-white/10 flex items-center justify-center text-[#1D1D1B]/70 dark:text-[#F7F4F0]/70">
              <Plus className="w-4 h-4" />
            </span>
          </div>

          <div className="flex flex-col items-center gap-2">
            <span className="w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-semibold text-[#1D1D1B]/55 dark:text-[#F7F4F0]/55">
              ••
            </span>
            <span className="w-7 h-7 rounded-full bg-[#16A34A] text-white text-[11px] font-semibold flex items-center justify-center">
              N
            </span>
          </div>
        </aside>

        {/* 3. RIGHT WORKSPACE: OMNIBOX + SUB-HEADER + COMPANION RAIL + CHAT */}
        <div className="flex-1 min-w-0 flex flex-col">
          {/* Omnibox Bar */}
          <div className="px-3 sm:px-5 py-2.5 bg-[#FFFBFD] dark:bg-[#191417] border-b border-[#EFE2E8] dark:border-[#2C2227] flex items-center gap-3">
            <div className="hidden md:flex items-center gap-2 text-[#1D1D1B]/55 dark:text-[#F7F4F0]/55">
              <PanelLeft className="w-4 h-4" />
              <ChevronLeft className="w-4 h-4 opacity-45" />
              <ChevronRight className="w-4 h-4 opacity-45" />
              <RotateCw className="w-3.5 h-3.5" />
              <Home className="w-3.5 h-3.5" />
            </div>

            <div className="flex-1 max-w-[680px] mx-auto h-9 px-3.5 rounded-full bg-white dark:bg-[#141113] border border-[#F3A8C7] dark:border-[#7B4058] shadow-[0_0_0_3px_rgba(243,168,199,0.22)] dark:shadow-[0_0_0_3px_rgba(243,168,199,0.12)] flex items-center gap-2 text-[13px] text-[#1D1D1B]/85 dark:text-[#F7F4F0]/90">
              <Search className="w-3.5 h-3.5 text-[#1D1D1B]/45 dark:text-[#F7F4F0]/45 shrink-0" />
              <span className="font-normal truncate">vizzard://chat</span>
            </div>

            <div className="hidden md:block w-[92px]" aria-hidden="true" />
          </div>

          {/* Sub-Header (General · Standby · Model selector · + New chat) */}
          <div className="px-3 sm:px-5 py-2.5 bg-white dark:bg-[#171316] border-b border-[#ECEAEC] dark:border-[#2A2428] flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-2 sm:gap-2.5">
            <div className="flex items-center gap-2 sm:gap-2.5 min-w-0">
              <span className="hidden sm:inline-block px-2.5 py-0.5 rounded-[7px] bg-[#F5F5F6] dark:bg-[#252024] border border-[#E4E4E7] dark:border-[#362E34] text-[12px] font-semibold text-[#1D1D1B] dark:text-[#F7F4F0]">
                {preset.channel}
              </span>
              <span className="hidden sm:inline-block text-[12px] text-[#1D1D1B]/48 dark:text-[#F7F4F0]/48">
                {preset.status}
              </span>
              <span className="text-[12.5px] sm:text-[13px] font-medium text-[#1D1D1B] dark:text-[#F7F4F0] truncate max-w-full sm:max-w-[320px]">
                {preset.title}
              </span>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0 min-w-0">
              <button
                type="button"
                onClick={() => setModelIdx((i) => (i + 1) % MODEL_OPTIONS.length)}
                className="flex-1 sm:flex-initial min-w-0 min-h-[40px] sm:min-h-0 sm:h-8 px-2.5 sm:px-3 rounded-[9px] bg-[#FAFAFB] dark:bg-[#211C1F] border border-[#E4E4E7] dark:border-[#352C31] text-[11.5px] sm:text-[12px] font-medium text-[#1D1D1B] dark:text-[#F7F4F0] inline-flex items-center justify-between sm:justify-start gap-1.5 sm:gap-2 hover:bg-[#F4F1F3] dark:hover:bg-[#2A2327] cursor-pointer"
                title="Switch AI provider & model"
              >
                <span className="hidden sm:inline truncate">{activeModel.provider}</span>
                <ChevronDown className="hidden sm:inline w-3.5 h-3.5 opacity-55" />
                <span className="hidden sm:inline text-[#1D1D1B]/30 dark:text-[#F7F4F0]/30">/</span>
                <span className="truncate max-w-none sm:max-w-[140px]">{activeModel.model}</span>
                <ChevronDown className="w-3.5 h-3.5 opacity-55 shrink-0" />
              </button>

              <button
                type="button"
                onClick={() => handleSwitchPreset(preset.id)}
                className="min-h-[40px] sm:min-h-0 sm:h-8 px-3 rounded-[9px] bg-white dark:bg-[#211C1F] border border-[#E4E4E7] dark:border-[#352C31] text-[12px] font-medium text-[#1D1D1B] dark:text-[#F7F4F0] inline-flex items-center gap-1 hover:bg-[#F4F1F3] dark:hover:bg-[#2A2327] cursor-pointer shrink-0"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>New chat</span>
              </button>

              <button
                type="button"
                onClick={() => onOpenDownload?.()}
                aria-label="Download Vizzard"
                className="w-[40px] h-[40px] sm:w-8 sm:h-8 rounded-[9px] flex items-center justify-center text-[#1D1D1B]/60 dark:text-[#F7F4F0]/60 hover:bg-[#F4F1F3] dark:hover:bg-[#2A2327] cursor-pointer shrink-0"
              >
                <Settings className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Mobile / Android Top Session Switcher so users can flip chats immediately without scrolling down */}
          <div className="lg:hidden px-3 py-2 bg-[#FFFBFD] dark:bg-[#191417] border-b border-[#EFE2E8] dark:border-[#2C2227] grid grid-cols-2 gap-1.5">
            {CHAT_PRESETS.map((p) => {
              const active = p.id === presetId;
              return (
                <button
                  key={`top-mob-${p.id}`}
                  type="button"
                  onClick={() => handleSwitchPreset(p.id)}
                  className={`min-h-[38px] px-2.5 rounded-[10px] text-[11.5px] font-medium truncate transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#FCEBF1] dark:bg-[#3A222D] text-[#7A2347] dark:text-[#F8C8DC] border border-[#F0AECA]/60 dark:border-[#6A354B]'
                      : 'bg-white dark:bg-[#221D20] text-[#1D1D1B]/68 dark:text-[#F7F4F0]/68 border border-[#E6E4E8] dark:border-[#322A2F]'
                  }`}
                >
                  {p.tabLabel}
                </button>
              );
            })}
          </div>

          {/* Main 2-Column Chat Interior */}
          <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 bg-[#FAFAFA] dark:bg-[#141214]">
            {/* Left Companion Panel (Koda + Linked tab + External Apps) */}
            <div className="lg:col-span-3 p-3 sm:p-4 border-b lg:border-b-0 lg:border-r border-[#EAE7EA] dark:border-[#292327] bg-white dark:bg-[#171316] flex flex-row lg:flex-col items-center justify-between lg:justify-start gap-2.5 sm:gap-3">
              <div className="relative flex flex-col items-center w-auto lg:w-full shrink-0">
                <div className="relative w-20 h-24 sm:w-36 sm:h-40 lg:w-44 lg:h-52 flex items-end justify-center">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-3 bottom-3 top-6 rounded-full opacity-80 dark:opacity-45"
                    style={{
                      background:
                        'radial-gradient(ellipse at 50% 56%, rgba(248, 200, 220, 0.36) 0%, rgba(248, 200, 220, 0.08) 56%, transparent 78%)',
                    }}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-1.5 left-1/2 -translate-x-1/2 w-24 h-3 rounded-full opacity-28 dark:opacity-55"
                    style={{
                      background: 'radial-gradient(ellipse, rgba(29,29,27,0.5) 0%, transparent 75%)',
                    }}
                  />
                  <KodaAnimated
                    activity={activeKodaActivity}
                    pose="full"
                    ariaLabel={`Koda companion in ${preset.tabLabel}`}
                    className="relative z-10 w-full h-full"
                    onSelect={() => {
                      const idx = KODA_POSE_OPTIONS.findIndex((o) => o.id === activeKodaActivity);
                      const next = KODA_POSE_OPTIONS[(idx + 1) % KODA_POSE_OPTIONS.length];
                      setPoseOverride(next.id);
                    }}
                  />
                </div>
                <button
                  type="button"
                  onClick={() => setPoseMenuOpen((v) => !v)}
                  className="mt-1 h-8 px-3.5 rounded-[9px] bg-white dark:bg-[#221D20] border border-[#E4E4E7] dark:border-[#342B30] text-[12.5px] font-medium text-[#1D1D1B] dark:text-[#F7F4F0] inline-flex items-center gap-1.5 shadow-xs hover:bg-[#F7F4F6] dark:hover:bg-[#2A2428] cursor-pointer"
                >
                  <span>Koda</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 opacity-60 transition-transform ${poseMenuOpen ? 'rotate-180' : ''}`}
                  />
                </button>
                <AnimatePresence>
                  {poseMenuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 4, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 4, scale: 0.97 }}
                      transition={{ duration: 0.16, ease: UNSLOP_EASE }}
                      className="absolute top-full mt-2 z-30 w-36 rounded-[12px] bg-white dark:bg-[#221D20] border border-[#E6E4E8] dark:border-[#352C31] p-1.5 shadow-lg grid grid-cols-1 gap-0.5"
                    >
                      {KODA_POSE_OPTIONS.map((opt) => {
                        const isActive = activeKodaActivity === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => {
                              setPoseOverride(opt.id);
                              setPoseMenuOpen(false);
                            }}
                            className={`text-left px-2.5 py-1.5 rounded-[8px] text-[12px] font-medium transition-colors cursor-pointer ${
                              isActive
                                ? 'bg-[#FCEBF1] dark:bg-[#3A222D] text-[#7A2347] dark:text-[#F8C8DC]'
                                : 'text-[#1D1D1B]/78 dark:text-[#F7F4F0]/78 hover:bg-[#F5F3F5] dark:hover:bg-[#2B2428]'
                            }`}
                          >
                            {opt.label}
                          </button>
                        );
                      })}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="flex-1 lg:flex-none w-full space-y-2.5 lg:mt-4">
                <div className="rounded-[12px] bg-[#FAFAFB] dark:bg-[#1F1A1D] border border-[#ECEAEC] dark:border-[#31282D] p-3">
                  <p className="text-[11px] font-medium text-[#1D1D1B]/52 dark:text-[#F7F4F0]/52 mb-1">
                    Linked tab
                  </p>
                  <div className="flex items-center justify-between gap-2 text-[12px]">
                    <span className="inline-flex items-center gap-1.5 min-w-0">
                      <VizzardLogo className="w-4 h-4 shrink-0" />
                      <span className="text-[#1D1D1B] dark:text-[#F7F4F0] truncate">
                        {preset.linkedTab}
                      </span>
                    </span>
                    <ExternalLink className="w-3.5 h-3.5 text-[#1D1D1B]/45 dark:text-[#F7F4F0]/45 shrink-0" />
                  </div>
                </div>

                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setAppsOpen((v) => !v)}
                    className="w-full h-9 px-3 rounded-[10px] bg-white dark:bg-[#1F1A1D] border border-[#E6E4E8] dark:border-[#31282D] text-[12px] font-medium text-[#1D1D1B]/82 dark:text-[#F7F4F0]/82 inline-flex items-center justify-center gap-1.5 hover:bg-[#F5F3F5] dark:hover:bg-[#292226] cursor-pointer"
                  >
                    <span>External Apps (2)</span>
                  </button>
                  <AnimatePresence>
                    {appsOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 4 }}
                        transition={{ duration: 0.16, ease: UNSLOP_EASE }}
                        className="mt-1.5 rounded-[10px] bg-white dark:bg-[#221D20] border border-[#E6E4E8] dark:border-[#352C31] p-2 text-[11.5px] space-y-1.5 shadow-lg"
                      >
                        <div className="flex items-center justify-between px-2 py-1 rounded-[7px] bg-[#F7F5F8] dark:bg-[#2B2428]">
                          <span className="inline-flex items-center gap-1.5 font-medium">
                            <GithubMark className="w-3.5 h-3.5" />
                            GitHub
                          </span>
                          <span className="text-[#16A34A] text-[10.5px]">Connected</span>
                        </div>
                        <div className="flex items-center justify-between px-2 py-1 rounded-[7px] bg-[#F7F5F8] dark:bg-[#2B2428]">
                          <span className="font-medium">Document Studio</span>
                          <span className="text-[#16A34A] text-[10.5px]">Local</span>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Preset switcher tabs inside rail */}
                <div className="hidden lg:flex flex-col gap-1 pt-2 border-t border-[#EFECEF] dark:border-[#2A2327]">
                  <p className="text-[10.5px] text-[#1D1D1B]/42 dark:text-[#F7F4F0]/42 px-1 pb-0.5">
                    Try another chat
                  </p>
                  {CHAT_PRESETS.map((p) => {
                    const active = p.id === presetId;
                    return (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => handleSwitchPreset(p.id)}
                        className={`text-left px-2.5 py-2 rounded-[8px] text-[12px] leading-[1.3] font-medium transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#FCEBF1] dark:bg-[#3A222D] text-[#7A2347] dark:text-[#F8C8DC]'
                            : 'text-[#1D1D1B]/65 dark:text-[#F7F4F0]/65 hover:bg-[#F5F3F5] dark:hover:bg-[#241E22]'
                        }`}
                      >
                        {p.tabLabel}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Conversation Stream + Composer */}
            <div className="lg:col-span-9 p-4 sm:p-6 flex flex-col justify-between gap-4">
              <AnimatePresence mode="wait">
                <motion.div
                  key={preset.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.24, ease: UNSLOP_EASE }}
                  className="space-y-3"
                >
                  {/* Mint-green user message bubble */}
                  <div className="flex justify-end">
                    <div className="max-w-[85%] rounded-[14px] bg-[#EDFDF3] dark:bg-[#12261B] border border-[#C6EED6] dark:border-[#25523A] px-4 py-3 text-right">
                      <p className="text-[13.5px] sm:text-[14px] text-[#1D1D1B] dark:text-[#F7F4F0] leading-[1.45]">
                        {preset.prompt}
                      </p>
                      <span className="mt-1 block text-[11px] text-[#1D1D1B]/45 dark:text-[#F7F4F0]/45">
                        Sent now
                      </span>
                    </div>
                  </div>

                  {/* Native theme-synced subagent delegation view matching exact layout */}
                  {preset.subagent && (
                    <div className="space-y-2 pt-0.5 bg-transparent">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[13px] font-semibold tracking-[-0.01em] text-[#1D1D1B] dark:text-[#F4F1F3]">
                          {preset.subagent.header}
                        </span>
                        <button
                          type="button"
                          onClick={() => setSubagentClosed((v) => !v)}
                          className="h-6 px-2.5 rounded-full bg-transparent border border-[#DCDDE3] dark:border-[#383036] text-[11px] font-medium text-[#1D1D1B]/72 dark:text-[#F4F1F3]/72 hover:bg-[#1D1D1B]/[0.04] dark:hover:bg-white/[0.06] cursor-pointer transition-colors"
                        >
                          {subagentClosed ? 'Open 1 tab' : preset.subagent.actionLabel}
                        </button>
                      </div>

                      <div className="relative pl-5 pb-1 flex items-center gap-3">
                        {/* Continuous vertical tree line running past bottom of sub 1 pill */}
                        <div
                          aria-hidden="true"
                          className="absolute left-[7px] top-[-6px] bottom-[-2px] w-px bg-[#CFD4DC] dark:bg-[#3A3238]"
                        />
                        {/* Horizontal connector tick into circular Koda avatar */}
                        <div
                          aria-hidden="true"
                          className="absolute left-[7px] top-[calc(50%-4px)] w-3.5 h-px bg-[#CFD4DC] dark:bg-[#3A3238]"
                        />

                        {/* Circular Koda bust avatar badge with overlapping sub 1 pill */}
                        <div className="relative shrink-0 pb-2">
                          <div className="w-[52px] h-[52px] rounded-full bg-[#F1F3F6] dark:bg-[#231D21] border border-[#D8DCE4] dark:border-[#3C333A] overflow-hidden flex items-center justify-center">
                            <KodaAnimated
                              activity="searching"
                              pose="bust"
                              interactive={false}
                              ariaLabel="Koda subagent 1"
                              className="w-[58px] h-[58px] translate-y-1.5"
                            />
                          </div>
                          <span className="absolute bottom-0 left-1/2 -translate-x-1/2 px-2 py-[1px] rounded-full bg-[#FAFAFA] dark:bg-[#1D181B] border border-[#D5D9E1] dark:border-[#3E353C] text-[10px] font-semibold text-[#1D1D1B]/82 dark:text-[#F4F1F3]/88 whitespace-nowrap leading-[14px]">
                            {preset.subagent.badge}
                          </span>
                        </div>

                        {/* Full-rounded theme-synced subagent task capsule */}
                        <div className="flex-1 min-w-0 -mt-1">
                          <button
                            type="button"
                            onClick={() => setOpenSubagent((v) => !v)}
                            className="w-full rounded-[16px] sm:rounded-full bg-white dark:bg-[#1D181B] border border-[#E2E5EC] dark:border-[#332B31] px-3.5 sm:px-4 py-2.5 sm:py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-3 text-left transition-colors hover:bg-[#F7F8FA] dark:hover:bg-[#241E22] cursor-pointer"
                          >
                            <div className="flex items-center gap-2 sm:gap-2.5 min-w-0">
                              <DsaVizcoMark className="w-5 h-5 shrink-0" />
                              <span className="text-[12.5px] sm:text-[13px] truncate">
                                <span className="font-semibold text-[#1D1D1B] dark:text-[#F4F1F3]">
                                  {preset.subagent.title}
                                </span>
                                <span className="mx-1.5 text-[#1D1D1B]/38 dark:text-[#F4F1F3]/38">
                                  ·
                                </span>
                                <span className="text-[#1D1D1B]/68 dark:text-[#F4F1F3]/68">
                                  {preset.subagent.subtitle}
                                </span>
                              </span>
                            </div>

                            <span className="inline-flex items-center gap-1.5 text-[11.5px] sm:text-[12px] font-medium text-[#16A34A] dark:text-[#4ADE80] shrink-0">
                              <Check className="w-3.5 h-3.5" />
                              <span>{preset.subagent.taskStatus}</span>
                              <ChevronDown
                                className={`w-3.5 h-3.5 text-[#1D1D1B]/45 dark:text-[#F4F1F3]/45 transition-transform ${openSubagent ? 'rotate-180' : ''}`}
                              />
                            </span>
                          </button>
                        </div>
                      </div>

                      {openSubagent && (
                        <ul className="ml-5 rounded-[12px] bg-white/80 dark:bg-[#1D181B]/90 border border-[#E6E4E8] dark:border-[#322A2F] px-3.5 py-2.5 space-y-1.5 text-[11.5px] text-[#1D1D1B]/78 dark:text-[#F4F1F3]/78">
                          {preset.subagent.tasks.map((task) => (
                            <li key={task} className="flex items-center gap-2">
                              <Check className="w-3 h-3 text-[#16A34A] dark:text-[#4ADE80] shrink-0" />
                              <span>{task}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  )}

                  {/* Reasoning trace toggle */}
                  {preset.reasoning && (
                    <div className="space-y-1.5">
                      <button
                        type="button"
                        onClick={() => setOpenReasoning((v) => !v)}
                        className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#1D1D1B]/72 dark:text-[#F7F4F0]/72 hover:text-[#1D1D1B] dark:hover:text-white cursor-pointer"
                      >
                        <span className="w-4 h-4 rounded-full border border-[#D4D2D6] dark:border-[#3A3237] flex items-center justify-center text-[9px]">
                          •
                        </span>
                        <span>{preset.reasoning}</span>
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform ${openReasoning ? 'rotate-180' : ''}`}
                        />
                      </button>
                      {openReasoning && preset.reasoningDetail && (
                        <p className="text-[12px] text-[#1D1D1B]/60 dark:text-[#F7F4F0]/60 pl-5 max-w-[60ch]">
                          {preset.reasoningDetail}
                        </p>
                      )}
                    </div>
                  )}

                  {/* Tool trace pills */}
                  {preset.traces.length > 0 && (
                    <>
                      <div className="flex flex-wrap items-center gap-2">
                        {preset.traces.map((tr) => {
                          const isOpen = openTraceId === tr.id;
                          return (
                            <button
                              key={tr.id}
                              type="button"
                              onClick={() => setOpenTraceId(isOpen ? null : tr.id)}
                              className={`h-7 px-3 rounded-full border text-[12px] font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                                isOpen
                                  ? 'bg-[#FCEBF1] dark:bg-[#3A222D] border-[#F0AECA] dark:border-[#6A354B] text-[#7A2347] dark:text-[#F8C8DC]'
                                  : 'bg-white dark:bg-[#1E1A1C] border-[#E4E3E7] dark:border-[#322A2F] text-[#1D1D1B]/78 dark:text-[#F7F4F0]/78 hover:bg-[#F5F4F6] dark:hover:bg-[#262024]'
                              }`}
                            >
                              {tr.icon === 'github' && <GithubMark className="w-3.5 h-3.5" />}
                              <span>{tr.label}</span>
                              <ChevronDown className="w-3 h-3 opacity-55" />
                            </button>
                          );
                        })}
                      </div>
                      {openTraceId && (
                        <div className="rounded-[10px] bg-white dark:bg-[#1E1A1C] border border-[#E6E4E8] dark:border-[#322A2F] px-3 py-2 font-mono text-[11.5px] text-[#1D1D1B]/72 dark:text-[#F7F4F0]/72">
                          {preset.traces.find((t) => t.id === openTraceId)?.detail}
                        </div>
                      )}
                    </>
                  )}

                  {/* Assistant structured white answer card */}
                  <div className="rounded-[16px] bg-white dark:bg-[#1C181B] border border-[#E9E7EA] dark:border-[#30292D] p-4 sm:p-5 shadow-[0_2px_10px_rgba(29,29,27,0.03)]">
                    <p className="text-[13.5px] leading-[1.58] text-[#1D1D1B]/88 dark:text-[#F7F4F0]/88">
                      {preset.intro}
                      {preset.introCode && (
                        <code className="px-1.5 py-0.5 rounded-[5px] bg-[#F1F5F9] dark:bg-[#272B33] font-mono text-[12px] text-[#0F172A] dark:text-[#E2E8F0]">
                          {preset.introCode}
                        </code>
                      )}
                      {preset.introAfter}
                    </p>

                    <div className="mt-3 space-y-3.5">
                      {preset.sections.map((section) => (
                        <div key={section.heading}>
                          <h4 className="text-[13.5px] font-semibold text-[#1D1D1B] dark:text-[#F7F4F0]">
                            {section.heading}
                          </h4>
                          <ul className="mt-1.5 space-y-1 text-[13px] text-[#1D1D1B]/82 dark:text-[#F7F4F0]/82">
                            {section.bullets.map((b, i) => (
                              <li key={i} className="leading-[1.5]">
                                <span className="text-[#1D1D1B]/35 dark:text-[#F7F4F0]/35 mr-1.5">
                                  –
                                </span>
                                {b.label && <span className="font-semibold mr-1">{b.label}</span>}
                                {b.code && (
                                  <code className="mr-1 px-1.5 py-0.5 rounded-[5px] bg-[#F1F5F9] dark:bg-[#272B33] font-mono text-[11.5px] text-[#0F172A] dark:text-[#E2E8F0]">
                                    {b.code}
                                  </code>
                                )}
                                <span>{b.value}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>

                    <div className="mt-3 pt-2.5 border-t border-[#F0EEF1] dark:border-[#2C2529] flex flex-wrap items-center justify-between gap-2">
                      <p className="text-[12.5px] text-[#1D1D1B]/68 dark:text-[#F7F4F0]/68">
                        {preset.closing ?? 'Live subagent tab attached below.'}
                      </p>
                      <button
                        type="button"
                        onClick={handleCopy}
                        className="h-7 px-2.5 rounded-[7px] bg-[#FAFAFB] dark:bg-[#262024] border border-[#E4E3E7] dark:border-[#372E33] text-[11.5px] font-medium text-[#1D1D1B]/72 dark:text-[#F7F4F0]/72 inline-flex items-center gap-1 hover:opacity-90 cursor-pointer"
                      >
                        {copied ? <Check className="w-3 h-3 text-[#16A34A]" /> : <Copy className="w-3 h-3" />}
                        <span>{copied ? 'Copied' : 'Copy'}</span>
                      </button>
                    </div>
                  </div>

                  {/* Embedded attached tab card in returned reply */}
                  {!subagentClosed && (
                    <a
                      href={preset.attachedHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block max-w-[460px] rounded-[16px] overflow-hidden border border-[#E9E7EA] dark:border-[#30292D] bg-white shadow-[0_6px_22px_rgba(29,29,27,0.07)] transition-transform duration-200 hover:-translate-y-0.5"
                    >
                      <img
                        src={preset.attachedImageSrc}
                        alt={preset.attachedImageAlt}
                        draggable={false}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-auto block select-none"
                      />
                    </a>
                  )}

                  {/* Optional live follow-up messages */}
                  {followUps.map((f, idx) => (
                    <div key={idx} className="space-y-2 pt-1">
                      <div className="flex justify-end">
                        <div className="rounded-[12px] bg-[#EDFDF3] dark:bg-[#12261B] border border-[#C6EED6] dark:border-[#25523A] px-3.5 py-2 text-[13px] text-[#1D1D1B] dark:text-[#F7F4F0]">
                          {f.q}
                        </div>
                      </div>
                      <div className="rounded-[12px] bg-white dark:bg-[#1C181B] border border-[#E9E7EA] dark:border-[#30292D] px-3.5 py-2 text-[12.5px] text-[#1D1D1B]/80 dark:text-[#F7F4F0]/80">
                        {f.a}
                      </div>
                    </div>
                  ))}
                </motion.div>
              </AnimatePresence>

              {/* 4. SIGNATURE BOTTOM COMPOSER BAR */}
              <form
                onSubmit={handleSend}
                className="rounded-[16px] sm:rounded-[18px] bg-white dark:bg-[#1C181B] border border-[#E8E6EA] dark:border-[#322B2F] p-3 sm:p-3.5 shadow-[0_6px_22px_rgba(29,29,27,0.05)]"
              >
                <input
                  type="text"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder="Follow up, / for skills, @ for connected apps, or attach files"
                  aria-label="Follow up prompt inside Vizzard chat preview"
                  className="w-full bg-transparent text-[15px] sm:text-[13.5px] text-[#1D1D1B] dark:text-[#F7F4F0] placeholder:text-[#1D1D1B]/42 dark:placeholder:text-[#F7F4F0]/42 focus:outline-none px-1 pb-2.5 sm:pb-3"
                />

                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#F3F1F4] dark:border-[#2A2327]">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="w-8 h-8 sm:w-7 sm:h-7 rounded-[8px] border border-[#E5E3E7] dark:border-[#342C30] flex items-center justify-center text-[#1D1D1B]/60 dark:text-[#F7F4F0]/60">
                      <Paperclip className="w-3.5 h-3.5" />
                    </span>

                    <button
                      type="button"
                      onClick={() => setDraft('/summarize ')}
                      className="min-h-[34px] sm:min-h-0 sm:h-7 px-2.5 rounded-[8px] bg-white dark:bg-[#221D20] border border-[#E5E3E7] dark:border-[#342C30] text-[11.5px] font-medium text-[#1D1D1B]/78 dark:text-[#F7F4F0]/78 hover:bg-[#F6F4F6] dark:hover:bg-[#2A2428] cursor-pointer"
                    >
                      / Skills
                    </button>

                    <button
                      type="button"
                      onClick={() => setAutopilotIdx((i) => (i + 1) % AUTOPILOT_OPTIONS.length)}
                      className="min-h-[34px] sm:min-h-0 sm:h-7 px-2.5 rounded-[8px] bg-[#E6FBF0] dark:bg-[#142D20] border border-[#9FE3BC] dark:border-[#255A3D] text-[11.5px] font-semibold text-[#1B6B3F] dark:text-[#86E5AD] inline-flex items-center gap-1 cursor-pointer"
                    >
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>{AUTOPILOT_OPTIONS[autopilotIdx]}</span>
                      <ChevronDown className="w-3 h-3 opacity-70" />
                    </button>

                    <button
                      type="button"
                      onClick={() => setEffortIdx((i) => (i + 1) % EFFORT_OPTIONS.length)}
                      className="min-h-[34px] sm:min-h-0 sm:h-7 px-2.5 rounded-[8px] bg-white dark:bg-[#221D20] border border-[#E5E3E7] dark:border-[#342C30] text-[11.5px] font-medium text-[#1D1D1B]/78 dark:text-[#F7F4F0]/78 inline-flex items-center gap-1 cursor-pointer"
                    >
                      <span>{EFFORT_OPTIONS[effortIdx]}</span>
                      <ChevronDown className="w-3 h-3 opacity-60" />
                    </button>

                    <span className="hidden sm:flex w-7 h-7 rounded-full border border-[#E5E3E7] dark:border-[#342C30] items-center justify-center text-[#1D1D1B]/60 dark:text-[#F7F4F0]/60">
                      <Mic className="w-3.5 h-3.5" />
                    </span>

                    <button
                      type="button"
                      onClick={() => setTtsOn((v) => !v)}
                      aria-label="Toggle companion voice reply"
                      className={`w-8 h-8 sm:w-7 sm:h-7 rounded-full flex items-center justify-center cursor-pointer ${
                        ttsOn
                          ? 'bg-[#F4ECFC] dark:bg-[#322142] text-[#7E3AF2] dark:text-[#D1B3FF]'
                          : 'border border-[#E5E3E7] dark:border-[#342C30] text-[#1D1D1B]/45 dark:text-[#F7F4F0]/45'
                      }`}
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>

                    <span className="hidden xl:inline text-[11.5px] text-[#1D1D1B]/45 dark:text-[#F7F4F0]/45 pl-1 truncate max-w-[200px]">
                      Page: {preset.linkedTab}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 ml-auto">
                    <span className="min-h-[36px] sm:min-h-0 sm:h-8 px-3 rounded-[9px] bg-white dark:bg-[#221D20] border border-[#E5E3E7] dark:border-[#342C30] text-[12px] font-medium text-[#1D1D1B] dark:text-[#F7F4F0] inline-flex items-center gap-1">
                      Koda <ChevronDown className="w-3 h-3 opacity-60" />
                    </span>
                    <button
                      type="submit"
                      className="min-h-[38px] sm:min-h-0 sm:h-8 px-4 rounded-[9px] bg-[#F3B9D1] hover:bg-[#EB9FC0] dark:bg-[#7A3B56] dark:hover:bg-[#8E4665] text-white text-[12.5px] font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <span>Send</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom quick chat switcher on mobile */}
      <div className="lg:hidden px-3.5 py-2.5 bg-[#FCEBF1] dark:bg-[#22181D] border-t border-[#F0CCD9] dark:border-[#33242B] flex items-center gap-2 overflow-x-auto no-scrollbar">
        {CHAT_PRESETS.map((p) => {
          const active = p.id === presetId;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => handleSwitchPreset(p.id)}
              className={`min-h-[38px] px-3.5 rounded-full text-[12px] font-medium whitespace-nowrap cursor-pointer ${
                active
                  ? 'bg-[#1D1D1B] dark:bg-[#F7F4F0] text-[#FEFCEB] dark:text-[#141312]'
                  : 'bg-white/80 dark:bg-[#2B2026] text-[#1D1D1B]/72 dark:text-[#F7F4F0]/72'
              }`}
            >
              {p.tabLabel}
            </button>
          );
        })}
      </div>
    </div>
  );
}
