import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { TRUSTED_COMPANIES } from '../data/vizzardData';
import { Chibi3D } from './Chibi3D';
import { wakeKodaAnimationBake } from '../three/kodaSnapshotCache';
import { ReelSection, UNSLOP_EASE, ViewportMarquee } from './MotionPrimitives';
import {
  QuotientAsciiCluster,
  QuotientCloudSticker,
  SketchCursorTrail,
  SketchTabStack,
} from './SketchDoodles';

const LIVE_PREVIEW_VIDEO_SRC =
  '/assets/aistudio/d6995c70-caad-46dc-b0fe-3c1638e36ad4_8581128a.mp4';

/**
 * Silent, non-interactive looping live preview of Vizzard Browser running a workflow.
 * Enforces zero audio, zero native controls, and seamless playback whenever visible.
 */
function LivePortalVideoPreview() {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    const container = containerRef.current;
    if (!video || !container) return;

    const forceMutedPlay = () => {
      video.muted = true;
      video.defaultMuted = true;
      video.volume = 0;
      if (video.paused) {
        const playPromise = video.play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(() => {});
        }
      }
    };

    const warmupObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          video.preload = 'auto';
          warmupObserver.disconnect();
        }
      },
      { rootMargin: '1100px 0px', threshold: 0 },
    );

    warmupObserver.observe(container);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          video.preload = 'auto';
          forceMutedPlay();
        } else if (!video.paused) {
          video.pause();
        }
      },
      { rootMargin: '320px 0px', threshold: 0.01 },
    );

    observer.observe(container);

    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        const rect = container.getBoundingClientRect();
        const isNearViewport = rect.bottom > -320 && rect.top < window.innerHeight + 320;
        if (isNearViewport) forceMutedPlay();
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      warmupObserver.disconnect();
      observer.disconnect();
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      onContextMenu={(e) => e.preventDefault()}
      style={{ contain: 'layout paint style' }}
      className="relative w-full aspect-video rounded-[14px] sm:rounded-[20px] overflow-hidden border border-[#FBF4EA]/45 dark:border-[#FAF4EB]/14 bg-[#FAF8F4] dark:bg-[#15100D] shadow-[0_28px_72px_rgba(45,32,26,0.22)] dark:shadow-[0_32px_84px_rgba(0,0,0,0.62)] select-none"
    >
      <video
        ref={videoRef}
        src={LIVE_PREVIEW_VIDEO_SRC}
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        disablePictureInPicture
        disableRemotePlayback
        controlsList="nodownload noplaybackrate noremoteplayback"
        tabIndex={-1}
        aria-label="Vizzard Browser live workflow preview"
        className="block h-full w-full object-cover pointer-events-none select-none"
      />
    </div>
  );
}

interface HeroBrowserStageProps {
  heroUnlocked: boolean;
  externalLocked?: boolean;
  onHeroComplete: () => void;
  onHeroRelock: () => void;
  onOpenDownload: (platform?: 'android' | 'macos' | 'windows') => void;
  selectedCompanionId: string;
  onSelectCompanion: (id: string) => void;
}

const WORD_VARIANTS = {
  enter: (dir: 1 | -1) => ({
    opacity: 0,
    y: dir === 1 ? 26 : -26,
  }),
  center: {
    opacity: 1,
    y: 0,
  },
  exit: (dir: 1 | -1) => ({
    opacity: 0,
    y: dir === 1 ? -26 : 26,
  }),
};

interface HeroWordStep {
  word: string;
  lightColor: string;
  darkColor: string;
  haloLight: string;
  haloDark: string;
}

const HERO_STEPS: HeroWordStep[] = [
  {
    word: 'browse',
    lightColor: '#445BD1',
    darkColor: '#8CA0FF',
    haloLight: 'rgba(68, 91, 209, 0.16)',
    haloDark: 'rgba(124, 146, 255, 0.24)',
  },
  {
    word: 'automate',
    lightColor: '#F27141',
    darkColor: '#FF946E',
    haloLight: 'rgba(242, 113, 65, 0.18)',
    haloDark: 'rgba(255, 143, 102, 0.24)',
  },
  {
    word: 'research',
    lightColor: '#10762D',
    darkColor: '#58B978',
    haloLight: 'rgba(16, 118, 45, 0.16)',
    haloDark: 'rgba(88, 185, 120, 0.22)',
  },
  {
    word: 'talk',
    lightColor: '#D95497',
    darkColor: '#F29AC6',
    haloLight: 'rgba(238, 128, 183, 0.18)',
    haloDark: 'rgba(242, 154, 198, 0.24)',
  },
  {
    word: 'analyse',
    lightColor: '#C98200',
    darkColor: '#FFD659',
    haloLight: 'rgba(254, 201, 29, 0.18)',
    haloDark: 'rgba(255, 214, 89, 0.22)',
  },
  {
    word: 'and more',
    lightColor: '#31231D',
    darkColor: '#FAF5EE',
    haloLight: 'rgba(242, 113, 65, 0.16)',
    haloDark: 'rgba(255, 143, 102, 0.22)',
  },
];

interface DoodleTone {
  ink: string;
  inkMid: string;
  inkFaint: string;
  accent: string;
  isDark: boolean;
}

