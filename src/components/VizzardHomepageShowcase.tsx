import { useEffect, useId, useState, type FormEvent } from 'react';
import { Check, Moon, ShieldCheck, Sun } from 'lucide-react';
import {
  SketchBookmarkRibbon,
  SketchMarginSparkle,
  SketchMarginUnderline,
  SketchTabStack,
} from './SketchDoodles';
import { VizzardLogo } from './VizzardLogo';

interface VizzardHomepageShowcaseProps {
  siteIsDark: boolean;
  onLaunchKoda: () => void;
  onOpenDownload?: (platform?: 'android' | 'macos' | 'windows') => void;
}

const DARK_HOME_IMG = '/assets/aistudio/Screenshot_2026-12-25_212427_e916fb22.png';
const LIGHT_HOME_IMG = '/assets/aistudio/image_f33e85e0.png';

/* Exact Official AI Model Company Vector Marks (from @lobehub/icons-static-svg) */
function ClaudeLogo({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <path
        d="M4.709 15.955l4.72-2.647.08-.23-.08-.128H9.2l-.79-.048-2.698-.073-2.339-.097-2.266-.122-.571-.121L0 11.784l.055-.352.48-.321.686.06 1.52.103 2.278.158 1.652.097 2.449.255h.389l.055-.157-.134-.098-.103-.097-2.358-1.596-2.552-1.688-1.336-.972-.724-.491-.364-.462-.158-1.008.656-.722.881.06.225.061.893.686 1.908 1.476 2.491 1.833.365.304.145-.103.019-.073-.164-.274-1.355-2.446-1.446-2.49-.644-1.032-.17-.619a2.97 2.97 0 01-.104-.729L6.283.134 6.696 0l.996.134.42.364.62 1.414 1.002 2.229 1.555 3.03.456.898.243.832.091.255h.158V9.01l.128-1.706.237-2.095.23-2.695.08-.76.376-.91.747-.492.584.28.48.685-.067.444-.286 1.851-.559 2.903-.364 1.942h.212l.243-.242.985-1.306 1.652-2.064.73-.82.85-.904.547-.431h1.033l.76 1.129-.34 1.166-1.064 1.347-.881 1.142-1.264 1.7-.79 1.36.073.11.188-.02 2.856-.606 1.543-.28 1.841-.315.833.388.091.395-.328.807-1.969.486-2.309.462-3.439.813-.042.03.049.061 1.549.146.662.036h1.622l3.02.225.79.522.474.638-.079.485-1.215.62-1.64-.389-3.829-.91-1.312-.329h-.182v.11l1.093 1.068 2.006 1.81 2.509 2.33.127.578-.322.455-.34-.049-2.205-1.657-.851-.747-1.926-1.62h-.128v.17l.444.649 2.345 3.521.122 1.08-.17.353-.608.213-.668-.122-1.374-1.925-1.415-2.167-1.143-1.943-.14.08-.674 7.254-.316.37-.729.28-.607-.461-.322-.747.322-1.476.389-1.924.315-1.53.286-1.9.17-.632-.012-.042-.14.018-1.434 1.967-2.18 2.945-1.726 1.845-.414.164-.717-.37.067-.662.401-.589 2.388-3.036 1.44-1.882.93-1.086-.006-.158h-.055L4.132 18.56l-1.13.146-.487-.456.061-.746.231-.243 1.908-1.312-.006.006z"
        fill="#D97757"
        fillRule="nonzero"
      />
    </svg>
  );
}

