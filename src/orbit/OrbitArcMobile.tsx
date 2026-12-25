import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ChevronLeft, ChevronRight, Menu } from 'lucide-react';
import {
  getNodeLocalAngle,
  getNodeVisuals,
  MOBILE_ORBIT,
  ORBIT_DURATION_MS,
  polarToCartesian,
} from '../orbit/geometry';
import { ORBIT_DESTINATIONS } from '../data/portfolio';
import { useOrbitStore } from '../stores/orbitStore';
import { playOrbitTick } from '../utilities/audio';

/**
 * Mobile Bottom-Peeking Orbital Navigation Arc (< 900px)
 * Height: 134px | R: 200 SVG units | Stroke: 6 | Active: -90° (12 o'clock)
 * Supports horizontal swipe gestures without causing document overflow.
 */
export const OrbitArcMobile: React.FC = () => {
  const activeIndex = useOrbitStore((s) => s.activeIndex);
  const rotationDeg = useOrbitStore((s) => s.rotationDeg);
  const reducedMotion = useOrbitStore((s) => s.reducedMotion);
  const motionPaused = useOrbitStore((s) => s.motionPaused);
  const soundEnabled = useOrbitStore((s) => s.soundEnabled);
  const navigateToIndex = useOrbitStore((s) => s.navigateToIndex);
  const stepOrbit = useOrbitStore((s) => s.stepOrbit);
  const setMobileDrawerOpen = useOrbitStore((s) => s.setMobileDrawerOpen);

  const rotorRef = useRef<SVGGElement | null>(null);
  const touchStartX = useRef<number | null>(null);
  const mountedRef = useRef(false);

  const cfg = MOBILE_ORBIT;
  const activeDest = ORBIT_DESTINATIONS[activeIndex];

  useEffect(() => {
    const rotor = rotorRef.current;
    if (!rotor) return;
    if (!mountedRef.current || reducedMotion || motionPaused) {
      mountedRef.current = true;
      gsap.set(rotor, { rotation: rotationDeg, svgOrigin: `${cfg.cx} ${cfg.cy}` });
      return;
    }
    gsap.to(rotor, {
      rotation: rotationDeg,
      svgOrigin: `${cfg.cx} ${cfg.cy}`,
      duration: ORBIT_DURATION_MS / 1000,
      ease: 'power3.out',
      overwrite: 'auto',
    });
  }, [rotationDeg, reducedMotion, motionPaused, cfg]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const dx = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(dx) > 36) {
      playOrbitTick(soundEnabled);
      stepOrbit(dx < 0 ? 1 : -1);
    }
  };

  return (
    <nav
      aria-label="Mobile orbital navigation"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="fixed bottom-0 left-0 right-0 lg:hidden overflow-hidden select-none"
      style={{
        height: 'calc(var(--mobile-arc-h) + env(safe-area-inset-bottom, 0px))',
        paddingBottom: 'env(safe-area-inset-bottom, 0px)',
        background: 'linear-gradient(180deg, rgba(52,3,7,0) 0%, rgba(52,3,7,0.92) 38%, rgba(40,2,5,0.98) 100%)',
        zIndex: 'var(--z-orbit)' as unknown as number,
        touchAction: 'pan-y',
      }}
    >
      {/* Prominent active destination bar */}
      <div className="relative z-10 flex items-center justify-between px-4 pt-3">
        <button
          type="button"
          onClick={() => {
            playOrbitTick(soundEnabled);
            stepOrbit(-1);
          }}
          aria-label="Previous destination"
          className="w-11 h-11 flex items-center justify-center border border-[#C5A059]/35 bg-[#340307]/85 text-[#FFF0DC]"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <div className="text-center">
          <div className="font-mono-tech text-[10px] tracking-[0.22em] text-[#C5A059]">
            {activeDest.code} / 10
          </div>
          <div className="font-orbit text-sm font-bold tracking-[0.2em] text-[#FFF0DC]">
            {activeDest.label}
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              playOrbitTick(soundEnabled);
              stepOrbit(1);
            }}
            aria-label="Next destination"
            className="w-11 h-11 flex items-center justify-center border border-[#C5A059]/35 bg-[#340307]/85 text-[#FFF0DC]"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setMobileDrawerOpen(true)}
            aria-label="Open full destination menu"
            className="w-11 h-11 flex items-center justify-center border border-[#C5A059]/50 bg-[#5C080E]/90 text-[#DFC182]"
          >
            <Menu className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Bottom-peeking SVG arc */}
      <svg
        viewBox={`0 0 ${cfg.viewBoxWidth} ${cfg.viewBoxHeight}`}
        className="w-full h-[96px] -mt-3 overflow-visible"
        aria-hidden="false"
      >
        <circle
          cx={cfg.cx}
          cy={cfg.cy}
          r={cfg.radius}
          fill="none"
          stroke="rgba(197, 160, 89, 0.35)"
          strokeWidth={cfg.ringStroke}
        />
        <line
          x1={cfg.cx}
          y1={cfg.cy - cfg.radius - 22}
          x2={cfg.cx}
          y2={cfg.cy - cfg.radius - 10}
          stroke="#DFC182"
          strokeWidth="1.5"
        />
        <g ref={rotorRef} style={{ transformOrigin: `${cfg.cx}px ${cfg.cy}px` }}>
          {ORBIT_DESTINATIONS.map((dest, idx) => {
            const angle = getNodeLocalAngle(idx, cfg);
            const pos = polarToCartesian(cfg.cx, cfg.cy, cfg.radius, angle);
            const vis = getNodeVisuals(idx, activeIndex, cfg);
            const isActive = vis.tier === 'active';
            return (
              <a
                key={dest.code}
                href={dest.path}
                onClick={(e) => {
                  e.preventDefault();
                  playOrbitTick(soundEnabled);
                  navigateToIndex(idx);
                }}
                aria-label={`${dest.code} ${dest.label}`}
              >
                <circle cx={pos.x} cy={pos.y} r={22} fill="transparent" />
                <circle
                  cx={pos.x}
                  cy={pos.y}
                  r={vis.radius}
                  fill={isActive ? '#C5A059' : '#43050A'}
                  stroke={isActive ? '#FFF0DC' : '#C5A059'}
                  strokeWidth={vis.strokeWidth}
                  strokeOpacity={isActive ? 1 : 0.65}
                />
              </a>
            );
          })}
        </g>
      </svg>
    </nav>
  );
};
