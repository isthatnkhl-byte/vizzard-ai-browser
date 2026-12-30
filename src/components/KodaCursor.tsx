import { useEffect, useRef, useState } from 'react';
import { getKodaHeadCursorUrl, subscribeKodaSnapshots } from '../three/kodaSnapshotCache';

function KodaHeadFallbackSvg() {
  return (
    <svg viewBox="0 0 64 64" className="w-full h-full overflow-visible" aria-hidden="true">
      <path
        d="M14 34C13 17 21 8 32 8C43 8 51 17 50 34L48 45C46 49 41 49 38 46H26C23 49 18 49 16 45Z"
        fill="#BD6B64"
        stroke="#2D201A"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <ellipse cx="32" cy="34" rx="13.5" ry="13" fill="#DDA093" />
      <path
        d="M17 28C21 15 43 15 47 28C43 23 36 22 32 27C28 22 21 23 17 28Z"
        fill="#BD6B64"
        stroke="#2D201A"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <rect x="20.5" y="29" width="10" height="8" rx="3" fill="#FFFFFF" stroke="#242024" strokeWidth="2.4" />
      <rect x="33.5" y="29" width="10" height="8" rx="3" fill="#FFFFFF" stroke="#242024" strokeWidth="2.4" />
      <path d="M30.5 32.5H33.5" stroke="#242024" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="25.8" cy="33" r="2.1" fill="#1C191A" />
      <circle cx="38.2" cy="33" r="2.1" fill="#1C191A" />
    </svg>
  );
}

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], input, textarea, select, label, summary, [data-interactive]';

export function KodaCursor() {
  const [enabled, setEnabled] = useState(false);
  const [headUrl, setHeadUrl] = useState<string | null>(() => getKodaHeadCursorUrl());

  const outerRef = useRef<HTMLDivElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(pointer: fine) and (hover: hover)');
    const syncEnabled = () => setEnabled(mq.matches);
    syncEnabled();
    mq.addEventListener('change', syncEnabled);
    return () => mq.removeEventListener('change', syncEnabled);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const root = document.documentElement;
    root.classList.add('koda-cursor-active');
    return () => {
      root.classList.remove('koda-cursor-active');
    };
  }, [enabled]);

  useEffect(() => {
    if (!enabled) return;
    const syncUrl = () => {
      const next = getKodaHeadCursorUrl();
      if (next) setHeadUrl(next);
    };
    syncUrl();
    return subscribeKodaSnapshots(syncUrl);
  }, [enabled]);

  useEffect(() => {
    if (!enabled) return;

    let visible = false;
    let targetX = -100;
    let targetY = -100;
    let prevX = -100;
    let tiltDeg = 0;
    let smoothScale = 1;
    let isPressed = false;
    let isInteractive = false;
    let rafId = 0;

    const commit = () => {
      rafId = 0;
      const outer = outerRef.current;
      const inner = innerRef.current;
      if (!outer || !inner) return;

      const vx = Math.max(-16, Math.min(16, targetX - prevX));
      prevX = targetX;

      const hoverTilt = isInteractive ? -6 : 0;
      const targetTilt = vx * 0.85 + hoverTilt;
      const targetScale = isPressed ? 0.85 : isInteractive ? 1.12 : 1;

      tiltDeg += (targetTilt - tiltDeg) * 0.24;
      smoothScale += (targetScale - smoothScale) * 0.28;

      outer.style.opacity = visible ? '1' : '0';
      outer.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;
      inner.style.transform = `translate(-10px, -8px) rotate(${tiltDeg.toFixed(2)}deg) scale(${smoothScale.toFixed(3)})`;

      const settling =
        visible &&
        (Math.abs(targetTilt - tiltDeg) > 0.12 || Math.abs(targetScale - smoothScale) > 0.008);
      if (settling) {
        rafId = window.requestAnimationFrame(commit);
      }
    };

    const scheduleCommit = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(commit);
      }
    };

    let lastTarget: HTMLElement | null = null;

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      if (!visible) {
        prevX = e.clientX;
        visible = true;
      }
      targetX = e.clientX;
      targetY = e.clientY;
      const targetEl = e.target as HTMLElement | null;
      if (targetEl !== lastTarget) {
        lastTarget = targetEl;
        isInteractive = Boolean(targetEl?.closest(INTERACTIVE_SELECTOR));
      }
      scheduleCommit();
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      isPressed = true;
      scheduleCommit();
    };

    const onPointerUp = () => {
      if (!isPressed) return;
      isPressed = false;
      scheduleCommit();
    };

    const onLeave = () => {
      visible = false;
      isPressed = false;
      scheduleCommit();
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    window.addEventListener('blur', onLeave);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      document.removeEventListener('mouseleave', onLeave);
      window.removeEventListener('blur', onLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={outerRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[9999] will-change-transform opacity-0 transition-opacity duration-150"
    >
      <div
        ref={innerRef}
        className="relative w-[46px] h-[46px] origin-[10px_8px] will-change-transform"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-[6px] translate-y-[4px] rounded-full opacity-35 dark:opacity-55"
          style={{
            background:
              'radial-gradient(circle, rgba(25,18,14,0.65) 0%, rgba(25,18,14,0) 70%)',
          }}
        />
        <div className="relative z-10 w-full h-full">
          {headUrl ? (
            <img
              src={headUrl}
              alt=""
              draggable={false}
              decoding="async"
              className="w-full h-full object-contain select-none"
            />
          ) : (
            <KodaHeadFallbackSvg />
          )}
        </div>
      </div>
    </div>
  );
}
