import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Check, Copy, Download, ExternalLink, Laptop, Monitor, Smartphone, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { VIZZARD_DOWNLOAD_URL, VIZZARD_GITHUB_URL } from '../data/vizzardData';
import { UNSLOP_EASE } from './MotionPrimitives';

export type DownloadPlatform = 'android' | 'macos' | 'windows';

interface DownloadModalProps {
  isOpen: boolean;
  initialPlatform: DownloadPlatform;
  selectedPlan?: string | null;
  onClose: () => void;
}

const SOURCE_BUILD_CMD = `git clone ${VIZZARD_GITHUB_URL}.git && cd browzzer && npm install && npm start`;

const PLATFORM_DETAILS: Record<
  DownloadPlatform,
  {
    label: string;
    fileLabel: string;
    requirement: string;
    highlights: string[];
  }
> = {
  windows: {
    label: 'Windows',
    fileLabel: 'VizzardSetup.exe (v1.5.6 · Windows x64 Installer)',
    requirement: 'Windows 10 & Windows 11 · Free & Open Source',
    highlights: [
      'Built-in Office & PDF Studio for docs, slides, and spreadsheets',
      'Trust Gate safety checks, local-network guard, and safe downloads',
      'Tracker Shield, built-in VPN (WARP, WireGuard, Tor), and encrypted vault',
    ],
  },
  macos: {
    label: 'macOS / Linux',
    fileLabel: 'Run from source · Node.js 20+ & npm',
    requirement: 'macOS (Apple Silicon & Intel) & Linux · Open Source on GitHub',
    highlights: [
      'Multi-model AI chat and parallel background agents across open tabs',
      'Cookie-isolated workspaces, floating notch controls, and local search',
      '100% local storage on your machine with zero forced accounts',
    ],
  },
  android: {
    label: 'Android',
    fileLabel: 'Android · Coming Soon',
    requirement: 'In development · Phones & Foldables · Open Source',
    highlights: [
      'Local-first workspaces, tracker blocking, and encrypted vault on mobile',
      'One-handed thumb-zone Companion Sheet and clean reader mode',
      'Leave your email below to get notified as soon as the preview ships',
    ],
  },
};

