import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ChevronDown, ChevronUp } from 'lucide-react';
import {
  DESKTOP_ORBIT,
  getNodeLocalAngle,
  getNodeVisuals,
  normalizeAngle,
  ORBIT_DURATION_MS,
  polarToCartesian,
} from '../orbit/geometry';
import { IDENTITY, ORBIT_DESTINATIONS } from '../data/portfolio';
import { useOrbitStore } from '../stores/orbitStore';
import { playOrbitTick } from '../utilities/audio';

/**
 * Desktop Decagonal Orbital Navigation Engine
 * SVG viewBox: 0 0 460 760 | cx: 0, cy: 380, R: 290, stroke: 10 | Active: 0° (3 o'clock)
 * Labels counter-rotate continuously so text remains razor-sharp and upright.
 */
export const OrbitWheelDesktop: React.FC = () => {
  const activeIndex = useOrbitStore((s) => s.activeIndex);
  const rotationDeg = useOrbitStore((s) => s.rotationDeg);
  const reducedMotion = useOrbitStore((s) => s.reducedMotion);
  const motionPaused = useOrbitStore((s) => s.motionPaused);
  const soundEnabled = useOrbitStore((s) => s.soundEnabled);
  const recruiterMode = useOrbitStore((s) => s.recruiterMode);
  const navigateToIndex = useOrbitStore((s) => s.navigateToIndex);
  const stepOrbit = useOrbitStore((s) => s.stepOrbit);

  const rotorRef = useRef<SVGGElement | null>(null);
  const counterLabelRefs = useRef<(SVGGElement | null)[]>([]);
  const currentRotRef = useRef<number>(rotationDeg);
  const hasMountedRef = useRef<boolean>(false);

  const cfg = DESKTOP_ORBIT;
  const activeDest = ORBIT_DESTINATIONS[activeIndex];
  const displayAngle = normalizeAngle(activeIndex * 36);

  useEffect(() => {
    const rotor = rotorRef.current;
    if (!rotor) return;

    const labelEls = counterLabelRefs.current.filter(Boolean) as SVGGElement[];

    if (!hasMountedRef.current || reducedMotion || motionPaused) {
      hasMountedRef.current = true;
      currentRotRef.current = rotationDeg;
      gsap.set(rotor, { rotation: rotationDeg, svgOrigin: `${cfg.cx} ${cfg.cy}` });
      labelEls.forEach((el, idx) => {
        const angle = getNodeLocalAngle(idx, cfg);
        const pos = polarToCartesian(cfg.cx, cfg.cy, cfg.radius + cfg.labelOffset, angle);
        gsap.set(el, { rotation: -rotationDeg, svgOrigin: `${pos.x} ${pos.y}` });
      });
      return;
    }

    const dur = ORBIT_DURATION_MS / 1000;
    const ease = 'power3.out'; // Crisp matched deceleration; CSS handles smooth visual easing too

    gsap.to(rotor, {
      rotation: rotationDeg,
      svgOrigin: `${cfg.cx} ${cfg.cy}`,
      duration: dur,
      ease,
      overwrite: 'auto',
    });

    labelEls.forEach((el, idx) => {
      const angle = getNodeLocalAngle(idx, cfg);
      const pos = polarToCartesian(cfg.cx, cfg.cy, cfg.radius + cfg.labelOffset, angle);
      gsap.to(el, {
        rotation: -rotationDeg,
        svgOrigin: `${pos.x} ${pos.y}`,
        duration: dur,
        ease,
        overwrite: 'auto',
      });
    });

    currentRotRef.current = rotationDeg;
  }, [rotationDeg, reducedMotion, motionPaused, cfg]);

  const handleSelect = (idx: number) => {
    if (idx !== activeIndex || recruiterMode) {
      playOrbitTick(soundEnabled);
    }
    navigateToIndex(idx);
  };

  const handleStep = (delta: 1 | -1) => {
    playOrbitTick(soundEnabled);
    stepOrbit(delta);
  };

  return (
    <aside
      aria-label="Orbital navigation"
      className="relative hidden lg:flex lg:flex-col lg:justify-center lg:select-none"
      style={{
        width: 'var(--orbit-col-w)',
        height: '100svh',
        position: 'fixed',
        left: 0,
        top: 0,
        zIndex: 'var(--z-orbit)' as unknown as number,
        pointerEvents: 'none',
      }}
    >
      {/* Subtle architectural vertical divider shadow fading gently */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-16"
        style={{
          background:
            'linear-gradient(90deg, rgba(52,3,7,0.0), rgba(52,3,7,0.0))',
        }}
      />

      {/* Primary SVG Orbit Instrument */}
      <div className="relative h-full w-full flex items-center">
        <svg
          viewBox={`0 0 ${cfg.viewBoxWidth} ${cfg.viewBoxHeight}`}
          className="h-[min(92svh,780px)] w-auto max-w-full overflow-visible"
          style={{ pointerEvents: 'none' }}
          role="img"
          aria-label="Decagonal orbital wheel with ten portfolio destinations"
        >
          <defs>
            <radialGradient id="yk-gold-halo" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#DFC182" stopOpacity="0.55" />
              <stop offset="55%" stopColor="#C5A059" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#C5A059" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="yk-ring-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#C5A059" stopOpacity="0.46" />
              <stop offset="48%" stopColor="#FFF0DC" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#C5A059" stopOpacity="0.42" />
            </linearGradient>
          </defs>

          {/* Outer hairline astrolabe reference */}
          <circle
            cx={cfg.cx}
            cy={cfg.cy}
            r={cfg.radius + 78}
            fill="none"
            stroke="rgba(197, 160, 89, 0.14)"
            strokeWidth="0.9"
            strokeDasharray="2 7"
          />
          <circle
            cx={cfg.cx}
            cy={cfg.cy}
            r={cfg.radius - 44}
            fill="none"
            stroke="rgba(255, 240, 220, 0.1)"
            strokeWidth="1"
          />

          {/* 3 o'clock stationary precision active reticle */}
          <line
            x1={cfg.cx + cfg.radius - 58}
            y1={cfg.cy}
            x2={cfg.cx + cfg.radius - 26}
            y2={cfg.cy}
            stroke="#C5A059"
            strokeWidth="1.5"
            strokeOpacity="0.85"
          />

          {/* Main structural ring */}
          <circle
            cx={cfg.cx}
            cy={cfg.cy}
            r={cfg.radius}
            fill="none"
            stroke="url(#yk-ring-grad)"
            strokeWidth={cfg.ringStroke}
          />

          {/* Stationary inner ring around YK monogram */}
          <circle
            cx={cfg.cx}
            cy={cfg.cy}
            r={186}
            fill="rgba(67, 5, 10, 0.34)"
            stroke="rgba(197, 160, 89, 0.24)"
            strokeWidth="1.2"
          />

          {/* Rotating decagonal node assembly */}
          <g ref={rotorRef} style={{ transformOrigin: `${cfg.cx}px ${cfg.cy}px` }}>
            {/* Precision decagon chord lines */}
            {ORBIT_DESTINATIONS.map((dest, idx) => {
              const a1 = getNodeLocalAngle(idx, cfg);
              const a2 = getNodeLocalAngle(idx + 1, cfg);
              const p1 = polarToCartesian(cfg.cx, cfg.cy, cfg.radius, a1);
              const p2 = polarToCartesian(cfg.cx, cfg.cy, cfg.radius, a2);
              return (
                <line
                  key={`chord-${dest.code}`}
                  x1={p1.x}
                  y1={p1.y}
                  x2={p2.x}
                  y2={p2.y}
                  stroke="rgba(197, 160, 89, 0.16)"
                  strokeWidth="1"
                />
              );
            })}

            {/* Degree tick spokes */}
            {ORBIT_DESTINATIONS.map((dest, idx) => {
              const angle = getNodeLocalAngle(idx, cfg);
              const pInner = polarToCartesian(cfg.cx, cfg.cy, cfg.radius - 18, angle);
              const pOuter = polarToCartesian(cfg.cx, cfg.cy, cfg.radius - 7, angle);
              const isActive = idx === activeIndex;
              return (
                <line
                  key={`tick-${dest.code}`}
                  x1={pInner.x}
                  y1={pInner.y}
                  x2={pOuter.x}
                  y2={pOuter.y}
                  stroke={isActive ? '#DFC182' : 'rgba(255, 240, 220, 0.25)'}
                  strokeWidth={isActive ? 2.2 : 1}
                />
              );
            })}

            {/* Nodes & counter-rotating labels */}
            {ORBIT_DESTINATIONS.map((dest, idx) => {
              const angle = getNodeLocalAngle(idx, cfg);
              const pos = polarToCartesian(cfg.cx, cfg.cy, cfg.radius, angle);
              const labelPos = polarToCartesian(cfg.cx, cfg.cy, cfg.radius + cfg.labelOffset, angle);
              const vis = getNodeVisuals(idx, activeIndex, cfg);
              const isActive = vis.tier === 'active';
              const isAdj = vis.tier === 'adjacent';

              return (
                <g
                  key={dest.code}
                  style={{ pointerEvents: 'auto' }}
                  className="cursor-pointer group"
                >
                  {/* Active glow halo */}
                  {isActive && (
                    <circle
                      cx={pos.x}
                      cy={pos.y}
                      r={44}
                      fill="url(#yk-gold-halo)"
                      pointerEvents="none"
                    />
                  )}

                  {/* Clickable accessible hit target */}
                  <a
                    href={dest.path}
                    onClick={(e) => {
                      e.preventDefault();
                      handleSelect(idx);
                    }}
                    aria-label={`${dest.code} ${dest.label} — ${dest.shortDesc}`}
                    aria-current={isActive ? 'page' : undefined}
                    className="outline-none"
                  >
                    <circle
                      cx={pos.x}
                      cy={pos.y}
                      r={Math.max(vis.radius + 14, 30)}
                      fill="transparent"
                    />
                    <circle
                      cx={pos.x}
                      cy={pos.y}
                      r={vis.radius}
                      fill={isActive ? '#5C080E' : '#43050A'}
                      stroke={isActive ? '#DFC182' : isAdj ? '#C5A059' : 'rgba(255, 240, 220, 0.56)'}
                      strokeWidth={vis.strokeWidth}
                      style={{
                        transition: 'r 480ms cubic-bezier(.22,.8,.24,1), stroke 320ms ease, stroke-width 360ms ease',
                      }}
                    />
                    {isActive && (
                      <circle cx={pos.x} cy={pos.y} r={5.5} fill="#DFC182" />
                    )}

                    {/* Counter-rotated upright label group */}
                    <g
                      ref={(el) => {
                        counterLabelRefs.current[idx] = el;
                      }}
                    >
                      <text
                        x={labelPos.x + 8}
                        y={labelPos.y - 3}
                        fill={isActive ? '#DFC182' : 'rgba(255, 240, 220, 0.65)'}
                        fontFamily="var(--font-mono)"
                        fontSize={isActive ? '10.5' : '9'}
                        letterSpacing="0.18em"
                        style={{
                          opacity: vis.labelOpacity,
                          transition: 'opacity 420ms ease, fill 300ms ease',
                          fontVariantNumeric: 'slashed-zero tabular-nums',
                        }}
                      >
                        {dest.code}
                      </text>
                      <text
                        x={labelPos.x + 8}
                        y={labelPos.y + 12}
                        fill={isActive ? '#FFF0DC' : 'rgba(255, 240, 220, 0.78)'}
                        fontFamily="var(--font-orbit)"
                        fontSize={isActive ? '13.5' : isAdj ? '11.5' : '10'}
                        fontWeight={isActive ? 700 : 500}
                        letterSpacing={isActive ? '0.2em' : '0.16em'}
                        style={{
                          opacity: vis.labelOpacity,
                          transition: 'opacity 420ms ease, fill 300ms ease',
                        }}
                      >
                        {dest.label}
                      </text>
                    </g>
                  </a>
                </g>
              );
            })}
          </g>
        </svg>

        {/* Stationary monumental YK monogram inside the left visible hemisphere */}
        <div
          className="pointer-events-none fixed left-6 top-1/2 -translate-y-1/2 flex flex-col items-start"
          style={{ width: '160px' }}
        >
          <span
            className="font-mono-tech text-[10px] tracking-[0.26em] uppercase"
            style={{ color: 'var(--gold)' }}
          >
            {IDENTITY.airportCode} // 17.68°N
          </span>
          <div
            className="font-display font-medium leading-[0.88] tracking-[-0.04em] mt-1"
            style={{
              fontSize: 'var(--text-monogram)',
              color: 'var(--cream)',
              textShadow: '0 10px 30px rgba(26, 2, 4, 0.55)',
            }}
          >
            Y<span style={{ color: 'var(--gold)' }}>K</span>
          </div>
          <div className="w-12 h-px my-3" style={{ background: 'var(--gold-soft)' }} />
          <div
            className="font-mono-tech text-[11px] tracking-[0.16em]"
            style={{ color: 'var(--cream-muted)' }}
          >
            θ = {displayAngle.toString().padStart(3, '0')}.0°
          </div>
          <div
            className="font-orbit text-[10px] tracking-[0.2em] mt-1 uppercase"
            style={{ color: 'var(--gold-bright)' }}
          >
            {activeDest.code} · {activeDest.label}
          </div>

          {/* Precision Prev / Next Controls */}
          <div className="pointer-events-auto mt-5 flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleStep(-1)}
              aria-label="Previous orbital destination"
              className="w-9 h-9 flex items-center justify-center border border-[#C5A059]/35 bg-[#340307]/60 text-[#FFF0DC] hover:border-[#DFC182] hover:text-[#DFC182] transition-colors"
            >
              <ChevronUp className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => handleStep(1)}
              aria-label="Next orbital destination"
              className="w-9 h-9 flex items-center justify-center border border-[#C5A059]/35 bg-[#340307]/60 text-[#FFF0DC] hover:border-[#DFC182] hover:text-[#DFC182] transition-colors"
            >
              <ChevronDown className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
};
