import { useEffect, useState } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { MotionConfig } from 'motion/react';
import { CompanionPlaza } from './components/CompanionPlaza';
import { DownloadModal, type DownloadPlatform } from './components/DownloadModal';
import { FaqAndFooter } from './components/FaqAndFooter';
import { FeatureBento } from './components/FeatureBento';
import { HeroBrowserStage } from './components/HeroBrowserStage';
import { KodaCursor } from './components/KodaCursor';
import { DeferredSection, ScrollProgressBar } from './components/MotionPrimitives';
import { Navbar } from './components/Navbar';
import { PricingSection } from './components/PricingSection';
import { SmoothScrollProvider, smoothScrollToTop } from './components/SmoothScrollProvider';
import { VizzardDeepDiveSections } from './components/VizzardDeepDiveSections';
import { WorkflowsAndProof } from './components/WorkflowsAndProof';

function predecodeBelowFoldAssets() {
  if (typeof window !== 'undefined') {
    for (const src of [
      '/assets/aistudio/image_f33e85e0.png',
      '/assets/aistudio/Screenshot_2026-12-25_212427_e916fb22.png',
    ]) {
      const img = new window.Image();
      img.src = src;
      if (typeof img.decode === 'function') {
        void img.decode().catch(() => {});
      }
    }
  }
}

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof document !== 'undefined') {
      return document.documentElement.classList.contains('dark');
    }
    return false;
  });

  const [heroUnlocked, setHeroUnlocked] = useState<boolean>(false);
  const [blackboardLockY, setBlackboardLockY] = useState<number | null>(null);
  const [selectedCompanionId, setSelectedCompanionId] = useState<string>('koda');
  const [downloadModalOpen, setDownloadModalOpen] = useState<boolean>(false);
  const [downloadPlatform, setDownloadPlatform] = useState<DownloadPlatform>('windows');

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('vizzard-theme', isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, [isDark]);

  // Pre-decode below-the-fold screenshot assets gently after initial hero paint
  useEffect(() => {
    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (win.requestIdleCallback) {
      const id = win.requestIdleCallback(() => predecodeBelowFoldAssets(), { timeout: 4000 });
      return () => win.cancelIdleCallback?.(id);
    }
    const timer = window.setTimeout(predecodeBelowFoldAssets, 2500);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (heroUnlocked) predecodeBelowFoldAssets();
  }, [heroUnlocked]);

  const handleOpenDownload = (platform?: DownloadPlatform) => {
    if (platform) {
      setDownloadPlatform(platform);
    } else {
      const ua = navigator.userAgent.toLowerCase();
      if (ua.includes('mac') || ua.includes('linux')) setDownloadPlatform('macos');
      else setDownloadPlatform('windows');
    }
    setDownloadModalOpen(true);
  };

  const handleLaunchInHero = (companionId: string) => {
    setSelectedCompanionId(companionId);
    setBlackboardLockY(null);
    setHeroUnlocked(true);
    const portal = document.getElementById('live-portal');
    if (portal && window.__vizzardLenis) {
      window.__vizzardLenis.scrollTo(portal, { offset: -64, duration: 1.8 });
    } else if (portal) {
      portal.scrollIntoView({ behavior: 'smooth' });
    } else {
      smoothScrollToTop();
    }
  };

  const isBlackboardLocked = heroUnlocked && blackboardLockY !== null;
  const scrollLocked = !heroUnlocked || isBlackboardLocked || downloadModalOpen;
  const scrollLockY = !heroUnlocked ? 0 : isBlackboardLocked ? blackboardLockY : null;
  const showFloatingChrome = heroUnlocked && !isBlackboardLocked;

  return (
    <SmoothScrollProvider locked={scrollLocked} lockY={scrollLockY}>
      <MotionConfig reducedMotion="never">
        <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] transition-colors duration-200 selection:bg-[#F27141]/22 selection:text-[#31231D] dark:selection:bg-[#FF8F66]/28 dark:selection:text-[#FAF5EE]">
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2.5 focus:rounded-[4px] focus:bg-[#2D201A] focus:text-[#FBF4EA] dark:focus:bg-[#FAF4EB] dark:focus:text-[#130F0C] focus:text-sm focus:font-semibold focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#3550DA]"
          >
            Skip to main content
          </a>
          <KodaCursor />
          {showFloatingChrome && <ScrollProgressBar />}

          <Navbar
            visible={showFloatingChrome}
            isDark={isDark}
            onToggleTheme={() => setIsDark((prev) => !prev)}
            onOpenDownload={handleOpenDownload}
          />

          <main id="main-content" tabIndex={-1} className="relative overflow-x-clip focus:outline-none">
            <HeroBrowserStage
              heroUnlocked={heroUnlocked}
              externalLocked={isBlackboardLocked || downloadModalOpen}
              onHeroComplete={() => setHeroUnlocked(true)}
              onHeroRelock={() => {
                setBlackboardLockY(null);
                setHeroUnlocked(false);
              }}
              onOpenDownload={handleOpenDownload}
              selectedCompanionId={selectedCompanionId}
              onSelectCompanion={setSelectedCompanionId}
            />

            <CompanionPlaza
              isDark={isDark}
              heroUnlocked={heroUnlocked}
              scrollPaused={downloadModalOpen}
              onBlackboardLockChange={(locked, targetY) =>
                setBlackboardLockY(locked ? targetY : null)
              }
              onSelectCompanionForHero={handleLaunchInHero}
              onOpenDownload={handleOpenDownload}
            />

            <DeferredSection minHeight={1350} rootMargin="850px 0px">
              <FeatureBento onOpenDownload={handleOpenDownload} />
            </DeferredSection>

            <DeferredSection minHeight={2300} rootMargin="950px 0px">
              <VizzardDeepDiveSections />
            </DeferredSection>

            <DeferredSection minHeight={2400} rootMargin="950px 0px">
              <WorkflowsAndProof
                isDark={isDark}
                onLaunchInHero={handleLaunchInHero}
                onOpenDownload={handleOpenDownload}
              />
            </DeferredSection>

            <DeferredSection minHeight={680} rootMargin="850px 0px">
              <PricingSection />
            </DeferredSection>

            <DeferredSection minHeight={2900} rootMargin="950px 0px">
              <FaqAndFooter
                onOpenDownload={handleOpenDownload}
                onSeeHowItWorks={() => handleLaunchInHero('vex')}
              />
            </DeferredSection>
          </main>

          {downloadModalOpen && (
            <DownloadModal
              isOpen={downloadModalOpen}
              initialPlatform={downloadPlatform}
              onClose={() => setDownloadModalOpen(false)}
            />
          )}
          <Analytics />
        </div>
      </MotionConfig>
    </SmoothScrollProvider>
  );
}