export function DownloadModal({
  isOpen,
  initialPlatform,
  selectedPlan,
  onClose,
}: DownloadModalProps) {
  const [platform, setPlatform] = useState<DownloadPlatform>(initialPlatform);
  const [copiedCmd, setCopiedCmd] = useState(false);
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [emailSent, setEmailSent] = useState(false);
  const emailInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setPlatform(initialPlatform);
    setCopiedCmd(false);
  }, [initialPlatform, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  const info = PLATFORM_DETAILS[platform];

  const handleCopyCommand = async () => {
    try {
      await navigator.clipboard.writeText(SOURCE_BUILD_CMD);
      setCopiedCmd(true);
      window.setTimeout(() => setCopiedCmd(false), 2200);
    } catch {
      setCopiedCmd(true);
    }
  };

  const handleEmailSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setEmailError('Enter a valid email address');
      return;
    }
    setEmailError('');
    setEmailSent(true);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: UNSLOP_EASE }}
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-xs p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="download-modal-title"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.98 }}
            transition={{ duration: 0.3, ease: UNSLOP_EASE }}
            className="w-full sm:max-w-lg rounded-t-[24px] sm:rounded-[20px] bg-[#FCF9F4] dark:bg-[#191411] border border-[#E6DCD0] dark:border-[#302722] p-6 sm:p-7 pb-safe shadow-2xl max-h-[92vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="sm:hidden w-10 h-1.5 rounded-full bg-[#31231D]/15 dark:bg-white/20 mx-auto mb-4"
              aria-hidden="true"
            />

            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-[#31231D]/56 dark:text-[#FAF5EE]/56">
                  {selectedPlan ? `${selectedPlan} · Free & Open Source` : 'Free & Open Source · Vizzard Browser'}
                </p>
                <h2
                  id="download-modal-title"
                  className="mt-1 text-2xl font-display font-medium tracking-[-0.03em] text-[#31231D] dark:text-[#FAF5EE]"
                >
                  {platform === 'android' ? 'Android is coming soon' : 'Get Vizzard Browser'}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close download modal"
                className="min-h-[44px] min-w-[44px] -mr-2 -mt-2 flex items-center justify-center rounded-full text-[#252522]/65 dark:text-[#F7F4F0]/65 hover:bg-[#F7F2ED] dark:hover:bg-[#25221F] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Shared-Layout Platform Switcher */}
            <div
              role="tablist"
              aria-label="Choose operating system"
              className="mt-5 grid grid-cols-3 gap-1 p-1 rounded-full bg-[#F7F2ED] dark:bg-[#22201D]"
            >
              {(
                [
                  { id: 'windows', label: 'Windows', icon: Monitor },
                  { id: 'macos', label: 'macOS / Linux', icon: Laptop },
                  { id: 'android', label: 'Android', icon: Smartphone },
                ] as const
              ).map(({ id, label, icon: Icon }) => {
                const active = platform === id;
                return (
                  <button
                    key={id}
                    role="tab"
                    aria-selected={active}
                    type="button"
                    onClick={() => {
                      setPlatform(id);
                      setCopiedCmd(false);
                    }}
                    className={`relative z-10 min-h-[40px] rounded-full text-xs sm:text-sm font-medium inline-flex items-center justify-center gap-1.5 transition-colors ${
                      active
                        ? 'text-[#252522] dark:text-[#F7F4F0]'
                        : 'text-[#252522]/60 dark:text-[#F7F4F0]/60 hover:text-[#252522] dark:hover:text-white'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="download-platform-pill"
                        transition={{ duration: 0.28, ease: UNSLOP_EASE }}
                        className="absolute inset-0 rounded-full bg-[#FFFCFA] dark:bg-[#2E2B27] sb-shadow -z-10"
                      />
                    )}
                    <Icon className="w-4 h-4 shrink-0" />
                    <span className="truncate">{label}</span>
                  </button>
                );
              })}
            </div>

            {/* Selected Build Card with Smooth Transition */}
            <AnimatePresence mode="wait">
              <motion.div
                key={platform}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.22, ease: UNSLOP_EASE }}
                className="mt-5 p-4 rounded-[14px] bg-[#FAF6F2] dark:bg-[#201E1B] border border-[#EFE6DC] dark:border-[#2C2926]"
              >
                <p className="text-xs font-arch font-semibold text-[#252522]/85 dark:text-[#F7F4F0]/85 tabular-nums">
                  {info.fileLabel}
                </p>
                <p className="mt-1 text-xs text-[#252522]/55 dark:text-[#F7F4F0]/55">
                  {info.requirement}
                </p>

                <ul className="mt-4 space-y-2 text-xs sm:text-[13px] text-[#252522]/85 dark:text-[#F7F4F0]/85">
                  {info.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-[#567C4D] dark:text-[#B0D9B4] shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                {platform === 'windows' && (
                  <div className="mt-5 flex flex-col gap-2">
                    <a
                      href={VIZZARD_DOWNLOAD_URL}
                      download="VizzardSetup.exe"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full min-h-[46px] px-4 rounded-full bg-[#252522] dark:bg-[#F7F4F0] text-[#FFFCFA] dark:text-[#141312] text-sm font-medium inline-flex items-center justify-center gap-2 sb-btn-primary hover:opacity-90"
                    >
                      <Download className="w-4 h-4" />
                      <span>Download VizzardSetup.exe (v1.5.6)</span>
                    </a>
                    <a
                      href={VIZZARD_GITHUB_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full min-h-[40px] px-4 rounded-full border border-[#E6DBD1] dark:border-[#34302C] text-xs font-medium text-[#252522]/78 dark:text-[#F7F4F0]/78 inline-flex items-center justify-center gap-1.5 hover:bg-[#F7F2ED] dark:hover:bg-[#282522] transition-colors"
                    >
                      <span>View Source Code on GitHub</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                )}

                {platform === 'macos' && (
                  <div className="mt-4 space-y-3">
                    <pre className="p-3 rounded-[10px] bg-[#FFFCFA] dark:bg-[#141312] border border-[#E6DBD1] dark:border-[#34302C] text-[11px] font-mono text-[#252522]/82 dark:text-[#F7F4F0]/82 overflow-x-auto whitespace-pre-wrap break-all">
                      {SOURCE_BUILD_CMD}
                    </pre>
                    <div className="flex flex-col sm:flex-row gap-2">
                      <button
                        type="button"
                        onClick={handleCopyCommand}
                        className="flex-1 min-h-[44px] px-4 rounded-full bg-[#252522] dark:bg-[#F7F4F0] text-[#FFFCFA] dark:text-[#141312] text-sm font-medium inline-flex items-center justify-center gap-2 sb-btn-primary hover:opacity-90"
                      >
                        {copiedCmd ? (
                          <>
                            <Check className="w-4 h-4" />
                            <span>Commands copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-4 h-4" />
                            <span>Copy Setup Commands</span>
                          </>
                        )}
                      </button>
                      <a
                        href={VIZZARD_GITHUB_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[44px] px-4 rounded-full border border-[#E6DBD1] dark:border-[#34302C] text-xs font-medium text-[#252522]/80 dark:text-[#F7F4F0]/80 inline-flex items-center justify-center gap-1.5 hover:bg-[#F7F2ED] dark:hover:bg-[#282522] transition-colors"
                      >
                        <span>GitHub Repo</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                )}

                {platform === 'android' && (
                  <button
                    type="button"
                    onClick={() => emailInputRef.current?.focus()}
                    className="mt-5 w-full min-h-[46px] px-4 rounded-full bg-[#252522] dark:bg-[#F7F4F0] text-[#FFFCFA] dark:text-[#141312] text-sm font-medium inline-flex items-center justify-center gap-2 sb-btn-primary hover:opacity-90"
                  >
                    <Smartphone className="w-4 h-4" />
                    <span>Android Coming Soon — Notify Me Below</span>
                  </button>
                )}
              </motion.div>
            </AnimatePresence>

            {/* Release & Android Waitlist Notification */}
            <div className="mt-5 pt-5 border-t border-[#EFE6DC] dark:border-[#2C2926]">
              <p className="text-xs font-medium text-[#252522] dark:text-[#F7F4F0]">
                {platform === 'android'
                  ? 'Get notified when Vizzard for Android launches'
                  : 'Get release alerts for Android & Desktop updates'}
              </p>
              {emailSent ? (
                <div className="mt-2.5 p-3 rounded-[10px] bg-[#E8F3E9] dark:bg-[#1A241C] text-xs font-medium text-[#567C4D] dark:text-[#B0D9B4] flex items-center gap-2">
                  <Check className="w-4 h-4 shrink-0" />
                  <span>
                    Saved {email} — we&apos;ll email you when{' '}
                    {platform === 'android' ? 'Android launches' : 'new releases drop'}.
                  </span>
                </div>
              ) : (
                <form
                  onSubmit={handleEmailSubmit}
                  noValidate
                  className="mt-2.5 flex flex-col sm:flex-row gap-2"
                >
                  <input
                    ref={emailInputRef}
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (emailError) setEmailError('');
                    }}
                    placeholder="you@domain.com"
                    aria-label="Email address for release notifications"
                    className="flex-1 min-h-[44px] px-4 rounded-full border border-[#E6DBD1] dark:border-[#34302C] bg-white dark:bg-[#141312] text-sm text-[#252522] dark:text-[#F7F4F0] placeholder:text-[#252522]/40 dark:placeholder:text-[#F7F4F0]/40 focus:outline-none focus:ring-2 focus:ring-[#252522]/30 dark:focus:ring-[#F7F4F0]/30"
                  />
                  <button
                    type="submit"
                    className="min-h-[44px] px-5 rounded-full bg-[#F7F2ED] dark:bg-[#282522] text-[#252522] dark:text-[#F7F4F0] text-sm font-medium sb-shadow hover:opacity-85 transition-opacity whitespace-nowrap shrink-0"
                  >
                    Notify Me
                  </button>
                </form>
              )}
              {emailError && (
                <p className="mt-1.5 text-xs text-[#B91C1C] dark:text-[#FCA5A5]" role="alert">
                  {emailError}
                </p>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