function ChatGptLogo({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" fillRule="evenodd" aria-hidden="true" className={className}>
      <path d="M9.205 8.658v-2.26c0-.19.072-.333.238-.428l4.543-2.616c.619-.357 1.356-.523 2.117-.523 2.854 0 4.662 2.212 4.662 4.566 0 .167 0 .357-.024.547l-4.71-2.759a.797.797 0 00-.856 0l-5.97 3.473zm10.609 8.8V12.06c0-.333-.143-.57-.429-.737l-5.97-3.473 1.95-1.118a.433.433 0 01.476 0l4.543 2.617c1.309.76 2.189 2.378 2.189 3.948 0 1.808-1.07 3.473-2.76 4.163zM7.802 12.703l-1.95-1.142c-.167-.095-.239-.238-.239-.428V5.899c0-2.545 1.95-4.472 4.591-4.472 1 0 1.927.333 2.712.928L8.23 5.067c-.285.166-.428.404-.428.737v6.898zM12 15.128l-2.795-1.57v-3.33L12 8.658l2.795 1.57v3.33L12 15.128zm1.796 7.23c-1 0-1.927-.332-2.712-.927l4.686-2.712c.285-.166.428-.404.428-.737v-6.898l1.974 1.142c.167.095.238.238.238.428v5.233c0 2.545-1.974 4.472-4.614 4.472zm-5.637-5.303l-4.544-2.617c-1.308-.761-2.188-2.378-2.188-3.948A4.482 4.482 0 014.21 6.327v5.423c0 .333.143.571.428.738l5.947 3.449-1.95 1.118a.432.432 0 01-.476 0zm-.262 3.9c-2.688 0-4.662-2.021-4.662-4.519 0-.19.024-.38.047-.57l4.686 2.71c.286.167.571.167.856 0l5.97-3.448v2.26c0 .19-.07.333-.237.428l-4.543 2.616c-.619.357-1.356.523-2.117.523zm5.899 2.83a5.947 5.947 0 005.827-4.756C22.287 18.339 24 15.84 24 13.296c0-1.665-.713-3.282-1.998-4.448.119-.5.19-.999.19-1.498 0-3.401-2.759-5.947-5.946-5.947-.642 0-1.26.095-1.88.31A5.962 5.962 0 0010.205 0a5.947 5.947 0 00-5.827 4.757C1.713 5.447 0 7.945 0 10.49c0 1.666.713 3.283 1.998 4.448-.119.5-.19 1-.19 1.499 0 3.401 2.759 5.946 5.946 5.946.642 0 1.26-.095 1.88-.309a5.96 5.96 0 004.162 1.713z" />
    </svg>
  );
}

