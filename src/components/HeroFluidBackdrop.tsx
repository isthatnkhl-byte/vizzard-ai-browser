import { memo, useEffect, useRef, useState } from 'react';

const VERTEX_SHADER = `
  attribute vec2 aPos;
  varying vec2 vUv;
  void main() {
    vUv = aPos * 0.5 + 0.5;
    gl_Position = vec4(aPos, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision highp float;
  varying vec2 vUv;

  uniform float uTime;
  uniform vec2 uResolution;
  uniform vec2 uMouse;
  uniform float uDarkMix;
  uniform vec2 uSeed;

  // Crisp 2D -> 1D / 2D hashes for pinpoint stars & subtle film grain
  float hash12(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }

  vec2 hash22(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.xx + p3.yz) * p3.zy);
  }

  // Smooth isotropic 2D Simplex noise for organic flowing aurora ribbons
  vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec3 permute(vec3 x) { return mod289(((x * 34.0) + 1.0) * x); }

  float snoise(vec2 v) {
    const vec4 C = vec4(
      0.211324865405187,
      0.366025403784439,
     -0.577350269189626,
      0.024390243902439
    );
    vec2 i  = floor(v + dot(v, C.yy));
    vec2 x0 = v - i + dot(i, C.xx);
    vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
    vec4 x12 = x0.xyxy + C.xxzz;
    x12.xy -= i1;
    i = mod289(i);
    vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
    vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
    m = m * m;
    m = m * m;
    vec3 x = 2.0 * fract(p * C.www) - 1.0;
    vec3 h = abs(x) - 0.5;
    vec3 ox = floor(x + 0.5);
    vec3 a0 = x - ox;
    m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
    vec3 g;
    g.x  = a0.x  * x0.x  + h.x  * x0.y;
    g.yz = a0.yz * x12.xz + h.yz * x12.yw;
    return 130.0 * dot(m, g);
  }

  // Evaluates a single calm, silky vertical-ray Aurora Borealis curtain across full screen width.
  // Returns vec2(intensity, heightRatio 0..1 from bright lower edge to upper violet veil).
  vec2 auroraCurtain(vec2 uv, float t, float seedOffset, float baseHeight, float amp, float freq, float curtainTallness, float rayScale) {
    float x = uv.x;

    // Gentle meandering sky arc across the full horizontal expanse
    float waveA = snoise(vec2(x * freq + seedOffset + t * 0.16, t * 0.11 + seedOffset));
    float waveB = snoise(vec2(x * freq * 1.9 - t * 0.12 + seedOffset * 1.7, t * 0.08)) * 0.42;
    float curveY = baseHeight + (waveA + waveB) * amp;

    float dy = uv.y - curveY;

    // Signature aurora vertical profile: crisp luminous lower edge + soft rising silk veil
    float lowerEdge = smoothstep(-0.055, 0.032, dy);
    float upperVeil = exp(-max(dy, 0.0) * curtainTallness);
    float ribbon = lowerEdge * upperVeil;

    // Subtle vertical shimmering magnetic-field rays gliding slowly along the curtain
    float rayDrift = x * rayScale + waveA * 0.9 - t * 0.22 + seedOffset * 3.1;
    float raysA = snoise(vec2(rayDrift, dy * 0.55 - t * 0.07)) * 0.5 + 0.5;
    float raysB = snoise(vec2(rayDrift * 2.15 + 4.3, dy * 0.40 + t * 0.09)) * 0.5 + 0.5;
    float shimmer = 0.42 + 0.58 * (raysA * 0.68 + raysB * 0.32);

    // Gentle organic horizontal breathing so curtains ebb and glow across the sky
    float breath = 0.55 + 0.45 * snoise(vec2(x * 1.15 - t * 0.10 + seedOffset * 2.3, t * 0.09));

    float intensity = ribbon * shimmer * smoothstep(0.12, 0.88, breath);
    float heightRatio = clamp(dy * (curtainTallness * 0.34), 0.0, 1.0);
    return vec2(intensity, heightRatio);
  }

  // Crisp pinpoint arctic star dot layer in native pixel coordinates (perfect circles on any aspect ratio)
  vec2 starLayer(vec2 fragPx, float cellSize, float threshold, float maxRadius, float time, float seedSalt) {
    vec2 cell = floor(fragPx / cellSize);
    vec2 local = fract(fragPx / cellSize);
    vec2 rnd = hash22(cell + seedSalt);
    float presence = hash12(cell * 1.37 + seedSalt + 11.4);

    if (presence < threshold) return vec2(0.0);

    // Keep stars comfortably inside cell margins so they never clip at boundaries
    vec2 center = 0.2 + rnd * 0.6;
    float distPx = length((local - center) * cellSize);

    float brightness = smoothstep(threshold, 1.0, presence);
    float radius = mix(0.55, maxRadius, brightness);

    // Crisp pinpoint core + tiny atmospheric sparkle halo
    float core = smoothstep(radius, radius * 0.15, distPx);
    float halo = exp(-distPx * (1.7 / max(radius, 0.7))) * 0.28 * brightness;

    // Calm slow arctic twinkle
    float twinkleSpeed = 0.75 + rnd.x * 1.65;
    float twinkle = 0.68 + 0.32 * sin(time * twinkleSpeed + rnd.y * 6.2831);

    float intensity = (core + halo) * (0.45 + 0.55 * brightness) * twinkle;
    float colorTint = rnd.x; // 0 = icy blue-white, 0.5 = pure white, 1 = soft warm ivory-gold
    return vec2(intensity, colorTint);
  }

  void main() {
    vec2 uv = vUv;
    vec2 mouseParallax = (uMouse - 0.5) * vec2(0.035, 0.018);
    vec2 skyUv = uv - mouseParallax;

    float t = uTime * 0.42;

    // =========================================================================
    // 1. THREE FLOWING NORTHERN LIGHTS (AURORA BOREALIS) SILK CURTAINS
    // =========================================================================
    vec2 c1 = auroraCurtain(skyUv, t,        uSeed.x,       0.56, 0.115, 1.15, 4.4, 3.6);
    vec2 c2 = auroraCurtain(skyUv, t * 0.85, uSeed.y + 4.7, 0.68, 0.105, 1.35, 4.8, 4.4);
    vec2 c3 = auroraCurtain(skyUv, t * 0.72, uSeed.x + 9.2, 0.46, 0.090, 0.95, 5.2, 3.1);

    // =========================================================================
    // 2. DARK THEME — ARCTIC POLAR NIGHT SKY & LUMINOUS AURORA BOREALIS
    // =========================================================================
    vec3 dBaseBg   = vec3(0.0784, 0.0745, 0.0706); // #141312 exact page canvas
    vec3 dZenith   = vec3(0.028, 0.046, 0.095);    // Deep North Pole midnight indigo
    vec3 dHorizon  = vec3(0.052, 0.078, 0.125);    // Cold polar twilight slate

    vec3 dSky = mix(dHorizon, dZenith, smoothstep(0.22, 0.96, uv.y));

    // Authentic Aurora spectral palette: bright emerald -> glacier teal -> polar violet top
    vec3 dAuroraGreen  = vec3(0.14, 0.92, 0.62);
    vec3 dAuroraTeal   = vec3(0.10, 0.76, 0.84);
    vec3 dAuroraViolet = vec3(0.42, 0.25, 0.78);

    vec3 colC1 = mix(dAuroraGreen,  dAuroraTeal,   smoothstep(0.08, 0.55, c1.y));
    colC1      = mix(colC1,         dAuroraViolet, smoothstep(0.45, 0.95, c1.y));

    vec3 colC2 = mix(dAuroraTeal,   dAuroraGreen,  0.42);
    colC2      = mix(colC2,         dAuroraViolet, smoothstep(0.32, 0.90, c2.y));

    vec3 colC3 = mix(dAuroraGreen,  dAuroraTeal,   smoothstep(0.12, 0.72, c3.y));

    // Additive-inspired atmospheric glow over polar night sky (calm & luminous, never harsh)
    vec3 colDark = dSky;
    colDark += colC1 * c1.x * 0.56;
    colDark += colC2 * c2.x * 0.44;
    colDark += colC3 * c3.x * 0.32;

    // Soft ambient polar horizon glow reflecting aurora light into the arctic air
    float auroraAmbient = clamp(c1.x + c2.x * 0.7 + c3.x * 0.5, 0.0, 1.0);
    colDark += vec3(0.04, 0.13, 0.14) * auroraAmbient * 0.35;

    // =========================================================================
    // 3. LIGHT THEME — WINTER NORDIC FROST TWILIGHT & PASTEL AURORA RIBBONS
    // =========================================================================
    vec3 lBaseBg   = vec3(1.0, 0.9882, 0.9804);    // #FFFCFA exact page canvas
    vec3 lZenith   = vec3(0.87, 0.93, 0.985);      // Crisp Arctic glacier morning sky
    vec3 lHorizon  = vec3(0.96, 0.955, 0.985);     // Pale frost-lavender winter horizon

    vec3 lSky = mix(lHorizon, lZenith, smoothstep(0.22, 0.96, uv.y));

    vec3 lAuroraMint   = vec3(0.44, 0.87, 0.76);   // Soft Nordic aurora mint
    vec3 lAuroraCyan   = vec3(0.50, 0.80, 0.96);   // Glacier ice cyan
    vec3 lAuroraLilac  = vec3(0.76, 0.67, 0.96);   // Arctic twilight violet

    vec3 lColC1 = mix(lAuroraMint, lAuroraCyan,  smoothstep(0.10, 0.58, c1.y));
    lColC1      = mix(lColC1,      lAuroraLilac, smoothstep(0.48, 0.95, c1.y));

    vec3 lColC2 = mix(lAuroraCyan, lAuroraLilac, smoothstep(0.25, 0.88, c2.y));
    vec3 lColC3 = mix(lAuroraMint, lAuroraCyan,  smoothstep(0.15, 0.75, c3.y));

    vec3 colLight = lSky;
    colLight = mix(colLight, lColC1, clamp(c1.x * 0.42, 0.0, 0.48));
    colLight = mix(colLight, lColC2, clamp(c2.x * 0.34, 0.0, 0.38));
    colLight = mix(colLight, lColC3, clamp(c3.x * 0.24, 0.0, 0.28));

    // =========================================================================
    // 4. CRISP ARCTIC STAR DOTS (2 PARALLAX LAYERS, PERFECT PINPOINT CIRCLES)
    // =========================================================================
    vec2 starPxFar  = gl_FragCoord.xy - mouseParallax * uResolution * 0.22;
    vec2 starPxNear = gl_FragCoord.xy - mouseParallax * uResolution * 0.48;

    vec2 starsFine   = starLayer(starPxFar,  36.0, 0.81, 0.95, uTime, 13.7);
    vec2 starsMid    = starLayer(starPxFar,  68.0, 0.85, 1.30, uTime, 41.3);
    vec2 starsBright = starLayer(starPxNear, 118.0, 0.86, 1.75, uTime, 87.9);

    // Stars appear naturally in the upper/mid winter sky and fade toward the bottom horizon
    float starSkyMask = smoothstep(0.20, 0.60, uv.y);

    // Subtle color temperature variation per star (icy arctic blue <-> pure white <-> soft gold)
    vec3 fineTint   = mix(vec3(0.76, 0.88, 1.0), vec3(1.0, 0.97, 0.90), starsFine.y);
    vec3 midTint    = mix(vec3(0.72, 0.88, 1.0), vec3(1.0, 0.96, 0.88), starsMid.y);
    vec3 brightTint = mix(vec3(0.70, 0.90, 1.0), vec3(1.0, 0.95, 0.86), starsBright.y);

    vec3 darkStars =
      fineTint   * starsFine.x   * 0.68 +
      midTint    * starsMid.x    * 0.88 +
      brightTint * starsBright.x * 1.05;

    // Add crisp luminous star dots to the polar night sky
    colDark += darkStars * starSkyMask;

    // In Light mode, add delicate crystalline frost-star glints so winter sky feels subtly magical
    float lightStarMask = (starsMid.x * 0.45 + starsBright.x * 0.72) * starSkyMask;
    colLight = mix(colLight, vec3(0.42, 0.56, 0.82), clamp(lightStarMask * 0.34, 0.0, 0.36));

    // =========================================================================
    // 5. SEAMLESS THEME CROSS-FADE, BOTTOM HORIZON MELT & SUBTLE MATTE GRAIN
    // =========================================================================
    vec3 baseBg = mix(lBaseBg, dBaseBg, uDarkMix);
    vec3 color  = mix(colLight, colDark, uDarkMix);

    // Seamless full-bleed bottom melt directly into exact page background
    float bottomFade = smoothstep(0.04, 0.44, uv.y);
    color = mix(baseBg, color, bottomFade);

    // Subtle crisp 1:1 matte sky grain (fades cleanly to zero at bottom edge for zero seam)
    float grainFine   = hash12(gl_FragCoord.xy + floor(uTime * 10.0) * 0.13);
    float grainStatic = hash12(gl_FragCoord.xy * 1.03 + vec2(17.3, 43.9));
    float grain = (grainFine * 0.32 + grainStatic * 0.68) - 0.5;
    float grainStrength = mix(0.020, 0.040, uDarkMix) * smoothstep(0.10, 0.42, uv.y);
    color += grain * grainStrength;

    gl_FragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
  }
`;

