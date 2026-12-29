import { memo, useEffect, useRef, useState } from 'react';
import { useInView } from 'motion/react';
import type { CompanionActivity, CompanionPoseMode } from '../three/companionModels';
import {
  getKodaFrames,
  getKodaSnapshot,
  subscribeKodaFrames,
} from '../three/kodaSnapshotCache';

interface KodaAnimatedProps {
  activity: CompanionActivity;
  pose?: CompanionPoseMode;
  fps?: number;
  interactive?: boolean;
  className?: string;
  ariaLabel?: string;
  onSelect?: () => void;
}

const DEFAULT_FPS: Partial<Record<CompanionActivity, number>> = {
  narrating: 6,
  pointing_right: 8,
  thinking: 7,
  shield: 8,
  lookout: 5,
  sitting: 6,
  reading: 6,
  searching: 7,
  typing: 10,
  celebrate: 8,
  dancing: 11,
  waving_high: 10,
  confident: 4,
  teaching_left: 8,
  teaching_right: 8,
  greet: 8,
};

/**
 * Plays crisp transparent animation loops baked once from the real rigged `koda.glb`.
 * Only advances frames while visible in the viewport for silky performance with zero
 * permanent GPU layer pinning.
 */
export const KodaAnimated = memo(function KodaAnimated({
  activity,
  pose = 'full',
  fps,
  interactive = true,
  className = '',
  ariaLabel,
  onSelect,
}: KodaAnimatedProps) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const inView = useInView(wrapRef, { amount: 0.08 });

  const [stillSrc, setStillSrc] = useState<string | null>(() =>
    getKodaSnapshot(activity, pose)
  );
  const [frames, setFrames] = useState<string[] | null>(() =>
    getKodaFrames(activity, pose)
  );
  const [frameIdx, setFrameIdx] = useState(0);

  useEffect(() => {
    const sync = () => {
      const nextStill = getKodaSnapshot(activity, pose);
      if (nextStill) setStillSrc(nextStill);
      const nextFrames = getKodaFrames(activity, pose);
      if (nextFrames) setFrames(nextFrames);
    };
    sync();
    return subscribeKodaFrames(sync);
  }, [activity, pose]);

  useEffect(() => {
    setFrameIdx(0);
  }, [activity, pose]);

  const effectiveFps = fps ?? DEFAULT_FPS[activity] ?? 6;
  const frameCount = frames?.length ?? 0;

  useEffect(() => {
    if (!inView || frameCount < 2) return;
    const intervalMs = Math.max(60, Math.round(1000 / effectiveFps));
    const timer = window.setInterval(() => {
      setFrameIdx((prev) => (prev + 1) % frameCount);
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [inView, frameCount, effectiveFps]);

  const resolvedSrc = frames && frames.length > 0 ? frames[frameIdx % frames.length] : stillSrc;

  const handleClick = () => {
    if (!interactive) return;
    onSelect?.();
  };

  if (!resolvedSrc) {
    return (
      <div
        ref={wrapRef}
        className={`w-full h-full ${className}`}
        aria-label={ariaLabel || `Koda (${activity})`}
      />
    );
  }

  return (
    <div ref={wrapRef} className={`w-full h-full flex items-end justify-center ${className}`}>
      <img
        src={resolvedSrc}
        alt={ariaLabel || `Koda animated (${activity})`}
        draggable={false}
        decoding="async"
        onClick={interactive ? handleClick : undefined}
        className={`w-full h-full object-contain select-none transition-transform duration-150 ease-out ${
          interactive
            ? 'cursor-pointer hover:-translate-y-0.5 hover:drop-shadow-[0_10px_18px_rgba(20,19,18,0.12)] dark:hover:drop-shadow-[0_10px_22px_rgba(255,244,230,0.10)]'
            : 'pointer-events-none'
        }`}
      />
    </div>
  );
});
