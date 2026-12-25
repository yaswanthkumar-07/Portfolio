import React, { lazy, Suspense, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ProceduralAtmosphere } from './graphics/ProceduralAtmosphere';
import { OrbitWheelDesktop } from './orbit/OrbitWheelDesktop';
import { OrbitArcMobile } from './orbit/OrbitArcMobile';
import { TopBar } from './components/TopBar';
import { CommandPalette } from './components/CommandPalette';
import { MobileDrawer } from './components/MobileDrawer';
import { IntroOverlay } from './components/IntroOverlay';
import { Toast } from './components/Toast';
import { RecruiterModeView } from './components/RecruiterModeView';
import { InitSection } from './sections/InitSection';
import { useOrbitStore } from './stores/orbitStore';
import { useDocumentMeta } from './hooks/useDocumentMeta';
import { ORBIT_DESTINATIONS } from './data/portfolio';
import { playOrbitTick } from './utilities/audio';

// Route-level code splitting for fast initial LCP on low-powered hardware
const SpecsSection = lazy(() => import('./sections/SpecsSection').then((m) => ({ default: m.SpecsSection })));
const StintsSection = lazy(() => import('./sections/StintsSection').then((m) => ({ default: m.StintsSection })));
const JarvisSection = lazy(() => import('./sections/JarvisSection').then((m) => ({ default: m.JarvisSection })));
const BuildsSection = lazy(() => import('./sections/BuildsSection').then((m) => ({ default: m.BuildsSection })));
const SourceSection = lazy(() => import('./sections/SourceSection').then((m) => ({ default: m.SourceSection })));
const SprintsSection = lazy(() => import('./sections/SprintsSection').then((m) => ({ default: m.SprintsSection })));
const StackSection = lazy(() => import('./sections/StackSection').then((m) => ({ default: m.StackSection })));
const CertsSection = lazy(() => import('./sections/CertsSection').then((m) => ({ default: m.CertsSection })));
const PingSection = lazy(() => import('./sections/PingSection').then((m) => ({ default: m.PingSection })));

const SectionFallback: React.FC = () => (
  <div className="py-24 font-mono-tech text-xs tracking-[0.2em] uppercase text-[#C5A059]">
    Calibrating orbital module...
  </div>
);