function compileShader(gl: WebGLRenderingContext, type: number, source: string): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

/**
 * Arctic Northern Pole winter sky WebGL backdrop featuring calm, silky Aurora Borealis
 * curtains and crisp twinkling star dots. Blends seamlessly into the hero canvas across
 * both Dark (polar night) and Light (Nordic frost twilight) themes.
 */
export const HeroFluidBackdrop = memo(function HeroFluidBackdrop({
  fullStage = false,
}: {
  fullStage?: boolean;
} = {}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [fallbackCss, setFallbackCss] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl', {
      alpha: true,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: 'high-performance',
    }) as WebGLRenderingContext | null;

    if (!gl) {
      setFallbackCss(true);
      return;
    }

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) {
      setFallbackCss(true);
      return;
    }

    const program = gl.createProgram();
    if (!program) {
      setFallbackCss(true);
      return;
    }

    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      setFallbackCss(true);
      return;
    }

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 3, -1, -1, 3]),
      gl.STATIC_DRAW
    );

    const aPos = gl.getAttribLocation(program, 'aPos');
    const uTime = gl.getUniformLocation(program, 'uTime');
    const uResolution = gl.getUniformLocation(program, 'uResolution');
    const uMouse = gl.getUniformLocation(program, 'uMouse');
    const uDarkMix = gl.getUniformLocation(program, 'uDarkMix');
    const uSeed = gl.getUniformLocation(program, 'uSeed');

    const seedX = (Math.random() - 0.5) * 14.0;
    const seedY = (Math.random() - 0.5) * 14.0;

    let isVisible = true;
    let rafId: number | null = null;
    let targetDark = document.documentElement.classList.contains('dark') ? 1 : 0;
    let currentDark = targetDark;
    let targetMx = 0.5;
    let targetMy = 0.5;
    let currentMx = 0.5;
    let currentMy = 0.5;
    const startTime = performance.now();
    let lastTime = startTime;

    const drawFrame = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const elapsed = (now - startTime) / 1000;

      const dampTheme = 1 - Math.exp(-5.5 * dt);
      const dampMouse = 1 - Math.exp(-2.4 * dt);
      currentDark += (targetDark - currentDark) * dampTheme;
      currentMx += (targetMx - currentMx) * dampMouse;
      currentMy += (targetMy - currentMy) * dampMouse;

      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.useProgram(program);
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.enableVertexAttribArray(aPos);
      gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

      gl.uniform1f(uTime, elapsed);
      gl.uniform2f(uResolution, canvas.width, canvas.height);
      gl.uniform2f(uMouse, currentMx, currentMy);
      gl.uniform1f(uDarkMix, currentDark);
      gl.uniform2f(uSeed, seedX, seedY);

      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width < 2 || rect.height < 2) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.max(320, Math.round(rect.width * dpr));
      const h = Math.max(240, Math.round(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        // Redraw immediately so resizing never exposes a cleared black WebGL buffer
        drawFrame(performance.now());
      }
    };

    resize();

    const ro = 'ResizeObserver' in window ? new ResizeObserver(resize) : null;
    ro?.observe(canvas);

    const themeObs = new MutationObserver(() => {
      targetDark = document.documentElement.classList.contains('dark') ? 1 : 0;
    });
    themeObs.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    const onPointerMove = (e: PointerEvent) => {
      const w = window.innerWidth || 1;
      const h = window.innerHeight || 1;
      targetMx = e.clientX / w;
      targetMy = 1 - e.clientY / h;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const render = (now: number) => {
      rafId = null;
      if (!isVisible || document.hidden) return;
      drawFrame(now);
      rafId = requestAnimationFrame(render);
    };

    const startLoop = () => {
      if (rafId !== null || !isVisible || document.hidden) return;
      lastTime = performance.now();
      rafId = requestAnimationFrame(render);
    };

    const io =
      'IntersectionObserver' in window
        ? new IntersectionObserver(
            (entries) => {
              isVisible = Boolean(entries[0]?.isIntersecting);
              if (isVisible) startLoop();
            },
            { rootMargin: '160px 0px' }
          )
        : null;
    io?.observe(canvas);

    const onVisibility = () => {
      if (!document.hidden && isVisible) startLoop();
    };
    document.addEventListener('visibilitychange', onVisibility);

    startLoop();

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      ro?.disconnect();
      io?.disconnect();
      themeObs.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('visibilitychange', onVisibility);
      gl.deleteBuffer(buf);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, []);

  const containerClass = fullStage
    ? 'pointer-events-none absolute inset-0 w-full h-full z-0 overflow-hidden'
    : 'pointer-events-none absolute inset-x-0 -top-24 h-[920px] sm:h-[1060px] z-0 overflow-hidden';

  if (fallbackCss) {
    return (
      <div
        aria-hidden="true"
        className={containerClass}
        style={
          fullStage
            ? undefined
            : {
                maskImage: 'linear-gradient(to bottom, black 50%, transparent 100%)',
                WebkitMaskImage: 'linear-gradient(to bottom, black 50%, transparent 100%)',
              }
        }
      >
        <div
          className="w-full h-full opacity-75 dark:opacity-85"
          style={{
            background:
              'radial-gradient(ellipse 85% 55% at 30% 24%, rgba(45,212,158,0.34), transparent 65%), radial-gradient(ellipse 80% 55% at 72% 30%, rgba(108,82,214,0.28), transparent 68%)',
          }}
        />
      </div>
    );
  }

  return (
    <div aria-hidden="true" className={containerClass}>
      <canvas ref={canvasRef} className="w-full h-full block" />
    </div>
  );
});