/** Hand-drawn Saturn doodle: off-center marker wash + loose triple-pass sphere + cross-hatching + overshoot ring */
function DoodleSaturn({
  x,
  y,
  scale = 1,
  rotate = -16,
  t,
}: {
  x: number;
  y: number;
  scale?: number;
  rotate?: number;
  t: DoodleTone;
}) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
      {/* Off-center marker/highlighter dab (classic sketchbook doodle look) */}
      <path
        d="M-11 -2C-12 -10 -4 -14 4 -12C11 -10 15 -4 13 4C11 11 4 14 -4 12C-10 10 -11 5 -11 -2Z"
        transform="translate(2.5 2)"
        fill={t.accent}
        opacity={t.isDark ? 0.16 : 0.13}
        style={{ transition: 'fill 320ms ease' }}
      />
      {/* Back broken sketch loop of ring */}
      <path
        d="M-24 1C-19 -6 -8 -9 2 -8M9 -7C17 -6 23 -3 25 1"
        stroke={t.inkMid}
        strokeWidth="1.05"
        strokeLinecap="round"
      />
      {/* Loose overlapping double-pen planet outline */}
      <path
        d="M-13 1C-14 -8 -7 -14 1 -13.5C9 -13 14.5 -7 13.5 1.5C12.5 9.5 6 14.5 -2 13.5C-10 12.5 -14 7 -12.5 -1.5"
        stroke={t.ink}
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M-12 -3C-9 -12 1 -15 9 -11C15 -7 15 4 10 10C4 15 -8 14 -12.5 5"
        stroke={t.inkMid}
        strokeWidth="0.9"
        strokeLinecap="round"
      />
      {/* Hand-drawn pen cross-hatching shadow on lower-right side */}
      <path
        d="M3 -10L9 -5M5 -6L11 -1M4 -1L11 4M1 3L9 8M-2 7L5 11M7 1L3 9"
        stroke={t.inkMid}
        strokeWidth="0.85"
        strokeLinecap="round"
      />
      {/* Loose double-pass ring sweeping past edges with slight overshoot */}
      <path
        d="M-30 -2C-22 8 18 10 31 -1"
        stroke={t.accent}
        strokeWidth="1.45"
        strokeLinecap="round"
        opacity={t.isDark ? 0.58 : 0.48}
        style={{ transition: 'stroke 320ms ease' }}
      />
      <path
        d="M-27 1.5C-16 11 16 12 28 1.5"
        stroke={t.ink}
        strokeWidth="1.05"
        strokeLinecap="round"
      />
      {/* Tiny sketchy moon doodle */}
      <path
        d="M21 -12C23 -14 26 -13 25.5 -10.5C25 -8 22 -8.5 21 -11"
        stroke={t.ink}
        strokeWidth="1"
        strokeLinecap="round"
      />
    </g>
  );
}

/** Hand-drawn crater planet doodle with imperfect oval craters & sketchy moon orbit loop */
function DoodleCraterPlanet({
  x,
  y,
  scale = 1,
  t,
}: {
  x: number;
  y: number;
  scale?: number;
  t: DoodleTone;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {/* Loose wobbly hand-drawn moon loop */}
      <path
        d="M-23 -6C-25 -15 -8 -16 8 -9C23 -2 27 8 19 12C10 16 -10 11 -21 2"
        stroke={t.inkFaint}
        strokeWidth="0.95"
        strokeLinecap="round"
        strokeDasharray="4 4 9 4"
      />
      <path
        d="M-9 -1C-10 -8 -4 -12 3 -10C9 -8 12 -2 10 5C8 10 1 12 -5 9"
        transform="translate(2 1.8)"
        fill={t.accent}
        opacity={t.isDark ? 0.14 : 0.1}
        style={{ transition: 'fill 320ms ease' }}
      />
      {/* Lumpy double-loop outline */}
      <path
        d="M-11 0C-11.5 -7 -6 -11.5 1 -11C8 -10.5 12 -5 11 1.5C10 8 4 12 -3 11C-9 10 -12 5 -10.5 -2"
        stroke={t.ink}
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <path
        d="M-10 -3.5C-7 -10 2 -12.5 8 -8C13 -3 12 6 5 10"
        stroke={t.inkMid}
        strokeWidth="0.85"
        strokeLinecap="round"
      />
      {/* Uneven doodle craters + tiny hatch scribble */}
      <path d="M-5.5 -4C-5 -6.5 -2 -6.5 -1.5 -4C-1 -2 -4.5 -1.5 -5.5 -4Z" stroke={t.inkMid} strokeWidth="0.95" strokeLinecap="round" />
      <path d="M2 2.5C2.5 0.5 5.5 1 5.5 3C5.5 4.8 2.5 4.5 2 2.5Z" stroke={t.inkMid} strokeWidth="0.9" strokeLinecap="round" />
      <path d="M-4 5.5C-3 4.5 -1.5 4.5 -1.5 6M5 -5.5L8 -3M6 -2L9 0.5" stroke={t.inkMid} strokeWidth="0.85" strokeLinecap="round" />
      {/* Tiny scribbled satellite */}
      <path
        d="M-19 -8C-17.5 -10.5 -14 -9.5 -14.5 -7C-15 -4.5 -18.5 -5.5 -18.5 -8"
        fill={t.accent}
        fillOpacity={t.isDark ? 0.35 : 0.25}
        stroke={t.ink}
        strokeWidth="1"
        strokeLinecap="round"
        style={{ transition: 'fill 320ms ease' }}
      />
    </g>
  );
}