export const App: React.FC = () => {
  const activeIndex = useOrbitStore((s) => s.activeIndex);
  const direction = useOrbitStore((s) => s.direction);
  const projectSlug = useOrbitStore((s) => s.projectSlug);
  const isNotFound = useOrbitStore((s) => s.isNotFound);
  const recruiterMode = useOrbitStore((s) => s.recruiterMode);
  const commandOpen = useOrbitStore((s) => s.commandOpen);
  const mobileDrawerOpen = useOrbitStore((s) => s.mobileDrawerOpen);
  const reducedMotion = useOrbitStore((s) => s.reducedMotion);
  const motionPaused = useOrbitStore((s) => s.motionPaused);
  const soundEnabled = useOrbitStore((s) => s.soundEnabled);

  const navigateToPath = useOrbitStore((s) => s.navigateToPath);
  const navigateToIndex = useOrbitStore((s) => s.navigateToIndex);
  const stepOrbit = useOrbitStore((s) => s.stepOrbit);
  const setCommandOpen = useOrbitStore((s) => s.setCommandOpen);
  const setReducedMotion = useOrbitStore((s) => s.setReducedMotion);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const mainRef = useRef<HTMLElement | null>(null);

  useDocumentMeta(activeIndex, projectSlug, isNotFound);

  // Reflect reduced/paused motion onto body for global CSS hooks
  useEffect(() => {
    document.body.classList.toggle('yk-reduced-motion', reducedMotion || motionPaused);
  }, [reducedMotion, motionPaused]);

  // Listen to OS prefers-reduced-motion changes
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, [setReducedMotion]);

  // Browser back / forward synchronization
  useEffect(() => {
    const onPopState = () => {
      navigateToPath(window.location.pathname, { syncHistory: false });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [navigateToPath]);

  // Global keyboard shortcuts (Ctrl+K/Cmd+K & safe arrow stepping)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen(!useOrbitStore.getState().commandOpen);
        return;
      }

      if (commandOpen || mobileDrawerOpen || recruiterMode) return;

      const target = e.target as HTMLElement | null;
      const tag = target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || target?.isContentEditable) {
        return;
      }

      // Only step with Alt+Arrow or direct ArrowUp/ArrowDown when near body focus (doesn't steal scroll)
      if ((e.key === 'ArrowRight' || e.key === 'ArrowLeft') && !target?.closest('button, a')) {
        e.preventDefault();
        playOrbitTick(soundEnabled);
        stepOrbit(e.key === 'ArrowRight' ? 1 : -1);
      }
      if (e.altKey && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
        e.preventDefault();
        playOrbitTick(soundEnabled);
        stepOrbit(e.key === 'ArrowDown' ? 1 : -1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [commandOpen, mobileDrawerOpen, recruiterMode, soundEnabled, setCommandOpen, stepOrbit]);

  // Direction-aware content choreography & scroll reset on destination change
  useEffect(() => {
    if (mainRef.current) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
    if (!stageRef.current || reducedMotion || motionPaused) return;
    const tween = gsap.fromTo(
      stageRef.current,
      { opacity: 0, y: direction * 20 },
      { opacity: 1, y: 0, duration: 0.52, ease: 'power3.out', clearProps: 'transform' }
    );
    return () => {
      tween.kill();
    };
  }, [activeIndex, projectSlug, recruiterMode, direction, reducedMotion, motionPaused]);

  const renderSection = () => {
    if (isNotFound) {
      return (
        <section className="py-20">
          <p className="font-mono-tech text-xs tracking-[0.24em] text-[#C5A059] uppercase mb-3">
            ERR 404 // TRAJECTORY UNRESOLVED
          </p>
          <h1 className="font-display text-5xl sm:text-6xl text-[#FFF0DC] mb-4">Off Orbit.</h1>
          <p className="text-base text-[#FFF0DC]/78 max-w-md mb-8">
            The requested coordinates do not match any destination on the YK / ORBIT decagon.
          </p>
          <button type="button" onClick={() => navigateToIndex(0)} className="yk-btn-primary">
            Return to 01 INIT
          </button>
        </section>
      );
    }

    switch (activeIndex) {
      case 0:
        return <InitSection />;
      case 1:
        return <SpecsSection />;
      case 2:
        return <StintsSection />;
      case 3:
        return <JarvisSection />;
      case 4:
        return <BuildsSection />;
      case 5:
        return <SourceSection />;
      case 6:
        return <SprintsSection />;
      case 7:
        return <StackSection />;
      case 8:
        return <CertsSection />;
      case 9:
        return <PingSection />;
      default:
        return <InitSection />;
    }
  };

  const dest = ORBIT_DESTINATIONS[activeIndex];

  return (
    <div className="relative min-h-[100svh] text-[#FFF0DC]">
      {/* Accessible Skip Link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-[#C5A059] focus:text-[#340307] focus:px-4 focus:py-2 focus:font-orbit focus:text-xs focus:tracking-[0.14em]"
      >
        Skip to content
      </a>

      {/* Procedural Celestial Atmosphere */}
      <ProceduralAtmosphere />

      {/* Top Utility Chrome */}
      <TopBar />

      {/* Desktop Decagonal Orbital Navigation */}
      {!recruiterMode && <OrbitWheelDesktop />}

      {/* Main Content Stage */}
      <main
        id="main-content"
        ref={mainRef}
        className={`relative z-10 min-h-[100svh] ${
          recruiterMode ? '' : 'lg:pl-[var(--orbit-col-w)] yk-mobile-bottom-pad'
        }`}
      >
        {recruiterMode ? (
          <RecruiterModeView />
        ) : (
          <div className="mx-auto max-w-4xl px-5 sm:px-8 lg:px-12 pt-24 pb-16 lg:pt-28 lg:pb-20">
            <div ref={stageRef}>
              <Suspense fallback={<SectionFallback />}>{renderSection()}</Suspense>
            </div>

            {/* Subtle editorial footer & conventional next-step affordance */}
            <footer className="mt-16 pt-6 border-t border-[#FFF0DC]/12 flex flex-wrap items-center justify-between gap-4 font-mono-tech text-[11px] tracking-[0.12em] text-[#FFF0DC]/50">
              <span>
                © {new Date().getFullYear()} YASWANTH KUMAR KOLLA · YK / ORBIT
              </span>
              <div className="flex items-center gap-4">
                <a
                  href={ORBIT_DESTINATIONS[(activeIndex + 1) % 10].path}
                  onClick={(e) => {
                    e.preventDefault();
                    playOrbitTick(soundEnabled);
                    stepOrbit(1);
                  }}
                  className="text-[#C5A059] hover:text-[#DFC182] transition-colors uppercase"
                >
                  Next: {ORBIT_DESTINATIONS[(activeIndex + 1) % 10].code}{' '}
                  {ORBIT_DESTINATIONS[(activeIndex + 1) % 10].label} →
                </a>
                <span className="hidden sm:inline text-[#FFF0DC]/30">
                  {dest.angleDeg}°
                </span>
              </div>
            </footer>
          </div>
        )}
      </main>

      {/* Mobile Bottom-Peeking Orbital Arc */}
      {!recruiterMode && <OrbitArcMobile />}

      {/* Modals, Overlays & Feedback */}
      <MobileDrawer />
      <CommandPalette />
      <IntroOverlay />
      <Toast />
    </div>
  );
};
export default App;