function GeminiLogo({ className = 'w-4 h-4' }: { className?: string }) {
  const uid = useId();
  const path =
    'M20.616 10.835a14.147 14.147 0 01-4.45-3.001 14.111 14.111 0 01-3.678-6.452.503.503 0 00-.975 0 14.134 14.134 0 01-3.679 6.452 14.155 14.155 0 01-4.45 3.001c-.65.28-1.318.505-2.002.678a.502.502 0 000 .975c.684.172 1.35.397 2.002.677a14.147 14.147 0 014.45 3.001 14.112 14.112 0 013.679 6.453.502.502 0 00.975 0c.172-.685.397-1.351.677-2.003a14.145 14.145 0 013.001-4.45 14.113 14.113 0 016.453-3.678.503.503 0 000-.975 13.245 13.245 0 01-2.003-.678z';
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path d={path} fill="#3186FF" />
      <path d={path} fill={`url(#${uid}-0)`} />
      <path d={path} fill={`url(#${uid}-1)`} />
      <path d={path} fill={`url(#${uid}-2)`} />
      <defs>
        <linearGradient id={`${uid}-0`} x1="7" x2="11" y1="15.5" y2="12" gradientUnits="userSpaceOnUse">
          <stop stopColor="#08B962" />
          <stop offset="1" stopColor="#08B962" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${uid}-1`} x1="8" x2="11.5" y1="5.5" y2="11" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F94543" />
          <stop offset="1" stopColor="#F94543" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${uid}-2`} x1="3.5" x2="17.5" y1="13.5" y2="12" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FABC12" />
          <stop offset=".46" stopColor="#FABC12" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function DeepSeekLogo({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <path
        d="M23.748 4.482c-.254-.124-.364.113-.512.234-.051.039-.094.09-.137.136-.372.397-.806.657-1.373.626-.829-.046-1.537.214-2.163.848-.133-.782-.575-1.248-1.247-1.548-.352-.156-.708-.311-.955-.65-.172-.241-.219-.51-.305-.774-.055-.16-.11-.323-.293-.35-.2-.031-.278.136-.356.276-.313.572-.434 1.202-.422 1.84.027 1.436.633 2.58 1.838 3.393.137.093.172.187.129.323-.082.28-.18.552-.266.833-.055.179-.137.217-.329.14a5.526 5.526 0 01-1.736-1.18c-.857-.828-1.631-1.742-2.597-2.458a11.365 11.365 0 00-.689-.471c-.985-.957.13-1.743.388-1.836.27-.098.093-.432-.779-.428-.872.004-1.67.295-2.687.684a3.055 3.055 0 01-.465.137 9.597 9.597 0 00-2.883-.102c-1.885.21-3.39 1.102-4.497 2.623C.082 8.606-.231 10.684.152 12.85c.403 2.284 1.569 4.175 3.36 5.653 1.858 1.533 3.997 2.284 6.438 2.14 1.482-.085 3.133-.284 4.994-1.86.47.234.962.327 1.78.397.63.059 1.236-.03 1.705-.128.735-.156.684-.837.419-.961-2.155-1.004-1.682-.595-2.113-.926 1.096-1.296 2.746-2.642 3.392-7.003.05-.347.007-.565 0-.845-.004-.17.035-.237.23-.256a4.173 4.173 0 001.545-.475c1.396-.763 1.96-2.015 2.093-3.517.02-.23-.004-.467-.247-.588zM11.581 18c-2.089-1.642-3.102-2.183-3.52-2.16-.392.024-.321.471-.235.763.09.288.207.486.371.739.114.167.192.416-.113.603-.673.416-1.842-.14-1.897-.167-1.361-.802-2.5-1.86-3.301-3.307-.774-1.393-1.224-2.887-1.298-4.482-.02-.386.093-.522.477-.592a4.696 4.696 0 011.529-.039c2.132.312 3.946 1.265 5.468 2.774.868.86 1.525 1.887 2.202 2.891.72 1.066 1.494 2.082 2.48 2.914.348.292.625.514.891.677-.802.09-2.14.11-3.054-.614zm1-6.44a.306.306 0 01.415-.287.302.302 0 01.2.288.306.306 0 01-.31.307.303.303 0 01-.304-.308zm3.11 1.596c-.2.081-.399.151-.59.16a1.245 1.245 0 01-.798-.254c-.274-.23-.47-.358-.552-.758a1.73 1.73 0 01.016-.588c.07-.327-.008-.537-.239-.727-.187-.156-.426-.199-.688-.199a.559.559 0 01-.254-.078c-.11-.054-.2-.19-.114-.358.028-.054.16-.186.192-.21.356-.202.767-.136 1.146.016.352.144.618.408 1.001.782.391.451.462.576.685.914.176.265.336.537.445.848.067.195-.019.354-.25.452z"
        fill="#4D6BFE"
      />
    </svg>
  );
}

function KimiLogo({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <path
        d="M21.846 0a1.923 1.923 0 110 3.846H20.15a.226.226 0 01-.227-.226V1.923C19.923.861 20.784 0 21.846 0z"
        fill="#1783FF"
      />
      <path
        d="M11.065 11.199l7.257-7.2c.137-.136.06-.41-.116-.41H14.3a.164.164 0 00-.117.051l-7.82 7.756c-.122.12-.302.013-.302-.179V3.82c0-.127-.083-.23-.185-.23H3.186c-.103 0-.186.103-.186.23V19.77c0 .128.083.23.186.23h2.69c.103 0 .186-.102.186-.23v-3.25c0-.069.025-.135.069-.178l2.424-2.406a.158.158 0 01.205-.023l6.484 4.772a7.677 7.677 0 003.453 1.283c.108.012.2-.095.2-.23v-3.06c0-.117-.07-.212-.164-.227a5.028 5.028 0 01-2.027-.807l-5.613-4.064c-.117-.078-.132-.279-.028-.381z"
        fill="currentColor"
      />
    </svg>
  );
}

