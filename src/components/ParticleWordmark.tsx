import { memo, useEffect, useRef } from 'react';
import type { MotionValue } from 'motion/react';

interface Particle {
  /** Final letter target position (CSS px in expanded canvas space) */
  tx: number;
  ty: number;
  /** Scattered stardust origin when reveal progress is 0 */
  sx: number;
  sy: number;
  /** Current animated offset for hover ripple */
  ox: number;
  oy: number;
  vx: number;
  vy: number;
  /** Crisp pinpoint radius (CSS px) */
  r: number;
  /** Outer trailing stardust particle around letter edges */
  isDust: boolean;
  /** Individual stagger & twinkle phase */
  order: number;
  phase: number;
  speed: number;
  baseAlpha: number;
}

interface ParticleWordmarkProps {
  text?: string;
  /** Optional scroll-driven reveal progress (0 -> 1) */
  progress?: MotionValue<number>;
  className?: string;
}

function seededRandom(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

/**
 * Clean, high-contrast pinpoint particle-stippled italic display wordmark:
 * - Dark mode: crisp pure white dots over an ultra-soft feathered black radial glow.
 * - Light mode: crisp deep obsidian black dots cleanly over the airy hero sky.
 * - Canvas bleeds transparently beyond the tight inline layout box so zero clipping
 *   or vertical edge seams ever appear, while keeping tight spacing to adjacent text.
 */
export const ParticleWordmark = memo(function ParticleWordmark({
  text = 'vizzards',
  progress,
  className = '',
}: ParticleWordmarkProps) {
  const containerRef = useRef<HTMLSpanElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let particles: Particle[] = [];
    let canvasW = 300;
    let canvasH = 96;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let rafId: number | null = null;
    let isVisible = true;
    let isDark = document.documentElement.classList.contains('dark');
    let pointerX = -9999;
    let pointerY = -9999;
    let pointerActive = false;
    let revealVal = progress ? progress.get() : 1;
    const startTime = performance.now();

    const buildParticles = () => {
      const boxRect = container.getBoundingClientRect();
      const canvasRect = canvas.getBoundingClientRect();
      if (boxRect.width < 20 || boxRect.height < 16 || canvasRect.width < 20) return;

      canvasW = Math.ceil(canvasRect.width);
      canvasH = Math.ceil(canvasRect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.round(canvasW * dpr);
      canvas.height = Math.round(canvasH * dpr);

      // Rasterize crisp bold italic glyphs onto a clean 2x offscreen canvas
      const sampleScale = 2;
      const offW = Math.max(160, Math.round(canvasW * sampleScale));
      const offH = Math.max(64, Math.round(canvasH * sampleScale));
      const off = document.createElement('canvas');
      off.width = offW;
      off.height = offH;
      const octx = off.getContext('2d', { willReadFrequently: true });
      if (!octx) return;

      octx.clearRect(0, 0, offW, offH);

      // Use Bold Italic (700) so letter counters (a, d, s, z) stay crisp and open
      const fontStack = '"Exo 2", "Bricolage Grotesque", sans-serif';
      const targetBoxW = boxRect.width * sampleScale;
      const targetBoxH = boxRect.height * sampleScale;

      let fontSize = Math.round(targetBoxH * 0.94);
      const chars = Array.from(text);

      const calcTotalW = (fs: number) => {
        octx.font = `italic 700 ${fs}px ${fontStack}`;
        const tracking = fs * 0.055;
        const widths = chars.map((ch) => octx.measureText(ch).width);
        return {
          widths,
          tracking,
          total: widths.reduce((a, b) => a + b, 0) + tracking * Math.max(0, chars.length - 1),
        };
      };

      let layout = calcTotalW(fontSize);
      const maxTextW = targetBoxW * 0.96;
      if (layout.total > maxTextW && layout.total > 0) {
        fontSize = Math.max(24, Math.floor(fontSize * (maxTextW / layout.total)));
        layout = calcTotalW(fontSize);
      }

      octx.font = `italic 700 ${fontSize}px ${fontStack}`;
      octx.textAlign = 'center';
      octx.textBaseline = 'middle';
      octx.fillStyle = '#ffffff';

      let cursorX = (offW - layout.total) * 0.5;
      const baseCenterY = offH * 0.52;

      for (let i = 0; i < chars.length; i++) {
        const ch = chars[i];
        const cw = layout.widths[i];
        const cx = cursorX + cw * 0.5;
        const normX = chars.length > 1 ? i / (chars.length - 1) : 0.5;
        const waveY = Math.sin(normX * Math.PI * 1.05 - 0.1) * (-targetBoxH * 0.025);

        octx.save();
        octx.translate(cx, baseCenterY + waveY);
        octx.transform(1, 0, -0.07, 1, 0, 0);
        octx.fillText(ch, 0, 0);
        octx.restore();

        cursorX += cw + layout.tracking;
      }

      const img = octx.getImageData(0, 0, offW, offH).data;
      const rand = seededRandom(839201);
      const nextParticles: Particle[] = [];

      // Crisp, well-spaced dot grid so individual stipple dots read razor-clean (not muddy static)
      const cssStep = boxRect.width < 170 ? 1.85 : boxRect.width < 240 ? 2.15 : 2.45;
      const step = cssStep * sampleScale;
      const padJitter = step * 0.34;
      const edgeCheck = Math.max(3, Math.round(step * 0.9));

      for (let y = 4; y < offH - 4; y += step) {
        for (let x = 4; x < offW - 4; x += step) {
          const ix = Math.round(x);
          const iy = Math.round(y);
          const alpha = img[(iy * offW + ix) * 4 + 3];
          if (alpha < 165) continue;

          const leftA = img[(iy * offW + Math.max(0, ix - edgeCheck)) * 4 + 3];
          const rightA = img[(iy * offW + Math.min(offW - 1, ix + edgeCheck)) * 4 + 3];
          const upA = img[(Math.max(0, iy - edgeCheck) * offW + ix) * 4 + 3];
          const downA = img[(Math.min(offH - 1, iy + edgeCheck) * offW + ix) * 4 + 3];
          const isEdge = leftA < 80 || rightA < 80 || upA < 80 || downA < 80;

          const tx = (x + (rand() - 0.5) * padJitter) / sampleScale;
          const ty = (y + (rand() - 0.5) * padJitter) / sampleScale;
          const normX = Math.max(0, Math.min(1, tx / canvasW));

          const scatterAngle = rand() * Math.PI * 2;
          const scatterDist = 12 + rand() * 24;

          nextParticles.push({
            tx,
            ty,
            sx: tx + Math.cos(scatterAngle) * scatterDist + 8,
            sy: ty + Math.sin(scatterAngle) * scatterDist * 0.55 - 4,
            ox: 0,
            oy: 0,
            vx: 0,
            vy: 0,
            r: isEdge ? 0.68 + rand() * 0.34 : 0.78 + rand() * 0.44,
            isDust: false,
            order: normX * 0.72 + rand() * 0.28,
            phase: rand() * Math.PI * 2,
            speed: 1.1 + rand() * 1.6,
            baseAlpha: isEdge ? 0.82 + rand() * 0.18 : 0.90 + rand() * 0.10,
          });

          // Sparse, clean outer stardust only in empty space outside letter strokes
          if (isEdge && rand() < 0.14) {
            const angle = rand() * Math.PI * 2;
            const dist = 2.4 + rand() * 4.8;
            const dx = tx + Math.cos(angle) * dist;
            const dy = ty + Math.sin(angle) * dist;
            const dxi = Math.round(dx * sampleScale);
            const dyi = Math.round(dy * sampleScale);
            if (
              dxi > 6 &&
              dxi < offW - 6 &&
              dyi > 6 &&
              dyi < offH - 6 &&
              img[(dyi * offW + dxi) * 4 + 3] < 24
            ) {
              nextParticles.push({
                tx: dx,
                ty: dy,
                sx: dx + Math.cos(angle) * 18,
                sy: dy + Math.sin(angle) * 14,
                ox: 0,
                oy: 0,
                vx: 0,
                vy: 0,
                r: 0.46 + rand() * 0.28,
                isDust: true,
                order: Math.min(1, normX * 0.74 + 0.14 + rand() * 0.2),
                phase: rand() * Math.PI * 2,
                speed: 1.4 + rand() * 1.8,
                baseAlpha: 0.42 + rand() * 0.36,
              });
            }
          }
        }
      }

      particles = nextParticles;
    };

    const draw = (now: number) => {
      rafId = null;
      if (!isVisible || document.hidden) return;

      const t = (now - startTime) * 0.001;
      const pVal = progress ? progress.get() : revealVal;

      // Clear full raw pixel buffer first to prevent any subpixel edge seam
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const repulseR = 34;
      const repulseR2 = repulseR * repulseR;
      const rgb = isDark ? '255, 255, 255' : '16, 16, 14';

      for (let i = 0; i < particles.length; i++) {
        const pt = particles[i];

        const localP = Math.max(0, Math.min(1, (pVal - pt.order * 0.36) / 0.64));
        const eased = 1 - Math.pow(1 - localP, 3);
        if (eased <= 0.005) continue;

        const floatAmp = pt.isDust ? 0.42 : 0.14;
        const fx = Math.cos(t * pt.speed * 0.6 + pt.phase) * floatAmp;
        const fy = Math.sin(t * pt.speed * 0.5 + pt.phase * 1.3) * floatAmp;

        const baseX = pt.sx + (pt.tx - pt.sx) * eased + fx;
        const baseY = pt.sy + (pt.ty - pt.sy) * eased + fy;

        if (pointerActive) {
          const dx = baseX + pt.ox - pointerX;
          const dy = baseY + pt.oy - pointerY;
          const d2 = dx * dx + dy * dy;
          if (d2 < repulseR2 && d2 > 0.01) {
            const d = Math.sqrt(d2);
            const f = (1 - d / repulseR) * 2.0;
            pt.vx += (dx / d) * f;
            pt.vy += (dy / d) * f;
          }
        }

        pt.vx = (pt.vx - pt.ox * 0.14) * 0.78;
        pt.vy = (pt.vy - pt.oy * 0.14) * 0.78;
        pt.ox += pt.vx;
        pt.oy += pt.vy;

        const x = baseX + pt.ox;
        const y = baseY + pt.oy;

        const twinkle = 0.88 + 0.12 * Math.sin(t * pt.speed + pt.phase);
        const alpha = pt.baseAlpha * twinkle * eased;

        ctx.fillStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(x, y, pt.r, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = requestAnimationFrame(draw);
    };

    const startLoop = () => {
      if (rafId !== null || !isVisible || document.hidden) return;
      rafId = requestAnimationFrame(draw);
    };

    buildParticles();

    let cancelled = false;
    if ('fonts' in document) {
      Promise.all([
        document.fonts.load('italic 700 48px "Exo 2"').catch(() => undefined),
        document.fonts.ready,
      ]).then(() => {
        if (!cancelled) {
          buildParticles();
        }
      });
    }

    const themeObs = new MutationObserver(() => {
      isDark = document.documentElement.classList.contains('dark');
    });
    themeObs.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    const ro =
      'ResizeObserver' in window
        ? new ResizeObserver(() => {
            buildParticles();
          })
        : null;
    ro?.observe(container);

    const io =
      'IntersectionObserver' in window
        ? new IntersectionObserver(
            (entries) => {
              isVisible = Boolean(entries[0]?.isIntersecting);
              if (isVisible) startLoop();
            },
            { rootMargin: '120px 0px' }
          )
        : null;
    io?.observe(container);

    const unsubProgress = progress
      ? progress.on('change', (v) => {
          revealVal = v;
        })
      : undefined;

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointerX = e.clientX - rect.left;
      pointerY = e.clientY - rect.top;
      pointerActive = true;
    };
    const onPointerLeave = () => {
      pointerActive = false;
    };

    canvas.addEventListener('pointermove', onPointerMove, { passive: true });
    canvas.addEventListener('pointerleave', onPointerLeave, { passive: true });

    const onVisibility = () => {
      if (!document.hidden && isVisible) startLoop();
    };
    document.addEventListener('visibilitychange', onVisibility);

    startLoop();

    return () => {
      cancelled = true;
      if (rafId !== null) cancelAnimationFrame(rafId);
      themeObs.disconnect();
      ro?.disconnect();
      io?.disconnect();
      unsubProgress?.();
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerleave', onPointerLeave);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [text, progress]);

  return (
    <span
      ref={containerRef}
      className={`relative inline-flex items-center justify-center overflow-visible ${className}`}
      style={{
        width: '4.35em',
        height: '1.18em',
        verticalAlign: '-0.20em',
        transform: 'translateY(0.06em)',
      }}
    >
      {/* Unclipped, ultra-soft feathered black glow behind white particles in Dark mode */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-14 -inset-y-9 rounded-full opacity-0 dark:opacity-100 blur-[32px] sm:blur-[42px]"
        style={{
          background:
            'radial-gradient(ellipse 68% 60% at 50% 52%, rgba(0, 0, 0, 0.72) 0%, rgba(0, 0, 0, 0.34) 50%, rgba(0, 0, 0, 0) 82%)',
        }}
      />
      {/* Transparent bleed canvas around tight inline box eliminates edge clipping & vertical seam */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-auto absolute -left-5 -top-4 w-[calc(100%+2.5rem)] h-[calc(100%+2rem)] z-10 block"
      />
      <span className="sr-only">{text}</span>
    </span>
  );
});