/** Hand-drawn striped orb doodle with wavy scribble bands & broken loop */
function DoodleStripedOrb({
  x,
  y,
  scale = 1,
  t,
}: {
  x: number;
  y: number;
  scale?: number;
  t: DoodleTone;
}) {
  return (
    <g transform={`translate(${x} ${y}) rotate(12) scale(${scale})`}>
      <path
        d="M-10 0C-10 -7 -4 -11 2 -10C8 -9 11 -4 10 3C9 8 3 11 -4 9"
        transform="translate(1.8 1.6)"
        fill={t.accent}
        opacity={t.isDark ? 0.14 : 0.1}
        style={{ transition: 'fill 320ms ease' }}
      />
      <path
        d="M-11 1C-12 -6 -6 -12 1 -11.5C8 -11 12 -5 11.5 1.5C11 8 5 12 -2 11.5C-8.5 11 -12 6 -10.5 -1.5"
        stroke={t.ink}
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <path
        d="M-9 -4C-4 -5.5 2 -5 8 -2.5M-10.5 0.5C-4 -1 3 -0.5 10.5 1.5M-8 5C-3 4 3 4.5 8 6.5"
        stroke={t.inkMid}
        strokeWidth="0.95"
        strokeLinecap="round"
      />
      {/* Zig-zag scribble belt */}
      <path
        d="M-6 -1.5L-4 -3L-2 -1L0 -2.8L2 -0.8L4 -2.2"
        stroke={t.accent}
        strokeWidth="0.95"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity={t.isDark ? 0.65 : 0.5}
        style={{ transition: 'stroke 320ms ease' }}
      />
      {/* Little looping satellite trail */}
      <path d="M-15 8C-6 16 10 15 16 6" stroke={t.inkFaint} strokeWidth="0.95" strokeLinecap="round" strokeDasharray="3 3" />
      <path d="M14.5 4.5C16.5 3.5 18 5.5 16.5 7C15 8 13.8 6 15 4.5" stroke={t.ink} strokeWidth="0.95" strokeLinecap="round" />
    </g>
  );
}

/** Hand-drawn crescent moon doodle with overshoot ink lines & inner hatch ticks */
function DoodleCrescentMoon({
  x,
  y,
  scale = 1,
  t,
}: {
  x: number;
  y: number;
  scale?: number;
  t: DoodleTone;
}) {
  return (
    <g transform={`translate(${x} ${y}) rotate(-16) scale(${scale})`}>
      <path
        d="M2 -11C-5 -10 -10.5 -4 -10.5 3.2C-10.5 10 -4 15.5 3.8 15.5C8.5 15.5 12.5 13 14.8 9C8.8 10.2 3 6.2 2.4 0C2 -5 4.6 -9 9 -11C6.8 -11.4 4.5 -11.4 2 -11Z"
        transform="translate(1.8 1.5)"
        fill={t.accent}
        opacity={t.isDark ? 0.18 : 0.14}
        style={{ transition: 'fill 320ms ease' }}
      />
      <path
        d="M3 -11.5C-5 -10.5 -11 -4.5 -10.8 3.2C-10.6 10.5 -4 16 4 15.8C8.8 15.6 13 13 15.5 8.8C8.5 10.5 2.5 6.4 2 0C1.6 -5.2 4.4 -9.5 9.6 -11.5C7 -12 5 -12 3 -11.5Z"
        stroke={t.ink}
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Loose second ink contour + shading ticks */}
      <path
        d="M0 -9.5C-6.5 -7.5 -9.5 -2 -8.8 4.5C-8 10 -3 14 3.5 14"
        stroke={t.inkMid}
        strokeWidth="0.85"
        strokeLinecap="round"
      />
      <path
        d="M-7 1L-2 -1M-7.5 5.5L-2 3.5M-5 9.5L0.5 8M-1 13L4 11.5"
        stroke={t.inkMid}
        strokeWidth="0.85"
        strokeLinecap="round"
      />
    </g>
  );
}

