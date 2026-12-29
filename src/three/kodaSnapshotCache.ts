import * as THREE from 'three';
import {
  buildCompanionRig,
  type CompanionActivity,
  type CompanionPoseMode,
  updateCompanionAnimation,
} from './companionModels';
import { preloadPaintedCompanion } from './paintedMiraRig';

export type SnapshotKey = `${CompanionActivity}:${CompanionPoseMode}`;

export interface BulbAnchor {
  xPct: number;
  yPct: number;
}

const SNAPSHOT_TIMESTAMPS: Record<CompanionActivity, number> = {
  thinking: 3.05, // Chin ponder pose (diamond sparkle hidden for custom vector bulb)
  narrating: 0.4, // Calm open-palm presenting gesture toward left text
  pointing_right: 0.4, // Calm open-palm presenting gesture toward right text
  shield: 0.35, // Calm confident open-palm protection gesture
  lookout: 0.25, // Alert lookout shading eyes scanning left-to-right
  sitting: 0.3, // Cozy seated dangle on hairline ledge
  dancing: 0.42, // Joyful playful bounce & sway
  waving_high: 0.25, // Cheerful high right-hand wave
  confident: 0.25, // Stylish hand-on-waist stance with extended left leg
  teaching_left: 0.45, // Teacher pointer stick held in right hand aiming left toward blackboard
  teaching_right: 0.45, // Teacher pointer stick held in left hand aiming right toward blackboard
  hero_uplift: 0.38, // Looking upward with both palms raised open beneath hero text & fingers pointing out
  greet: 0.65,
  reading: 0.85,
  searching: 1.25,
  typing: 0.55,
  celebrate: 0.62,
  idle: 0.35,
  waiting: 0.45,
};

const SNAPSHOT_YAW: Partial<Record<CompanionActivity, number>> = {
  thinking: 0.14,
  narrating: -0.24,
  pointing_right: 0.24,
  shield: -0.10,
  lookout: 0.06,
  sitting: 0.10,
  dancing: 0.0,
  waving_high: 0.08,
  confident: -0.14,
  teaching_left: -0.22,
  teaching_right: 0.22,
  hero_uplift: 0.0,
  greet: 0.12,
  reading: -0.14,
  searching: -0.12,
  typing: 0.16,
  celebrate: 0.06,
  idle: 0.1,
  waiting: 0.08,
};

const ANIM_PERIODS: Partial<Record<CompanionActivity, number>> = {
  pointing_right: (2 * Math.PI) / 2.2,
  narrating: (2 * Math.PI) / 1.9,
  thinking: 3.6,
  shield: (2 * Math.PI) / 2.1,
  lookout: (2 * Math.PI) / 1.8,
  sitting: (2 * Math.PI) / 2.6,
  dancing: (2 * Math.PI) / 5.2,
  waving_high: (2 * Math.PI) / 3.6,
  confident: (2 * Math.PI) / 1.5,
  teaching_left: (2 * Math.PI) / 2.1,
  teaching_right: (2 * Math.PI) / 2.1,
  hero_uplift: (2 * Math.PI) / 2.2,
  reading: 3.2,
  searching: (2 * Math.PI) / 1.65,
  typing: 2.8,
  celebrate: (2 * Math.PI) / 5.2,
  greet: (2 * Math.PI) / 2.2,
};

// Default precomputed anchor matching Koda's upper-right crown in `thinking:full`
const DEFAULT_BULB_ANCHOR: BulbAnchor = { xPct: 65.5, yPct: 19.5 };

const snapshotMap = new Map<SnapshotKey, string>();
const framesMap = new Map<SnapshotKey, string[]>();
let thinkingBulbAnchor: BulbAnchor = DEFAULT_BULB_ANCHOR;
const listeners = new Set<() => void>();
let bakingPromise: Promise<void> | null = null;
let bakingDone = false;
let animBakeUnlocked = false;
let animBakeResolver: (() => void) | null = null;
let preferredMime: 'image/webp' | 'image/png' | null = null;

function notifyListeners(): void {
  listeners.forEach((fn) => {
    try {
      fn();
    } catch {
      // Ignore unmounted subscriber errors
    }
  });
}

function yieldToBrowser(delayMs = 16): Promise<void> {
  return new Promise((resolve) => {
    window.setTimeout(resolve, delayMs);
  });
}

function yieldIdle(timeoutMs = 240): Promise<void> {
  return new Promise((resolve) => {
    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
    };
    if (win.requestIdleCallback) {
      win.requestIdleCallback(() => resolve(), { timeout: timeoutMs });
    } else {
      window.setTimeout(resolve, 24);
    }
  });
}

