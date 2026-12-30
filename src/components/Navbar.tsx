import { useEffect, useState } from 'react';
import { ArrowRight, Menu, Moon, Sun, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { VIZZARD_GITHUB_URL } from '../data/vizzardData';
import { UNSLOP_EASE } from './MotionPrimitives';
import { VizzardLogo } from './VizzardLogo';

interface NavbarProps {
  visible: boolean;
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenDownload: (platform?: 'android' | 'macos' | 'windows') => void;
}

const NAV_LINKS = [
  { id: 'use-cases', label: 'Integrations', href: '#use-cases' },
  { id: 'features', label: 'Capabilities', href: '#features' },
  { id: 'security', label: 'Trust Gate', href: '#security' },
  { id: 'studio', label: 'Studio', href: '#studio' },
  { id: 'faq', label: 'FAQ', href: '#faq' },
];

export function Navbar({ visible, isDark, onToggleTheme, onOpenDownload }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);

  useEffect(() => {
    if (!visible) setMobileMenuOpen(false);
  }, [visible]);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;

    let observer: IntersectionObserver | null = null;

    const bindObserver = () => {
      observer?.disconnect();
      const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(
        Boolean,
      ) as HTMLElement[];
      if (sections.length === 0) return;

      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              setActiveSection(entry.target.id);
            }
          }
        },
        { rootMargin: '-32% 0px -56% 0px', threshold: 0.01 },
      );

      sections.forEach((sec) => observer!.observe(sec));
    };

    bindObserver();
    window.addEventListener('vizzard:section-mounted', bindObserver);
    return () => {
      observer?.disconnect();
      window.removeEventListener('vizzard:section-mounted', bindObserver);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.header
          initial={{ y: -32, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -32, opacity: 0 }}
          transition={{ duration: 0.44, ease: UNSLOP_EASE }}
          className="fixed top-0 inset-x-0 z-40 w-full"
        >
          {/* Quotient Signature Blossom Pink Top Announcement Strip */}
          <div className="bg-[#F495C6] dark:bg-[#4B2138] text-[#2D201A] dark:text-[#FFE5F2] border-b border-[#2D201A]/18 dark:border-[#FAF4EB]/14">
            <div className="max-w-[1220px] mx-auto px-3 sm:px-6 h-8 flex items-center justify-center gap-2.5 text-[11.5px] sm:text-[12px]">
              <span className="px-2 py-0.5 rounded-[2px] bg-[#FFFCF5] dark:bg-[#22181E] font-arch text-[10.5px] uppercase tracking-[0.06em] font-bold text-[#2D201A] dark:text-[#FFE5F2] shrink-0">
                New
              </span>
              <span className="truncate font-semibold">
                Open-source AI Chromium browser with Document Studio, Shield &amp; built-in VPN
              </span>
              <a
                href={VIZZARD_GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-1 font-arch font-bold text-[11.5px] uppercase tracking-[0.05em] underline underline-offset-4 hover:opacity-75 shrink-0"
              >
                <span>GitHub</span>
                <ArrowRight className="w-3 h-3" />
              </a>
            </div>
          </div>

          {/* Crisp Full-Width Speckled Parchment Hairline Bar */}
          <div className="bg-[#FBF4EA]/94 dark:bg-[#130F0C]/94 backdrop-blur-md border-b border-[#2D201A]/18 dark:border-[#FAF4EB]/16">
            <div className="max-w-[1220px] mx-auto px-4 sm:px-6 h-14 md:h-[60px] flex items-center justify-between gap-4">
              {/* Brand Wordmark + Unboxed Quotient Links */}
              <div className="flex items-center gap-7 min-w-0">
                <a
                  href="#"
                  aria-label="Vizzard Browser — Free Open-Source AI Browser Home"
                  onClick={() => setActiveSection(null)}
                  className="inline-flex items-center gap-2.5 text-[19px] font-display font-bold tracking-[-0.025em] text-[#2D201A] dark:text-[#FAF4EB] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3550DA] group"
                >
                  <VizzardLogo className="w-7 h-7 transition-transform duration-200 group-hover:scale-[1.05]" />
                  <span>Vizzard</span>
                </a>

                <nav
                  aria-label="Primary navigation"
                  className="hidden md:flex items-center gap-6 text-[14px] font-medium"
                >
                  {NAV_LINKS.map((item) => {
                    const isActive = activeSection === item.id;
                    return (
                      <a
                        key={item.href}
                        href={item.href}
                        aria-current={isActive ? 'location' : undefined}
                        onClick={() => setActiveSection(item.id)}
                        className={`relative inline-flex items-center min-h-[36px] px-1.5 -mx-1.5 rounded-[3px] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3550DA] dark:focus-visible:ring-[#8A9DFF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FBF4EA] dark:focus-visible:ring-offset-[#130F0C] ${
                          isActive
                            ? 'text-[#2D201A] dark:text-[#FAF4EB] font-semibold underline underline-offset-4 decoration-[#EC6A37] decoration-2'
                            : 'text-[#2D201A]/82 dark:text-[#FAF4EB]/80 hover:text-[#2D201A] dark:hover:text-[#FAF4EB]'
                        }`}
                      >
                        {item.label}
                      </a>
                    );
                  })}
                </nav>
              </div>

              {/* Right Controls: Sharp Architectural Print-Card Corners (rounded-[3px]) */}
              <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={onToggleTheme}
                  aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                  title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                  className="min-h-[44px] min-w-[44px] md:min-h-[36px] md:min-w-[36px] flex items-center justify-center rounded-[3px] border border-[#2D201A]/24 dark:border-[#FAF4EB]/22 bg-[#FFFCF5] dark:bg-[#1E1713] text-[#2D201A] dark:text-[#FAF4EB] hover:bg-[#E8D8C6] dark:hover:bg-[#2A201B] transition-colors cursor-pointer"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={isDark ? 'sun' : 'moon'}
                      initial={{ opacity: 0, rotate: -24, scale: 0.85 }}
                      animate={{ opacity: 1, rotate: 0, scale: 1 }}
                      exit={{ opacity: 0, rotate: 24, scale: 0.85 }}
                      transition={{ duration: 0.16, ease: UNSLOP_EASE }}
                      className="flex items-center justify-center"
                    >
                      {isDark ? (
                        <Sun className="w-[15px] h-[15px]" strokeWidth={1.8} />
                      ) : (
                        <Moon className="w-[15px] h-[15px]" strokeWidth={1.8} />
                      )}
                    </motion.span>
                  </AnimatePresence>
                </button>

                <button
                  type="button"
                  onClick={() => onOpenDownload('android')}
                  className="hidden sm:inline-flex items-center justify-center h-[36px] px-3.5 rounded-[3px] border border-[#2D201A]/28 dark:border-[#FAF4EB]/25 bg-transparent text-[#2D201A] dark:text-[#FAF4EB] text-[13px] font-medium hover:bg-[#E8D8C6]/70 dark:hover:bg-[#2A201B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Android
                </button>

                <button
                  type="button"
                  onClick={() => onOpenDownload()}
                  className="hidden sm:inline-flex items-center justify-center h-[36px] px-4 rounded-[3px] bg-[#2D201A] dark:bg-[#FAF4EB] text-[#FBF4EA] dark:text-[#130F0C] text-[13px] font-medium sb-btn-primary hover:opacity-90 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Download Free
                </button>

                <button
                  type="button"
                  onClick={() => setMobileMenuOpen((prev) => !prev)}
                  aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                  aria-expanded={mobileMenuOpen}
                  aria-controls="mobile-nav-drawer"
                  className="md:hidden min-h-[44px] min-w-[44px] flex items-center justify-center rounded-[3px] border border-[#2D201A]/24 dark:border-[#FAF4EB]/22 bg-[#FFFCF5] dark:bg-[#1E1713] text-[#2D201A] dark:text-[#FAF4EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3550DA] dark:focus-visible:ring-[#8A9DFF]"
                >
                  {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Android-Optimized Clean Paper Drawer */}
            <AnimatePresence>
              {mobileMenuOpen && (
                <motion.div
                  id="mobile-nav-drawer"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.24, ease: UNSLOP_EASE }}
                  className="md:hidden overflow-hidden border-t border-[#2D201A]/16 dark:border-[#FAF4EB]/14 bg-[#FBF4EA] dark:bg-[#15100D]"
                >
                  <div className="px-4 py-3 space-y-1">
                    <nav className="flex flex-col" aria-label="Mobile navigation">
                      {NAV_LINKS.map((item) => {
                        const isActive = activeSection === item.id;
                        return (
                          <a
                            key={item.href}
                            href={item.href}
                            aria-current={isActive ? 'location' : undefined}
                            onClick={() => {
                              setActiveSection(item.id);
                              setMobileMenuOpen(false);
                            }}
                            className={`min-h-[46px] px-2 flex items-center justify-between text-[15px] border-b border-[#2D201A]/10 dark:border-[#FAF4EB]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3550DA] ${
                              isActive
                                ? 'font-semibold text-[#2D201A] dark:text-[#FAF4EB]'
                                : 'font-medium text-[#2D201A]/85 dark:text-[#FAF4EB]/85'
                            }`}
                          >
                            <span>{item.label}</span>
                            <span className="font-arch font-bold text-[12px] opacity-60" aria-hidden="true">→</span>
                          </a>
                        );
                      })}
                    </nav>
                    <div className="pt-3 pb-1 grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setMobileMenuOpen(false);
                          onOpenDownload('android');
                        }}
                        className="min-h-[46px] px-3 rounded-[3px] border border-[#2D201A]/28 dark:border-[#FAF4EB]/26 text-[13.5px] font-medium text-[#2D201A] dark:text-[#FAF4EB]"
                      >
                        Android
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setMobileMenuOpen(false);
                          onOpenDownload();
                        }}
                        className="min-h-[46px] px-3 rounded-[3px] bg-[#2D201A] dark:bg-[#FAF4EB] text-[#FBF4EA] dark:text-[#130F0C] text-[13.5px] font-medium"
                      >
                        Download Free
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.header>
      )}
    </AnimatePresence>
  );
}