export function VizzardHomepageShowcase({
  siteIsDark,
  onLaunchKoda,
  onOpenDownload,
}: VizzardHomepageShowcaseProps) {
  const [previewDark, setPreviewDark] = useState<boolean>(siteIsDark);
  const [emailInput, setEmailInput] = useState<string>('');
  const [submittedNotice, setSubmittedNotice] = useState<boolean>(false);
  const [checkApproved, setCheckApproved] = useState<boolean>(false);

  // Stay synchronized when user flips the navbar theme toggle
  useEffect(() => {
    setPreviewDark(siteIsDark);
  }, [siteIsDark]);

  // Preload & decode both Vizzard Home screenshots so switching or scrolling is instantaneous
  useEffect(() => {
    if (typeof window === 'undefined') return;
    [LIGHT_HOME_IMG, DARK_HOME_IMG].forEach((src) => {
      const img = new Image();
      img.src = src;
      if (typeof img.decode === 'function') {
        void img.decode().catch(() => {});
      }
    });
  }, []);

  const handleActionSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (emailInput.trim()) {
      setSubmittedNotice(true);
      setEmailInput('');
      window.setTimeout(() => setSubmittedNotice(false), 3200);
      return;
    }
    if (onOpenDownload) {
      onOpenDownload();
    } else {
      onLaunchKoda();
    }
  };

  return (
    <section
      id="vizzard-home"
      className="relative py-16 sm:py-28 band-compare transition-colors duration-300 overflow-x-clip isolate"
    >
      {/* Zero-Lag GPU-Instant Watercolor Cloud inside .gouache-vertical-feather */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-[4%] inset-y-0 -z-10 gouache-vertical-feather vizzard-home-watercolor"
      />

      <div className="max-w-[1160px] mx-auto px-4 sm:px-8 lg:px-10 relative">
        <SketchTabStack className="hidden lg:block pointer-events-none absolute -top-2 left-8 w-24 h-20 -rotate-6 opacity-92" />
        <SketchBookmarkRibbon className="hidden lg:block pointer-events-none absolute top-0 right-10 w-14 h-18 rotate-6 opacity-92" />
        {/* Top Centered Editorial Headline with Real AI Model Company SVGs */}
        <div className="max-w-[820px] mx-auto text-center">
          <p className="inline-flex items-center gap-1.5 text-[12px] font-arch font-bold uppercase tracking-[0.06em] px-2.5 py-1 rounded-[2px] bg-[#E8D8C6]/90 dark:bg-[#2A201B]/90 text-[#2D201A]/85 dark:text-[#FAF4EB]/85 mb-3 tabular-nums">
            <SketchMarginSparkle color="var(--accent-orange)" className="w-3.5 h-3.5 shrink-0" />
            <span>07 · Vizzard Home</span>
          </p>
          <h2
            className="font-display font-semibold tracking-[-0.038em] leading-[1.1] text-[#2D201A] dark:text-[#FAF4EB]"
            style={{ fontSize: 'clamp(1.7rem, 3.4vw, 2.7rem)' }}
          >
            Browse and automate with{' '}
            <span
              className="inline-flex items-center -space-x-1.5 align-middle mx-1.5"
              aria-label="Claude, ChatGPT, Gemini, DeepSeek, and Kimi"
            >
              <span
                title="Claude"
                className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white dark:bg-[#1E1815] border border-[#2D201A]/16 dark:border-white/15 flex items-center justify-center shadow-xs"
              >
                <ClaudeLogo className="w-4 h-4" />
              </span>
              <span
                title="ChatGPT"
                className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white dark:bg-[#1E1815] border border-[#2D201A]/16 dark:border-white/15 flex items-center justify-center text-[#10A37F] shadow-xs"
              >
                <ChatGptLogo className="w-4 h-4" />
              </span>
              <span
                title="Gemini"
                className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white dark:bg-[#1E1815] border border-[#2D201A]/16 dark:border-white/15 flex items-center justify-center shadow-xs"
              >
                <GeminiLogo className="w-4 h-4" />
              </span>
              <span
                title="DeepSeek"
                className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white dark:bg-[#1E1815] border border-[#2D201A]/16 dark:border-white/15 flex items-center justify-center shadow-xs"
              >
                <DeepSeekLogo className="w-4 h-4" />
              </span>
              <span
                title="Kimi"
                className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white dark:bg-[#1E1815] border border-[#2D201A]/16 dark:border-white/15 flex items-center justify-center text-[#2D201A] dark:text-white shadow-xs"
              >
                <KimiLogo className="w-4 h-4" />
              </span>
            </span>{' '}
            <span className="relative inline-block">
              <strong className="font-semibold">any model</strong>
              <SketchMarginUnderline
                color="var(--accent-yellow)"
                className="h-3 -bottom-1"
              />
            </span>{' '}
            at <strong className="font-semibold">any tab.</strong>
          </h2>
          <p className="mt-3 text-[15px] sm:text-[17px] leading-[1.55] text-[#2D201A]/74 dark:text-[#FAF4EB]/74 max-w-[46ch] mx-auto">
            Tracker blocking, built-in VPN, and multi-model chat ready inside every new tab.
          </p>

          {/* Action Row + Light / Dark Homepage Mode Toggle — Quotient sharp print-card geometry */}
          <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-2.5 sm:gap-3">
            <form
              onSubmit={handleActionSubmit}
              className="flex flex-col min-[420px]:flex-row items-stretch min-[420px]:items-center gap-2 max-w-[440px] w-full sm:w-auto mx-auto sm:mx-0"
            >
              <input
                type="email"
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                placeholder="Your email address"
                aria-label="Email for Vizzard release updates"
                className="min-h-[44px] px-4 rounded-[3px] bg-[#FFFCF5] dark:bg-[#1D1714] border border-[#2D201A]/24 dark:border-[#FAF4EB]/22 text-[13.5px] text-[#2D201A] dark:text-[#FAF4EB] placeholder:text-[#2D201A]/46 dark:placeholder:text-[#FAF4EB]/46 focus:outline-none focus:ring-2 focus:ring-[#3550DA]/40 sm:w-[232px]"
              />
              <button
                type="submit"
                className="min-h-[44px] px-5 rounded-[3px] bg-[#2D201A] dark:bg-[#FAF4EB] text-[#FBF4EA] dark:text-[#130F0C] text-[13.5px] font-medium sb-btn-primary hover:opacity-90 whitespace-nowrap shrink-0 cursor-pointer"
              >
                {submittedNotice ? 'Saved · Check releases' : 'Get Vizzard free'}
              </button>
            </form>

            {/* Light / Dark Mode Switcher between the 2 exact Vizzard Home screenshots */}
            <div
              role="group"
              aria-label="Vizzard Home screenshot mode"
              className="inline-flex items-center self-center p-1 rounded-[3px] bg-[#E8D8C6]/85 dark:bg-[#221B17]/90 border border-[#2D201A]/20 dark:border-white/15"
            >
              <button
                type="button"
                onClick={() => setPreviewDark(false)}
                className={`min-h-[36px] px-3 rounded-[2px] text-[12px] font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                  !previewDark
                    ? 'bg-[#FFFCF5] text-[#2D201A] shadow-xs'
                    : 'text-[#2D201A]/70 dark:text-[#FAF4EB]/70 hover:text-[#2D201A] dark:hover:text-[#FAF4EB]'
                }`}
              >
                <Sun className="w-3.5 h-3.5" />
                <span>Light home</span>
              </button>
              <button
                type="button"
                onClick={() => setPreviewDark(true)}
                className={`min-h-[36px] px-3 rounded-[2px] text-[12px] font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                  previewDark
                    ? 'bg-[#261E1A] text-[#FAF4EB] shadow-xs'
                    : 'text-[#2D201A]/70 dark:text-[#FAF4EB]/70 hover:text-[#2D201A] dark:hover:text-[#FAF4EB]'
                }`}
              >
                <Moon className="w-3.5 h-3.5" />
                <span>Dark home</span>
              </button>
            </div>
          </div>
        </div>

        {/* STAGE 1: Locked Aspect-Ratio Vizzard Browser Screenshot Frame (zero CLS / instant crossfade) */}
        <div className="mt-10 sm:mt-16 max-w-[1060px] mx-auto">
          <div
            className={`relative aspect-[1918/1010] w-full rounded-[12px] sm:rounded-[18px] overflow-hidden border transition-colors duration-300 ${
              previewDark
                ? 'border-white/16 shadow-[0_32px_84px_rgba(3,5,14,0.72)] bg-[#070A18]'
                : 'border-[#31231D]/12 shadow-[0_28px_72px_rgba(49,35,29,0.16)] bg-[#F7F1E7]'
            }`}
          >
            <img
              src={LIGHT_HOME_IMG}
              alt="Vizzard Browser Homepage in Light Mode showing Shield telemetry, Tunnel Pulse, and saved Favourites"
              width={1918}
              height={1013}
              draggable={false}
              loading="eager"
              decoding="async"
              aria-hidden={previewDark}
              className={`absolute inset-0 w-full h-full object-cover select-none transition-opacity duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                previewDark ? 'opacity-0 pointer-events-none' : 'opacity-100'
              }`}
            />
            <img
              src={DARK_HOME_IMG}
              alt="Vizzard Browser Homepage in Dark Mode showing Shield telemetry, Tunnel Pulse, and saved Favourites"
              width={1918}
              height={1008}
              draggable={false}
              loading="eager"
              decoding="async"
              aria-hidden={!previewDark}
              className={`absolute inset-0 w-full h-full object-cover select-none transition-opacity duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                previewDark ? 'opacity-100' : 'opacity-0 pointer-events-none'
              }`}
            />
          </div>
        </div>

        {/* STAGE 2: 2x2 Architectural Hairline Paper Grid */}
        <div className="mt-12 sm:mt-20 rounded-[18px] sm:rounded-[22px] border border-[var(--band-rule)] sketch-paper-card overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2">
            {/* CELL 1: Coordinator / Unified Home */}
            <div className="p-6 sm:p-10 flex flex-col justify-between border-b border-[var(--band-rule)] md:border-r">
              <div className="h-[190px] sm:h-[220px] flex items-center justify-center overflow-hidden">
                <div className="w-full max-w-[360px] rounded-[14px] border border-[var(--band-rule)] bg-white/95 dark:bg-[#1D1714]/95 p-3.5 shadow-xs">
                  <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[var(--band-rule)]">
                    <span className="inline-flex items-center gap-2 text-[12px] font-medium text-[#31231D] dark:text-[#FAF5EE]">
                      <VizzardLogo className="w-4 h-4" />
                      <span>Vizzard Home</span>
                    </span>
                    <span className="text-[11px] font-arch font-semibold text-[#31231D]/65 dark:text-[#FAF5EE]/65 tabular-nums">
                      Shield active
                    </span>
                  </div>
                  <div className="mt-3 space-y-2 text-[11.5px]">
                    <div className="flex items-center justify-between px-2.5 py-2 rounded-[9px] bg-[#F7F1E7] dark:bg-[#261E1A]">
                      <span className="text-[#31231D]/85 dark:text-[#FAF5EE]/88 font-medium">Trackers Blocked</span>
                      <span className="font-arch font-bold tabular-nums text-[#445BD1] dark:text-[#8DA2FB]">
                        36,981
                      </span>
                    </div>
                    <div className="flex items-center justify-between px-2.5 py-2 rounded-[9px] bg-[#F7F1E7] dark:bg-[#261E1A]">
                      <span className="text-[#31231D]/85 dark:text-[#FAF5EE]/88 font-medium">Bandwidth Saved</span>
                      <span className="font-arch font-bold tabular-nums text-[#31231D] dark:text-[#FAF5EE]">
                        1.13 GB
                      </span>
                    </div>
                    <div className="flex items-center justify-between px-2.5 py-2 rounded-[9px] bg-[#F7F1E7] dark:bg-[#261E1A]">
                      <span className="text-[#31231D]/85 dark:text-[#FAF5EE]/88 font-medium">Favourites</span>
                      <span className="font-arch font-semibold text-[#31231D]/68 dark:text-[#FAF5EE]/68 tabular-nums">
                        8 saved
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <p className="mt-6 text-[14.5px] sm:text-[15.5px] leading-[1.58] text-[#31231D]/70 dark:text-[#FAF5EE]/70">
                <strong className="font-medium text-[#31231D] dark:text-[#FAF5EE]">
                  Coordinator.
                </strong>{' '}
                Trackers blocked, data saved, and VPN status in one quiet new tab.
              </p>
            </div>

            {/* CELL 2: Workflows with Real AI Company SVG Marks */}
            <div className="p-6 sm:p-10 flex flex-col justify-between border-b border-[var(--band-rule)]">
              <div className="h-[190px] sm:h-[220px] flex flex-col items-center justify-center">
                <div className="flex flex-col items-center">
                  <div className="px-3.5 py-1.5 rounded-[10px] bg-white dark:bg-[#1E1815] border border-[var(--band-rule)] text-[12px] font-medium text-[#31231D] dark:text-[#FAF5EE] inline-flex items-center gap-2 shadow-xs">
                    <ClaudeLogo className="w-3.5 h-3.5" />
                    <span>Draft plan</span>
                  </div>
                  <div className="w-px h-3.5 bg-[#31231D]/20 dark:bg-[#FAF5EE]/20" />
                  <div className="px-3.5 py-1.5 rounded-[10px] bg-white dark:bg-[#1E1815] border border-[var(--band-rule)] text-[12px] font-medium text-[#31231D] dark:text-[#FAF5EE] inline-flex items-center gap-2 shadow-xs">
                    <GeminiLogo className="w-3.5 h-3.5" />
                    <span>Tab review</span>
                  </div>
                  <div className="w-px h-2.5 bg-[#31231D]/20 dark:bg-[#FAF5EE]/20" />
                  <span className="text-[11px] text-[#31231D]/56 dark:text-[#FAF5EE]/56 py-0.5">
                    Your approval
                  </span>
                  <div className="w-40 sm:w-44 h-3 border-t border-x border-[#31231D]/20 dark:border-[#FAF5EE]/20 rounded-t-[8px]" />
                  <div className="flex items-center gap-2.5 sm:gap-3">
                    <button
                      type="button"
                      onClick={onLaunchKoda}
                      className="px-2.5 sm:px-3 py-1.5 rounded-[10px] bg-white dark:bg-[#1E1815] border border-[var(--band-rule)] text-[11.5px] font-medium text-[#31231D] dark:text-[#FAF5EE] inline-flex items-center gap-1.5 hover:border-[#10A37F] transition-colors cursor-pointer shadow-xs"
                    >
                      <ChatGptLogo className="w-3.5 h-3.5 text-[#10A37F]" />
                      <span>Run tab</span>
                    </button>
                    <button
                      type="button"
                      onClick={onLaunchKoda}
                      className="px-2.5 sm:px-3 py-1.5 rounded-[10px] bg-white dark:bg-[#1E1815] border border-[var(--band-rule)] text-[11.5px] font-medium text-[#31231D] dark:text-[#FAF5EE] inline-flex items-center gap-1.5 hover:border-[#4D6BFE] transition-colors cursor-pointer shadow-xs"
                    >
                      <DeepSeekLogo className="w-3.5 h-3.5" />
                      <KimiLogo className="w-3.5 h-3.5 text-[#31231D] dark:text-white" />
                      <span>Subagent</span>
                    </button>
                  </div>
                </div>
              </div>

              <p className="mt-6 text-[14.5px] sm:text-[15.5px] leading-[1.58] text-[#31231D]/70 dark:text-[#FAF5EE]/70">
                <strong className="font-medium text-[#31231D] dark:text-[#FAF5EE]">
                  Multi-Model Workflows.
                </strong>{' '}
                Press Tab to route Claude, ChatGPT, Gemini, DeepSeek, or Kimi across live tabs.
              </p>
            </div>

            {/* CELL 3: Automations & Tunnel Pulse */}
            <div className="p-6 sm:p-10 flex flex-col justify-between border-b md:border-b-0 border-[var(--band-rule)] md:border-r">
              <div className="h-[190px] sm:h-[220px] flex items-center justify-center">
                <div className="relative w-full max-w-[320px]">
                  <div
                    aria-hidden="true"
                    className="mx-4 -mb-2 h-4 rounded-b-[12px] bg-[#FAF0E4]/80 dark:bg-[#231B17]/80 border border-[var(--band-rule)]"
                  />
                  <div className="relative w-full rounded-[14px] bg-white dark:bg-[#1E1815] border border-[var(--band-rule)] p-4 flex items-center gap-3.5 shadow-sm">
                    <span className="w-10 h-10 rounded-[10px] bg-[#31231D] dark:bg-[#FAF5EE] text-[#FCF9F4] dark:text-[#120E0C] flex items-center justify-center shrink-0">
                      <ShieldCheck className="w-5 h-5" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[13px] font-semibold text-[#31231D] dark:text-[#FAF5EE] truncate">
                          Vizzard Shield &amp; Tunnel
                        </span>
                        <span className="text-[11px] text-[#31231D]/48 dark:text-[#FAF5EE]/48 shrink-0">
                          now
                        </span>
                      </div>
                      <p className="mt-0.5 text-[12px] text-[#31231D]/66 dark:text-[#FAF5EE]/66 truncate">
                        Cloudflare WARP · WireGuard · Tor
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <p className="mt-6 text-[14.5px] sm:text-[15.5px] leading-[1.58] text-[#31231D]/70 dark:text-[#FAF5EE]/70">
                <strong className="font-medium text-[#31231D] dark:text-[#FAF5EE]">
                  Tunnel Pulse.
                </strong>{' '}
                Switch between WARP, WireGuard, or Tor per workspace with one click.
              </p>
            </div>

            {/* CELL 4: Checks and review */}
            <div className="p-6 sm:p-10 flex flex-col justify-between">
              <div className="h-[190px] sm:h-[220px] flex items-center justify-center">
                <div className="w-full max-w-[340px] rounded-[14px] bg-white/95 dark:bg-[#1D1714]/95 border border-[var(--band-rule)] p-4 space-y-2.5 shadow-xs">
                  <div className="space-y-1.5 text-[12px] text-[#31231D]/76 dark:text-[#FAF5EE]/76">
                    <div className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-[#10762D] dark:text-[#5DC97B] shrink-0" />
                      <span>Dry-run probe passed</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-[#10762D] dark:text-[#5DC97B] shrink-0" />
                      <span>Local network protected</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-[#10762D] dark:text-[#5DC97B] shrink-0" />
                      <span>Encrypted local storage</span>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-[var(--band-rule)] flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#31231D] dark:text-[#FAF5EE]">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#10762D] dark:text-[#5DC97B] shrink-0" />
                      <span>{checkApproved ? 'Approved in tab' : 'Ready to try'}</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => setCheckApproved((a) => !a)}
                      className="min-h-[32px] px-3 rounded-[8px] bg-[#31231D] dark:bg-[#FAF5EE] text-[#FCF9F4] dark:text-[#120E0C] text-[11.5px] font-medium hover:opacity-90 transition-opacity cursor-pointer"
                    >
                      {checkApproved ? 'Reset' : 'Approve'}
                    </button>
                  </div>
                </div>
              </div>

              <p className="mt-6 text-[14.5px] sm:text-[15.5px] leading-[1.58] text-[#31231D]/70 dark:text-[#FAF5EE]/70">
                <strong className="font-medium text-[#31231D] dark:text-[#FAF5EE]">
                  Checks and review.
                </strong>{' '}
                Agents verify every step and pause at logins or checkouts for your say.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