function getPreferredMime(canvas: HTMLCanvasElement): 'image/webp' | 'image/png' {
  if (preferredMime) return preferredMime;
  try {
    preferredMime = canvas.toDataURL('image/webp', 0.85).startsWith('data:image/webp')
      ? 'image/webp'
      : 'image/png';
  } catch {
    preferredMime = 'image/png';
  }
  return preferredMime;
}

function canvasToFastUrl(canvas: HTMLCanvasElement, quality = 0.88): Promise<string> {
  const mime = getPreferredMime(canvas);
  return new Promise((resolve) => {
    if (typeof canvas.toBlob === 'function') {
      canvas.toBlob(
        (blob) => {
          if (blob) {
            resolve(URL.createObjectURL(blob));
          } else {
            resolve(canvas.toDataURL('image/png'));
          }
        },
        mime,
        mime === 'image/webp' ? quality : undefined,
      );
    } else {
      resolve(canvas.toDataURL('image/png'));
    }
  });
}

/**
 * Allows the hero section to signal when the user has unlocked the page so
 * secondary animation frame baking runs right away without waiting for idle timer.
 */
export function wakeKodaAnimationBake(): void {
  animBakeUnlocked = true;
  if (animBakeResolver) {
    const fn = animBakeResolver;
    animBakeResolver = null;
    fn();
  }
}

function waitForAnimBakeStart(maxDelayMs = 1800): Promise<void> {
  if (animBakeUnlocked) return Promise.resolve();
  return new Promise((resolve) => {
    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      animBakeResolver = null;
      resolve();
    };
    animBakeResolver = finish;
    window.setTimeout(finish, maxDelayMs);
  });
}

export function getKodaSnapshot(
  activity: CompanionActivity,
  pose: CompanionPoseMode,
): string | null {
  return snapshotMap.get(`${activity}:${pose}`) ?? null;
}

export function getKodaFrames(
  activity: CompanionActivity,
  pose: CompanionPoseMode,
): string[] | null {
  const frames = framesMap.get(`${activity}:${pose}`);
  return frames && frames.length > 0 ? frames : null;
}

export function getKodaHeadCursorUrl(): string | null {
  return snapshotMap.get('idle:head') ?? null;
}

export function getKodaThinkingBulbAnchor(): BulbAnchor {
  return thinkingBulbAnchor;
}

export function subscribeKodaSnapshots(cb: () => void): () => void {
  listeners.add(cb);
  if (!bakingDone && !bakingPromise) {
    void bakeAllKodaSnapshots();
  }
  return () => {
    listeners.delete(cb);
  };
}

export const subscribeKodaFrames = subscribeKodaSnapshots;

/**
 * Non-blocking offscreen bake: loads `koda.glb`, renders the hero `thinking:full`
 * snapshot FIRST at high resolution, projects the exact head anchor for the small
 * vector lightbulb, releases the main thread between every secondary pose so scrolling
 * stays 100% smooth, and immediately disposes the temporary WebGL context.
 */
