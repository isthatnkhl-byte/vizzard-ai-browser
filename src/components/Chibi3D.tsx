import { memo, useEffect, useState } from 'react';
import { motion } from 'motion/react';
import type { ChibiVariant } from '../three/chibiModels';
import type { CompanionActivity, CompanionPoseMode } from '../three/companionModels';
import { getKodaSnapshot, subscribeKodaSnapshots } from '../three/kodaSnapshotCache';

interface Chibi3DProps {
  variant: ChibiVariant;
  activity?: CompanionActivity;
  pose?: CompanionPoseMode;
  interactive?: boolean;
  staticMode?: boolean;
  hideFallbackUntilReady?: boolean;
  className?: string;
  ariaLabel?: string;
  fallbackSrc?: string;
  onSelect?: () => void;
}

const VARIANT_TO_KODA_ACTIVITY: Record<ChibiVariant, CompanionActivity> = {
  vex: 'greet',
  mira: 'thinking',
  rhea: 'reading',
  orin: 'searching',
  koda: 'celebrate',
  sit: 'idle',
  typist: 'typing',
  custom: 'waiting',
};

const DEFAULT_FALLBACK_IMAGE = '/src/assets/images/chibi_koda.png';

/**
 * High-performance 2D Snapshot Renderer for Koda.
 * Displays crisp transparent PNG snapshots baked once from the real rigged `koda.glb`.
 * Supports `staticMode` for rock-still hero framing with zero popping or hover movement.
 */
export const Chibi3D = memo(function Chibi3D({
  variant,
  activity: activityOverride,
  pose = 'full',
  interactive = true,
  staticMode = false,
  hideFallbackUntilReady = false,
  className = '',
  ariaLabel,
  fallbackSrc,
  onSelect,
}: Chibi3DProps) {
  const activity = activityOverride ?? VARIANT_TO_KODA_ACTIVITY[variant] ?? 'idle';
  const [src, setSrc] = useState<string | null>(() => getKodaSnapshot(activity, pose));

  useEffect(() => {
    const sync = () => {
      const cached = getKodaSnapshot(activity, pose);
      if (cached) setSrc(cached);
    };
    sync();
    return subscribeKodaSnapshots(sync);
  }, [activity, pose]);

  // In static/hero mode, never pop from an unrelated fallback drawing to the real koda.glb snapshot
  if (hideFallbackUntilReady && !src) {
    return (
      <div
        className={`w-full h-full ${className}`}
        aria-label={ariaLabel || `Koda (${activity})`}
      />
    );
  }

  const resolvedSrc = src || fallbackSrc || DEFAULT_FALLBACK_IMAGE;

  if (staticMode) {
    return (
      <img
        src={resolvedSrc}
        alt={ariaLabel || `Koda (${activity})`}
        draggable={false}
        decoding="async"
        fetchPriority="high"
        className={`object-contain select-none pointer-events-none transition-opacity duration-300 ${
          src ? 'opacity-100' : 'opacity-0'
        } ${className}`}
      />
    );
  }

  const handleClick = () => {
    if (!interactive) return;
    onSelect?.();
  };

  return (
    <motion.img
      src={resolvedSrc}
      alt={ariaLabel || `Koda (${activity})`}
      draggable={false}
      decoding="async"
      onClick={interactive ? handleClick : undefined}
      whileHover={interactive ? { y: -2 } : undefined}
      transition={{ duration: 0.16, ease: 'easeOut' }}
      className={`object-contain select-none will-change-transform ${
        interactive
          ? 'cursor-pointer transition-[filter] duration-200 hover:drop-shadow-[0_10px_18px_rgba(20,19,18,0.12)] dark:hover:drop-shadow-[0_10px_22px_rgba(255,244,230,0.10)]'
          : 'pointer-events-none'
      } ${className}`}
    />
  );
});
