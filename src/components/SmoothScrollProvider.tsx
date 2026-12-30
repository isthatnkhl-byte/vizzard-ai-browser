import { useEffect, useRef, type ReactNode } from 'react';
import Lenis from 'lenis';

declare global {
  interface Window {
    __vizzardLenis?: Lenis | null;
  }
}

const SILK_EASE = (t: number) => 1 - Math.pow(1 - t, 4.2);

interface SmoothScrollProviderProps {
  children: ReactNode;
  locked?: boolean;
  lockY?: number | null;
}

/**
 * Time-normalized silky inertial scroll engine (Lenis).
 * Uses delta-time duration easing + intentional dampening so both 60Hz and 144Hz displays
 * feel equally liquid, deliberate, and jitter-free, while suspending cleanly during scroll-locks.
 */
export function SmoothScrollProvider({
  children,
  locked = false,
  lockY = null,
}: SmoothScrollProviderProps) {
  const lenisRef = useRef<Lenis | null>(null);
  const rafRef = useRef<number | null>(null);
  const lockedRef = useRef<boolean>(locked);

  useEffect(() => {
    lockedRef.current = locked;
  }, [locked]);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.45,
      easing: SILK_EASE,
      smoothWheel: true,
      syncTouch: false,
      wheelMultiplier: 0.65,
      touchMultiplier: 0.92,
      autoRaf: false,
    });

    lenisRef.current = lenis;
    window.__vizzardLenis = lenis;

    // Keep Lenis document height synced smoothly whenever deferred sections mount below the fold
    let resizeRaf = 0;
    const ro =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => {
            if (resizeRaf) return;
            resizeRaf = window.requestAnimationFrame(() => {
              resizeRaf = 0;
              lenis.resize();
            });
          })
        : null;
    ro?.observe(document.documentElement);

    const scrollToTarget = (href: string, moveFocus: boolean) => {
      if (href === '#') {
        window.history.replaceState(null, '', window.location.pathname + window.location.search);
        lenis.scrollTo(0, { duration: 1.5, easing: SILK_EASE });
        return;
      }

      if (href === '#main-content') {
        const main = document.getElementById('main-content');
        main?.focus({ preventScroll: true });
        main?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }

      if (href === '#companions') {
        window.dispatchEvent(new CustomEvent('vizzard:focus-blackboard'));
        return;
      }

      const dest = document.querySelector(href) as HTMLElement | null;
      if (dest) {
        if (window.location.hash !== href) {
          window.history.replaceState(null, '', href);
        }
        lenis.resize();
        lenis.scrollTo(dest, { offset: -78, duration: 1.45, easing: SILK_EASE });
        if (moveFocus) {
          const prevTabIndex = dest.getAttribute('tabindex');
          if (prevTabIndex === null) dest.setAttribute('tabindex', '-1');
          dest.focus({ preventScroll: true });
          if (prevTabIndex === null) {
            dest.addEventListener('blur', () => dest.removeAttribute('tabindex'), { once: true });
          }
        }
      }
    };

    const handleAnchorClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest(
        'a[href^="#"]',
      ) as HTMLAnchorElement | null;
      if (!target) return;
      const href = target.getAttribute('href');
      if (!href) return;

      e.preventDefault();
      const moveFocus = e.detail === 0; // Keyboard activation (Enter / Space)
      if (
        href !== '#' &&
        href !== '#companions' &&
        href !== '#main-content' &&
        !document.querySelector(href)
      ) {
        window.dispatchEvent(new CustomEvent('vizzard:ensure-all-mounted'));
        let attempts = 0;
        const waitForTarget = () => {
          if (document.querySelector(href) || attempts >= 12) {
            scrollToTarget(href, moveFocus);
            return;
          }
          attempts += 1;
          window.requestAnimationFrame(waitForTarget);
        };
        window.requestAnimationFrame(waitForTarget);
        return;
      }
      scrollToTarget(href, moveFocus);
    };

    document.addEventListener('click', handleAnchorClick);

    return () => {
      document.removeEventListener('click', handleAnchorClick);
      ro?.disconnect();
      if (resizeRaf) window.cancelAnimationFrame(resizeRaf);
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      lenis.destroy();
      lenisRef.current = null;
      window.__vizzardLenis = null;
    };
  }, []);

  useEffect(() => {
    const lenis = lenisRef.current;

    const stopLoop = () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };

    if (locked) {
      stopLoop();
      if (typeof lockY === 'number') {
        if (Math.abs(window.scrollY - lockY) > 1) {
          window.scrollTo(0, lockY);
        }
        lenis?.scrollTo(lockY, { immediate: true });
      }
      lenis?.stop();
      document.documentElement.style.overflowY = 'hidden';
    } else {
      document.documentElement.style.overflowY = '';
      if (lenis) {
        lenis.resize();
        lenis.start();
        const tick = (time: number) => {
          if (lockedRef.current) {
            rafRef.current = null;
            return;
          }
          lenis.raf(time);
          rafRef.current = requestAnimationFrame(tick);
        };
        stopLoop();
        rafRef.current = requestAnimationFrame(tick);
      }
    }

    return () => {
      stopLoop();
      document.documentElement.style.overflowY = '';
    };
  }, [locked, lockY]);

  return <>{children}</>;
}

export function smoothScrollToTop() {
  if (typeof window === 'undefined') return;
  if (window.__vizzardLenis) {
    window.__vizzardLenis.scrollTo(0, { duration: 1.5, easing: SILK_EASE });
  } else {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