export async function bakeAllKodaSnapshots(): Promise<void> {
  if (bakingDone) return;
  if (bakingPromise) return bakingPromise;
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  bakingPromise = (async () => {
    let renderer: THREE.WebGLRenderer | null = null;
    try {
      const asset = await preloadPaintedCompanion('koda');
      if (!asset) return;

      const HERO_SIZE = 512;
      const SECONDARY_SIZE = 288;

      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        preserveDrawingBuffer: true,
        powerPreference: 'default',
      });
      renderer.setClearColor(0x000000, 0);
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.NoToneMapping;
      renderer.setPixelRatio(1);
      renderer.setSize(HERO_SIZE, HERO_SIZE, false);

      const scene = new THREE.Scene();
      const ambientLight = new THREE.AmbientLight(0xfaf8ff, 0.64);
      scene.add(ambientLight);
      const hemiLight = new THREE.HemisphereLight(0xe8dcff, 0x2b2430, 0.36);
      scene.add(hemiLight);
      const keyLight = new THREE.DirectionalLight(0xfff4e8, 0.96);
      keyLight.position.set(1.8, 2.8, 4.2);
      scene.add(keyLight);
      const rimLight = new THREE.DirectionalLight(0xbba2ff, 0.42);
      rimLight.position.set(-2.4, 2.0, -3.0);
      scene.add(rimLight);

      const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 20);

      const jobs: Array<{
        activity: CompanionActivity;
        pose: CompanionPoseMode;
        size: number;
      }> = [
        // Hero centerpiece + Koda head cursor baked first
        { activity: 'hero_uplift', pose: 'full', size: HERO_SIZE },
        { activity: 'idle', pose: 'head', size: 192 },
        { activity: 'thinking', pose: 'full', size: 384 },
        // Large transparent narrating & pointing Koda
        { activity: 'narrating', pose: 'full', size: 520 },
        { activity: 'pointing_right', pose: 'full', size: 480 },
        // New character poses baked cleanly across sections
        { activity: 'shield', pose: 'full', size: 384 },
        { activity: 'lookout', pose: 'full', size: 384 },
        { activity: 'sitting', pose: 'full', size: 360 },
        { activity: 'dancing', pose: 'full', size: 360 },
        { activity: 'waving_high', pose: 'full', size: 360 },
        { activity: 'confident', pose: 'full', size: 384 },
        { activity: 'teaching_right', pose: 'full', size: 420 },
        { activity: 'teaching_left', pose: 'full', size: 420 },
        // Secondary poses baked cooperatively at lightweight 288px
        { activity: 'greet', pose: 'full', size: SECONDARY_SIZE },
        { activity: 'reading', pose: 'full', size: SECONDARY_SIZE },
        { activity: 'searching', pose: 'full', size: SECONDARY_SIZE },
        { activity: 'celebrate', pose: 'full', size: SECONDARY_SIZE },
        { activity: 'typing', pose: 'full', size: SECONDARY_SIZE },
        { activity: 'idle', pose: 'full', size: SECONDARY_SIZE },
        { activity: 'waiting', pose: 'full', size: SECONDARY_SIZE },
        { activity: 'thinking', pose: 'bust', size: SECONDARY_SIZE },
        { activity: 'greet', pose: 'bust', size: SECONDARY_SIZE },
        { activity: 'reading', pose: 'bust', size: SECONDARY_SIZE },
        { activity: 'searching', pose: 'bust', size: SECONDARY_SIZE },
        { activity: 'celebrate', pose: 'bust', size: SECONDARY_SIZE },
        { activity: 'typing', pose: 'bust', size: SECONDARY_SIZE },
        { activity: 'idle', pose: 'bust', size: SECONDARY_SIZE },
      ];

      const headClipPlanes = [new THREE.Plane(new THREE.Vector3(0, 1, 0), -0.175)];

      const setCameraForJob = (activity: CompanionActivity, pose: CompanionPoseMode) => {
        if (pose === 'head') {
          camera.position.set(0, 0.50, 1.72);
          camera.lookAt(0, 0.48, 0);
        } else if (pose === 'bust') {
          camera.position.set(0, 0.36, 2.82);
          camera.lookAt(0, 0.28, 0);
        } else if (activity === 'teaching_left') {
          camera.position.set(-0.22, 0.10, 5.05);
          camera.lookAt(-0.22, 0.04, 0);
        } else if (activity === 'teaching_right') {
          camera.position.set(0.22, 0.10, 5.05);
          camera.lookAt(0.22, 0.04, 0);
        } else if (activity === 'narrating') {
          camera.position.set(-0.14, 0.04, 4.65);
          camera.lookAt(-0.14, -0.02, 0);
        } else if (activity === 'pointing_right') {
          camera.position.set(0.14, 0.04, 4.65);
          camera.lookAt(0.14, -0.02, 0);
        } else if (activity === 'sitting') {
          camera.position.set(0, -0.16, 4.35);
          camera.lookAt(0, -0.22, 0);
        } else {
          camera.position.set(0, 0.06, 4.52);
          camera.lookAt(0, 0.0, 0);
        }
        camera.updateMatrixWorld();
      };

      let currentSize = HERO_SIZE;

      for (const job of jobs) {
        const key: SnapshotKey = `${job.activity}:${job.pose}`;
        if (snapshotMap.has(key)) continue;

        if (job.size !== currentSize) {
          renderer.setSize(job.size, job.size, false);
          currentSize = job.size;
        }

        setCameraForJob(job.activity, job.pose);

        const built = buildCompanionRig('koda', job.activity, job.pose);
        if (built.isPending) {
          built.dispose();
          continue;
        }
        scene.add(built.group);

        const elapsed = SNAPSHOT_TIMESTAMPS[job.activity] ?? 0.5;
        const yaw = SNAPSHOT_YAW[job.activity] ?? 0.08;
        // Two settle passes so hand-tracked props (magnifying glass, book) lock in place
        updateCompanionAnimation(built.rig, elapsed, 0, 0, 0, yaw, 0, false, false);
        updateCompanionAnimation(built.rig, elapsed, 0, 0, 0, yaw, 0, false, false);
        built.group.updateMatrixWorld(true);

        // Compute exact projected coordinate right beside Koda's crown for the small SVG bulb
        if (job.activity === 'thinking' && job.pose === 'full' && built.rig.kind === 'painted_mira') {
          const anchorWorld = new THREE.Vector3(0.42, 1.72, 0.14);
          built.rig.innerGroup.localToWorld(anchorWorld);
          anchorWorld.project(camera);
          const xPct = Math.min(82, Math.max(54, ((anchorWorld.x + 1) / 2) * 100));
          const yPct = Math.min(34, Math.max(10, ((1 - anchorWorld.y) / 2) * 100));
          thinkingBulbAnchor = { xPct, yPct };

          // Hide the yellow diamond sparkle so only the crisp vector SVG bulb shows
          built.rig.sparkleGroup.visible = false;
          built.rig.sparkleGroup.scale.setScalar(0.0001);
        }

        if (job.pose === 'head') {
          renderer.clippingPlanes = headClipPlanes;
        } else if (renderer.clippingPlanes.length > 0) {
          renderer.clippingPlanes = [];
        }

        renderer.clear();
        renderer.render(scene, camera);
        const isHeroJob = (job.activity === 'hero_uplift' && job.pose === 'full') || job.pose === 'head';
        const dataUrl = await canvasToFastUrl(renderer.domElement, isHeroJob ? 0.94 : 0.86);
        snapshotMap.set(key, dataUrl);

        if (renderer.clippingPlanes.length > 0) {
          renderer.clippingPlanes = [];
        }

        scene.remove(built.group);
        built.dispose();

        if (isHeroJob) {
          notifyListeners();
          await yieldIdle(job.pose === 'head' ? 90 : 240);
        } else {
          await yieldIdle(220);
        }
      }

      // Immediately push all crisp still poses to the UI before baking loop animations
      notifyListeners();

      // Defer heavy multi-frame animation baking until hero unlocks or browser has been idle
      await waitForAnimBakeStart(1800);
      await yieldIdle(320);

      // Phase 2: Cooperatively bake 8-frame smooth transparent animation loops from koda.glb
      const animJobs: Array<{
        activity: CompanionActivity;
        pose: CompanionPoseMode;
        size: number;
        frameCount: number;
      }> = [
        // Prioritize smooth 12-frame loops for the main vizzard://chat sidebar first
        { activity: 'pointing_right', pose: 'full', size: 384, frameCount: 12 },
        { activity: 'searching', pose: 'full', size: 300, frameCount: 12 },
        { activity: 'waving_high', pose: 'full', size: 320, frameCount: 12 },
        { activity: 'thinking', pose: 'full', size: 320, frameCount: 12 },
        { activity: 'dancing', pose: 'full', size: 320, frameCount: 12 },
        { activity: 'typing', pose: 'full', size: 300, frameCount: 12 },
        { activity: 'shield', pose: 'full', size: 320, frameCount: 12 },
        // Other section animations
        { activity: 'teaching_right', pose: 'full', size: 360, frameCount: 12 },
        { activity: 'teaching_left', pose: 'full', size: 360, frameCount: 12 },
        { activity: 'narrating', pose: 'full', size: 448, frameCount: 10 },
        { activity: 'confident', pose: 'full', size: 320, frameCount: 8 },
        { activity: 'lookout', pose: 'full', size: 320, frameCount: 8 },
        { activity: 'reading', pose: 'full', size: 256, frameCount: 8 },
        { activity: 'sitting', pose: 'full', size: 256, frameCount: 8 },
        { activity: 'celebrate', pose: 'full', size: 256, frameCount: 8 },
      ];

      for (const aJob of animJobs) {
        const key: SnapshotKey = `${aJob.activity}:${aJob.pose}`;
        if (framesMap.has(key)) continue;

        if (aJob.size !== currentSize) {
          renderer.setSize(aJob.size, aJob.size, false);
          currentSize = aJob.size;
        }
        setCameraForJob(aJob.activity, aJob.pose);

        const built = buildCompanionRig('koda', aJob.activity, aJob.pose);
        if (built.isPending) {
          built.dispose();
          continue;
        }
        scene.add(built.group);

        const period = ANIM_PERIODS[aJob.activity] ?? 2.6;
        const yaw = SNAPSHOT_YAW[aJob.activity] ?? 0.08;
        const frames: string[] = [];

        for (let i = 0; i < aJob.frameCount; i++) {
          const t = (i / aJob.frameCount) * period;
          updateCompanionAnimation(built.rig, t, 0, 0, 0, yaw, 0, false, false);
          updateCompanionAnimation(built.rig, t, 0, 0, 0, yaw, 0, false, false);
          built.group.updateMatrixWorld(true);
          renderer.clear();
          renderer.render(scene, camera);
          frames.push(await canvasToFastUrl(renderer.domElement, 0.84));
          await yieldToBrowser(12);
        }

        framesMap.set(key, frames);
        scene.remove(built.group);
        built.dispose();
        notifyListeners();
        await yieldIdle(160);
      }

      bakingDone = true;
      notifyListeners();
    } catch {
      // Fallback PNG assets keep lower-page UI complete if WebGL baking is unavailable
    } finally {
      if (renderer) {
        try {
          renderer.forceContextLoss();
        } catch {
          // Ignore if context already lost
        }
        renderer.dispose();
      }
      bakingPromise = null;
    }
  })();

  return bakingPromise;
}