/** Tiny hand-drawn spiral galaxy swirl doodle */
function DoodleGalaxySwirl({ x, y, scale = 1, t }: { x: number; y: number; scale?: number; t: DoodleTone }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(-18) scale(${scale})`}>
      <path
        d="M0 0C3 -2 5 2 2 5C-2 8 -8 5 -8 -1C-8 -7 0 -11 7 -8C14 -5 16 5 10 11"
        stroke={t.inkMid}
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      <path
        d="M-12 -4C-14 -7 -12 -10 -10 -11M13 10C15 7 15 4 14 2"
        stroke={t.accent}
        strokeWidth="1.05"
        strokeLinecap="round"
        opacity={t.isDark ? 0.55 : 0.45}
        style={{ transition: 'stroke 320ms ease' }}
      />
      <circle cx="0.5" cy="0.5" r="1.3" fill={t.ink} />
    </g>
  );
}

/** Imperfect 5-point notebook doodle star drawn in a single continuous pen stroke */
function DoodleFivePointStar({
  x,
  y,
  scale = 1,
  rotate = 0,
  filled = false,
  t,
}: {
  x: number;
  y: number;
  scale?: number;
  rotate?: number;
  filled?: boolean;
  t: DoodleTone;
}) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
      <path
        d="M0 -8L2.2 -2.4L8.2 -2L3.4 1.6L5.2 7.6L0 4L-5.2 7.4L-3.3 1.5L-8 -2.1L-2 -2.5L0.3 -8.2"
        fill={filled ? t.accent : 'none'}
        fillOpacity={filled ? (t.isDark ? 0.25 : 0.18) : 0}
        stroke={filled ? t.accent : t.ink}
        strokeWidth="1.1"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity={filled ? (t.isDark ? 0.72 : 0.58) : 1}
        style={{ transition: 'stroke 320ms ease, fill 320ms ease' }}
      />
    </g>
  );
}

/** Sketchy shooting comet with loose loop-de-loop wavy tail */
function DoodleComet({ x, y, scale = 1, t }: { x: number; y: number; scale?: number; t: DoodleTone }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {/* Wavy dashed doodle trail */}
      <path
        d="M2 -1C16 1 28 -4 39 -12M6 4C20 6 33 1 44 -6"
        stroke={t.accent}
        strokeWidth="1.1"
        strokeLinecap="round"
        strokeDasharray="3 4 6 3"
        opacity={t.isDark ? 0.52 : 0.4}
        style={{ transition: 'stroke 320ms ease' }}
      />
      <path
        d="M12 -5C15 -10 21 -9 20 -4C19 0 26 -1 30 -7"
        stroke={t.inkFaint}
        strokeWidth="0.9"
        strokeLinecap="round"
      />
      <DoodleFivePointStar x={-4} y={0} scale={0.78} rotate={12} filled={true} t={t} />
    </g>
  );
}

/** Hand-drawn 4-line uneven sparkle doodle */
function DoodleSpark({ x, y, scale = 1, t }: { x: number; y: number; scale?: number; t: DoodleTone }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} stroke={t.inkMid} strokeWidth="1.05" strokeLinecap="round">
      <path d="M0 -6C0.4 -2 0.2 2 -0.3 6" />
      <path d="M-5.5 0.3C-1.5 -0.2 2 0.2 5.8 -0.2" />
      <path d="M-2.8 -2.8L2.8 2.6M2.6 -2.6L-2.5 2.8" strokeWidth="0.8" opacity="0.7" />
    </g>
  );
}

/**
 * Lightweight sketchy cosmic doodle backdrop: zero CSS blur filters, zero WebGL loops.
 * Combines soft CSS chromatic radial halos with authentic pen-on-paper sketchy doodles
 * (overlapping double ink passes, cross-hatching, off-center marker fills, crooked stars,
 * spiral galaxy, and loose orbital tracks) tuned cleanly for both desktop and Android portrait views.
 */
function SketchyModernGlow({
  accentColor,
  haloColor,
  isDark,
}: {
  accentColor: string;
  haloColor: string;
  isDark: boolean;
}) {
  const tone: DoodleTone = {
    ink: isDark ? 'rgba(250, 245, 238, 0.42)' : 'rgba(49, 35, 29, 0.34)',
    inkMid: isDark ? 'rgba(250, 245, 238, 0.26)' : 'rgba(49, 35, 29, 0.21)',
    inkFaint: isDark ? 'rgba(250, 245, 238, 0.14)' : 'rgba(49, 35, 29, 0.10)',
    accent: accentColor,
    isDark,
  };

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Multi-layered pure CSS radial glows (compositor friendly, zero blur() lag) */}
      <div
        className="absolute inset-0 transition-opacity duration-300"
        style={{
          background: [
            `radial-gradient(ellipse 46% 38% at 50% 44%, ${haloColor} 0%, transparent 72%)`,
            `radial-gradient(circle at 20% 30%, ${haloColor} 0%, transparent 36%)`,
            `radial-gradient(circle at 80% 68%, ${haloColor} 0%, transparent 40%)`,
          ].join(', '),
        }}
      />

      {/* Desktop & laptop hand-drawn sketchy doodles (wide oval fully visible inside viewport) */}
      <svg
        viewBox="0 0 1440 900"
        fill="none"
        preserveAspectRatio="xMidYMid meet"
        xmlns="http://www.w3.org/2000/svg"
        className="hidden lg:block absolute inset-0 h-full w-full"
      >
        {/* Loose multi-pass sketchy hand-drawn orbits — wide horizontal extent, zero top/bottom clipping */}
        <path
          d="M68 460C44 190 388 44 744 48C1098 52 1396 202 1370 472C1346 720 1058 858 704 852C358 846 90 716 68 460"
          stroke={tone.inkMid}
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeDasharray="10 8 24 9 5 9"
        />
        <path
          d="M92 440C78 204 408 64 756 68C1090 72 1370 220 1344 476C1322 710 1040 838 692 832C374 826 106 680 92 440"
          stroke={tone.inkFaint}
          strokeWidth="0.95"
          strokeLinecap="round"
        />
        <path
          d="M152 480C124 252 418 108 742 112C1064 116 1320 264 1288 496C1260 704 992 802 702 792C422 782 178 696 152 480"
          stroke={accentColor}
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeDasharray="14 10 6 12 22 9"
          opacity={isDark ? 0.36 : 0.28}
          style={{ transition: 'stroke 320ms ease' }}
        />
        <path
          d="M64 662C276 474 624 318 986 280C1214 256 1372 308 1396 398"
          stroke={accentColor}
          strokeWidth="1.45"
          strokeLinecap="round"
          opacity={isDark ? 0.25 : 0.2}
          style={{ transition: 'stroke 320ms ease' }}
        />
        <path
          d="M86 684C304 500 644 348 1002 304C1204 282 1354 328 1380 404"
          stroke={tone.inkFaint}
          strokeWidth="0.95"
          strokeLinecap="round"
          strokeDasharray="6 9"
        />
        {/* Little sketchy loop-de-loop along upper orbit */}
        <path
          d="M876 112C890 100 904 110 896 122C888 132 876 124 884 114C896 102 920 106 934 114"
          stroke={tone.inkMid}
          strokeWidth="1"
          strokeLinecap="round"
        />

        {/* Hand-drawn cosmic doodles framed safely inside the wide oval margins */}
        <DoodleSaturn x={144} y={214} scale={1.16} rotate={-16} t={tone} />
        <DoodleCraterPlanet x={1302} y={220} scale={1.16} t={tone} />
        <DoodleStripedOrb x={178} y={688} scale={1.12} t={tone} />
        <DoodleCrescentMoon x={1278} y={666} scale={1.12} t={tone} />
        <DoodleGalaxySwirl x={384} y={114} scale={0.98} t={tone} />
        <DoodleSaturn x={1118} y={766} scale={0.64} rotate={14} t={tone} />
        <DoodleCraterPlanet x={1024} y={120} scale={0.6} t={tone} />
        <DoodleComet x={1248} y={468} scale={1.16} t={tone} />

        {/* Crooked 5-point notebook stars & sparkles */}
        <DoodleFivePointStar x={92} y={410} scale={0.95} rotate={-12} filled={true} t={tone} />
        <DoodleFivePointStar x={1162} y={126} scale={0.85} rotate={18} filled={true} t={tone} />
        <DoodleFivePointStar x={346} y={766} scale={0.8} rotate={-8} filled={false} t={tone} />
        <DoodleFivePointStar x={1184} y={584} scale={0.68} rotate={24} filled={false} t={tone} />
        <DoodleSpark x={248} y={276} scale={1} t={tone} />
        <DoodleSpark x={1354} y={358} scale={0.95} t={tone} />
        <DoodleSpark x={116} y={562} scale={0.9} t={tone} />
        <DoodleSpark x={906} y={818} scale={0.85} t={tone} />

        {/* Loose sketchy ink flecks */}
        <circle cx="272" cy="614" r="2.2" fill={accentColor} opacity={isDark ? 0.45 : 0.34} style={{ transition: 'fill 320ms ease' }} />
        <circle cx="490" cy="794" r="2.4" fill="none" stroke={tone.ink} strokeWidth="1.05" />
        <circle cx="628" cy="70" r="1.8" fill={tone.inkMid} />
        <circle cx="1344" cy="566" r="2" fill={accentColor} opacity={isDark ? 0.42 : 0.3} style={{ transition: 'fill 320ms ease' }} />
      </svg>

      {/* Mobile / Android portrait hand-drawn sketchy doodles */}
      <svg
        viewBox="0 0 430 900"
        fill="none"
        preserveAspectRatio="xMidYMid meet"
        xmlns="http://www.w3.org/2000/svg"
        className="lg:hidden absolute inset-0 h-full w-full"
      >
        {/* Loose portrait sketchy orbits + loop-de-loop */}
        <path
          d="M28 452C14 218 96 86 215 90C336 94 414 226 400 456C386 686 320 818 214 814C106 810 42 684 28 452"
          stroke={tone.inkMid}
          strokeWidth="1.15"
          strokeLinecap="round"
          strokeDasharray="9 8 18 8 4 8"
        />
        <path
          d="M46 446C38 242 114 114 222 120C328 126 396 254 384 460C372 666 306 786 206 782C108 778 54 646 46 446"
          stroke={accentColor}
          strokeWidth="1.3"
          strokeLinecap="round"
          strokeDasharray="12 9 5 10"
          opacity={isDark ? 0.34 : 0.28}
          style={{ transition: 'stroke 320ms ease' }}
        />
        <path
          d="M18 594C102 454 220 338 398 286"
          stroke={accentColor}
          strokeWidth="1.35"
          strokeLinecap="round"
          opacity={isDark ? 0.26 : 0.21}
          style={{ transition: 'stroke 320ms ease' }}
        />
        <path
          d="M32 612C116 476 234 364 406 312"
          stroke={tone.inkFaint}
          strokeWidth="0.95"
          strokeLinecap="round"
          strokeDasharray="4 7"
        />
        {/* Cute pen loop-de-loop along lower orbit */}
        <path
          d="M214 780C226 770 236 779 229 788C222 796 212 789 220 781C230 772 248 774 260 779"
          stroke={tone.inkMid}
          strokeWidth="1"
          strokeLinecap="round"
        />

        {/* Hand-drawn doodles framed inside 430x900 */}
        <DoodleSaturn x={64} y={166} scale={1.04} rotate={-15} t={tone} />
        <DoodleCraterPlanet x={360} y={158} scale={1.0} t={tone} />
        <DoodleGalaxySwirl x={224} y={110} scale={0.85} t={tone} />
        <DoodleStripedOrb x={58} y={708} scale={1.0} t={tone} />
        <DoodleCrescentMoon x={364} y={686} scale={1.0} t={tone} />
        <DoodleSaturn x={282} y={796} scale={0.56} rotate={14} t={tone} />
        <DoodleCraterPlanet x={48} y={476} scale={0.62} t={tone} />
        <DoodleComet x={324} y={460} scale={0.95} t={tone} />

        {/* Crooked 5-point doodle stars & uneven sparkles */}
        <DoodleFivePointStar x={52} y={254} scale={0.85} rotate={-14} filled={true} t={tone} />
        <DoodleFivePointStar x={140} y={784} scale={0.78} rotate={16} filled={false} t={tone} />
        <DoodleFivePointStar x={352} y={546} scale={0.68} rotate={-10} filled={true} t={tone} />
        <DoodleSpark x={358} y={228} scale={0.92} t={tone} />
        <DoodleSpark x={76} y={632} scale={0.9} t={tone} />

        <circle cx="152" cy="144" r="2" fill={tone.inkMid} />
        <circle cx="316" cy="188" r="2.2" fill={accentColor} opacity={isDark ? 0.45 : 0.34} style={{ transition: 'fill 320ms ease' }} />
        <circle cx="118" cy="672" r="2.2" fill={accentColor} opacity={isDark ? 0.45 : 0.34} style={{ transition: 'fill 320ms ease' }} />
      </svg>
    </div>
  );
}

/**
 * Full-bleed modern signature calligraphy headline inspired by Faustine/stoneware.
 * Uses Qwitcher Grypen (closest free Google Font ruling-pen script) anchored by
 * organic hand-inked beginning and ending swash lines that sweep edge-to-edge horizontally.
 */
function HeroDisplayHeadline({ text }: { text: string }) {
  return (
    <div className="relative flex w-full items-center justify-center overflow-visible">
      {/* Left edge-to-letter sweeping entry swash */}
      <svg
        viewBox="0 0 360 44"
        fill="none"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="h-[42px] sm:h-[58px] lg:h-[68px] flex-1 min-w-[20px] -mr-2 sm:-mr-4 translate-y-[0.22em] text-[#31231D] dark:text-[#FAF5EE] pointer-events-none"
      >
        <path
          d="M0 24C84 26 168 18 242 22C292 25 326 24 360 19"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      <h1
        className="relative z-10 shrink-0 font-[family-name:var(--font-script)] font-bold leading-[0.86] text-[#31231D] dark:text-[#FAF5EE] text-center select-none whitespace-nowrap px-1 sm:px-2"
        style={{ fontSize: 'clamp(2.9rem, 11.4vw, 10.6rem)' }}
      >
        {text}
      </h1>

      {/* Right letter-to-edge sweeping exit swash */}
      <svg
        viewBox="0 0 360 44"
        fill="none"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="h-[42px] sm:h-[58px] lg:h-[68px] flex-1 min-w-[20px] -ml-2 sm:-ml-4 translate-y-[0.18em] text-[#31231D] dark:text-[#FAF5EE] pointer-events-none"
      >
        <path
          d="M0 23C48 27 110 26 184 19C252 13 308 16 360 14"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
}

export function HeroBrowserStage({
  heroUnlocked,
  externalLocked = false,
  onHeroComplete,
  onHeroRelock,
}: HeroBrowserStageProps) {
  const [wordIndex, setWordIndex] = useState(heroUnlocked ? HERO_STEPS.length - 1 : 0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [isDark, setIsDark] = useState<boolean>(() =>
    typeof document !== 'undefined' ? document.documentElement.classList.contains('dark') : false,
  );

  const indexRef = useRef(wordIndex);
  const lastStepAtRef = useRef(0);
  const reachedLastAtRef = useRef(0);
  const unlockedAtRef = useRef(0);
  const touchStartYRef = useRef<number | null>(null);
  const unlockedRef = useRef(heroUnlocked);
  const externalLockedRef = useRef(externalLocked);

  useEffect(() => {
    externalLockedRef.current = externalLocked;
  }, [externalLocked]);

  useEffect(() => {
    indexRef.current = wordIndex;
  }, [wordIndex]);

  useEffect(() => {
    const wasUnlocked = unlockedRef.current;
    unlockedRef.current = heroUnlocked;
    if (heroUnlocked) {
      if (!wasUnlocked) unlockedAtRef.current = performance.now();
      setWordIndex(HERO_STEPS.length - 1);
      wakeKodaAnimationBake();
    }
  }, [heroUnlocked]);

  useEffect(() => {
    const syncTheme = () => setIsDark(document.documentElement.classList.contains('dark'));
    syncTheme();
    const obs = new MutationObserver(syncTheme);
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => obs.disconnect();
  }, []);

  // Bidirectional scroll-lock:
  // - Locked: scroll down steps forward ("browse" -> "and more" -> unlock + show navbar)
  //           scroll up steps backward ("and more" -> ... -> "browse")
  // - Unlocked at top (scrollY <= 4): scrolling up re-locks, hides navbar, and reverses back from "and more"
  useEffect(() => {
    if (!heroUnlocked) {
      window.scrollTo(0, 0);
    }

    const stepDirection = (dir: 1 | -1) => {
      const now = performance.now();
      if (now - lastStepAtRef.current < 175) return;

      const cur = indexRef.current;
      if (dir === 1) {
        if (cur < HERO_STEPS.length - 1) {
          const next = cur + 1;
          indexRef.current = next;
          setDirection(1);
          setWordIndex(next);
          lastStepAtRef.current = now;
          if (next === HERO_STEPS.length - 1) {
            reachedLastAtRef.current = now;
          }
        } else if (now - reachedLastAtRef.current > 240) {
          // One extra scroll down after "and more" unlocks full page scrolling & reveals navbar
          unlockedRef.current = true;
          unlockedAtRef.current = now;
          onHeroComplete();
        }
      } else if (cur > 0) {
        const prev = cur - 1;
        indexRef.current = prev;
        setDirection(-1);
        setWordIndex(prev);
        lastStepAtRef.current = now;
      }
    };

    const tryRelockOnScrollUp = (): boolean => {
      const now = performance.now();
      if (!unlockedRef.current) return false;
      if (window.scrollY > 4) return false;
      if (now - unlockedAtRef.current < 420) return false;

      // Immediately hide navbar, lock at top, and begin reversing from "and more" -> "analyse"
      unlockedRef.current = false;
      const prevIdx = Math.max(0, HERO_STEPS.length - 2);
      indexRef.current = prevIdx;
      setDirection(-1);
      setWordIndex(prevIdx);
      lastStepAtRef.current = now;
      onHeroRelock();
      return true;
    };

    const onWheel = (e: WheelEvent) => {
      if (externalLockedRef.current) return;
      if (unlockedRef.current) {
        if (e.deltaY < -8 && tryRelockOnScrollUp()) {
          e.preventDefault();
        }
        return;
      }
      e.preventDefault();
      if (Math.abs(e.deltaY) < 10) return;
      stepDirection(e.deltaY > 0 ? 1 : -1);
    };

    const onTouchStart = (e: TouchEvent) => {
      if (externalLockedRef.current) return;
      touchStartYRef.current = e.touches[0]?.clientY ?? null;
    };

    const onTouchMove = (e: TouchEvent) => {
      if (externalLockedRef.current) return;
      if (touchStartYRef.current === null) return;
      const curY = e.touches[0]?.clientY ?? touchStartYRef.current;
      const delta = touchStartYRef.current - curY;

      if (unlockedRef.current) {
        if (delta < -22 && tryRelockOnScrollUp()) {
          touchStartYRef.current = curY;
          e.preventDefault();
        }
        return;
      }

      e.preventDefault();
      if (Math.abs(delta) >= 28) {
        touchStartYRef.current = curY;
        stepDirection(delta > 0 ? 1 : -1);
      }
    };

    const onTouchEnd = () => {
      touchStartYRef.current = null;
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (externalLockedRef.current) return;
      if (unlockedRef.current) {
        if ((e.key === 'ArrowUp' || e.key === 'PageUp') && tryRelockOnScrollUp()) {
          e.preventDefault();
        }
        return;
      }
      if (e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === ' ') {
        e.preventDefault();
        stepDirection(1);
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault();
        stepDirection(-1);
      }
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: false });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [heroUnlocked, onHeroComplete, onHeroRelock]);

  const activeStep = HERO_STEPS[wordIndex];
  const activeColor = isDark ? activeStep.darkColor : activeStep.lightColor;
  const activeHalo = isDark ? activeStep.haloDark : activeStep.haloLight;

  return (
    <>
      {/* =====================================================================
          PART 1: SCROLL-LOCKED HERO — STILL KODA + SVG BULB + STRETCHED WORDS
          ===================================================================== */}
      <section
        id="hero"
        className="relative h-[100svh] w-full overflow-hidden band-hero flex flex-col justify-between px-4 sm:px-8 lg:px-12 pt-3 pb-4 pb-safe sm:pt-6 sm:pb-6 transition-colors duration-300"
      >
        {/* Subtle crisp dot grid texture */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 ambient-dots-fine opacity-[0.34] dark:opacity-[0.22]"
        />

        {/* Lightweight sketchy modern chromatic glow backdrop (zero blur filters, zero WebGL loops) */}
        <SketchyModernGlow accentColor={activeColor} haloColor={activeHalo} isDark={isDark} />

        {/* CENTER COMPOSITION: Oversized upper typography filling width & height + upward-gazing Koda holding up the words */}
        <div className="relative z-10 flex w-full flex-1 flex-col items-center justify-center">
          {/* Full-bleed calligraphy headline & oversized scroll-swapped capability word */}
          <div className="relative z-20 flex w-full flex-col items-center text-center select-none">
            <div className="-mx-4 sm:-mx-8 lg:-mx-12 w-[calc(100%+2rem)] sm:w-[calc(100%+4rem)] lg:w-[calc(100%+6rem)] pt-1 pb-0.5 sm:pt-3 sm:pb-2">
              <HeroDisplayHeadline text="With Vizzard you can" />
            </div>

            <div className="relative -mt-0.5 sm:mt-0 grid h-[clamp(3.4rem,11vw,9.8rem)] w-full place-items-center overflow-hidden px-1">
              <AnimatePresence initial={false} custom={direction}>
                <motion.span
                  key={activeStep.word}
                  custom={direction}
                  variants={WORD_VARIANTS}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.24, ease: UNSLOP_EASE }}
                  className="col-start-1 row-start-1 block font-[family-name:var(--font-wide)] font-bold leading-[1.08] tracking-[-0.04em] whitespace-nowrap will-change-transform"
                  style={{
                    fontSize: 'clamp(2.1rem, 8.6vw, 7.8rem)',
                    color: activeColor,
                  }}
                >
                  {activeStep.word}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>

          {/* COMPLETELY STILL KODA LOOKING UPWARD WITH BOTH PALMS RAISED UNDER THE SCROLL TEXT */}
          <div className="relative z-10 -mt-5 sm:-mt-8 lg:-mt-10 flex flex-col items-center">
            <div className="relative h-[235px] w-[235px] min-[400px]:h-[260px] min-[400px]:w-[260px] sm:h-[300px] sm:w-[300px] lg:h-[325px] lg:w-[325px] xl:h-[355px] xl:w-[355px]">
              <Chibi3D
                variant="mira"
                activity="hero_uplift"
                pose="full"
                interactive={false}
                staticMode={true}
                hideFallbackUntilReady={true}
                ariaLabel="Koda looking upward holding the Vizzard capability text"
                className="relative z-20 h-full w-full"
              />

              {/* Soft grounded static contact shadow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-2 left-1/2 z-10 h-4 w-32 sm:w-44 -translate-x-1/2 rounded-full opacity-35 dark:opacity-65"
                style={{
                  background:
                    'radial-gradient(ellipse, rgba(20,19,18,0.6) 0%, transparent 74%)',
                }}
              />
            </div>

            {/* Interactive Android/mobile touch swipe & tap cue (desktop untouched) */}
            <button
              type="button"
              onClick={() => {
                if (heroUnlocked) {
                  const el = document.getElementById('live-portal');
                  el?.scrollIntoView({ behavior: 'smooth' });
                } else if (wordIndex < HERO_STEPS.length - 1) {
                  setDirection(1);
                  setWordIndex((prev) => Math.min(HERO_STEPS.length - 1, prev + 1));
                } else {
                  onHeroComplete();
                }
              }}
              className="md:hidden mt-1 min-h-[44px] px-4 inline-flex items-center justify-center rounded-full text-[12px] font-arch font-semibold tabular-nums tracking-[0.04em] text-[#31231D]/72 dark:text-[#FAF5EE]/72 active:scale-95 transition-transform select-none cursor-pointer"
            >
              {heroUnlocked
                ? 'Tap or scroll to explore ↓'
                : wordIndex === HERO_STEPS.length - 1
                  ? `Tap or swipe up to enter · ${wordIndex + 1} / ${HERO_STEPS.length}`
                  : `Tap or swipe up · ${wordIndex + 1} / ${HERO_STEPS.length}`}
            </button>
          </div>
        </div>
      </section>

      {/* =====================================================================
          PART 2: LIVE VIZZARD BROWSER PREVIEW VIDEO — FEATHERED ORANGE THEME SECTION
          ===================================================================== */}
      <ReelSection id="live-portal">
        <section className="relative py-24 sm:py-36 gouache-orange-slab transition-colors duration-300 overflow-x-clip isolate">
          {/* Organic Curved Painterly Orange / Apricot / Coral Watercolor Cloud (zero straight horizontal seams) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-[4%] inset-y-0 -z-10 gouache-vertical-feather gouache-orange-aura"
          />

          {/* Top-Right & Bottom-Left Quotient ASCII Arithmetic Clusters tucked into painted wing clouds */}
          <QuotientAsciiCluster
            variant="light"
            align="right"
            className="hidden sm:block absolute top-32 right-10 z-10 opacity-85"
          />
          <QuotientAsciiCluster
            variant="light"
            align="left"
            className="hidden sm:block absolute bottom-32 left-10 z-10 opacity-85"
          />

          <div className="max-w-[1160px] mx-auto px-3 sm:px-6 lg:px-8 relative">
            {/* Hand-drawn sketchbook frame stamps resting lightly outside corners */}
            <SketchCursorTrail className="hidden lg:block absolute -top-9 left-8 w-24 h-18 -rotate-6 pointer-events-none z-30" />
            <QuotientCloudSticker className="hidden lg:block absolute -top-8 right-10 w-24 h-16 pointer-events-none z-20" />
            <SketchTabStack className="hidden lg:block absolute -bottom-10 -right-4 w-28 h-22 rotate-6 pointer-events-none z-30" />

            <div className="relative z-20">
              <LivePortalVideoPreview />
            </div>
          </div>
        </section>
      </ReelSection>

      {/* Seamless Ecosystem Marquee */}
      <ReelSection>
        <section className="py-8 sm:py-14 overflow-hidden band-quotient-cream transition-colors duration-300">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-8 lg:px-10 text-center">
            <p className="text-[11.5px] sm:text-[12.5px] font-arch font-bold uppercase tracking-[0.12em] sm:tracking-[0.14em] text-[#2D201A]/65 dark:text-[#FAF4EB]/65 mb-5 sm:mb-7">
              Built into Chromium · Zero extensions required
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
              <div className="flex w-max animate-marquee-right items-center">
                {[0, 1].map((half) => (
                  <div
                    key={half}
                    aria-hidden={half === 1 ? true : undefined}
                    className="flex shrink-0 items-center gap-9 sm:gap-20 pr-9 sm:pr-20"
                  >
                    {[...TRUSTED_COMPANIES, ...TRUSTED_COMPANIES].map((company, idx) => (
                      <span
                        key={`hero-${half}-${company}-${idx}`}
                        className="text-[16px] sm:text-[19.5px] font-display font-medium tracking-[-0.015em] text-[#2D201A]/56 dark:text-[#FAF4EB]/56 whitespace-nowrap select-none"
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
    </>
  );
}
