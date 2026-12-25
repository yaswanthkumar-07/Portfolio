import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useOrbitStore } from '../stores/orbitStore';

/**
 * Short, skippable one-time-per-session cinematic introduction (~1.75s).
 * Never replays on subsequent navigation within the same session and skips immediately for reduced-motion.
 */
export const IntroOverlay: React.FC = () => {
  const introDone = useOrbitStore((s) => s.introDone);
  const reducedMotion = useOrbitStore((s) => s.reducedMotion);
  const completeIntro = useOrbitStore((s) => s.completeIntro);
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<SVGCircleElement | null>(null);
  const markRef = useRef<HTMLDivElement | null>(null);
  const subRef = useRef<HTMLParagraphElement | null>(null);

  useEffect(() => {
    if (introDone) return;
    if (reducedMotion) {
      completeIntro();
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: completeIntro,
      });

      if (ringRef.current) {
        const len = ringRef.current.getTotalLength();
        gsap.set(ringRef.current, { strokeDasharray: len, strokeDashoffset: len });
        tl.to(ringRef.current, {
          strokeDashoffset: 0,
          duration: 0.9,
          ease: 'power3.inOut',
        });
      }

      tl.fromTo(
        markRef.current,
        { opacity: 0, scale: 0.92, y: 10 },
        { opacity: 1, scale: 1, y: 0, duration: 0.55, ease: 'power3.out' },
        '-=0.52'
      )
        .fromTo(
          subRef.current,
          { opacity: 0, letterSpacing: '0.45em' },
          { opacity: 1, letterSpacing: '0.28em', duration: 0.45, ease: 'power2.out' },
          '-=0.3'
        )
        .to(
          overlayRef.current,
          { opacity: 0, duration: 0.42, ease: 'power2.inOut' },
          '+=0.25'
        );
    }, overlayRef);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === ' ' || e.key === 'Enter') {
        completeIntro();
      }
    };
    window.addEventListener('keydown', onKey);

    return () => {
      window.removeEventListener('keydown', onKey);
      ctx.revert();
    };
  }, [introDone, reducedMotion, completeIntro]);

  if (introDone) return null;

  return (
    <div
      ref={overlayRef}
      onClick={completeIntro}
      role="presentation"
      className="fixed inset-0 flex flex-col items-center justify-center cursor-pointer"
      style={{
        background: 'radial-gradient(circle at 50% 50%, #790B13 0%, #43050A 68%, #2B0205 100%)',
        zIndex: 'var(--z-intro)' as unknown as number,
      }}
    >
      <div className="relative flex items-center justify-center w-52 h-52">
        <svg viewBox="0 0 200 200" className="absolute inset-0 w-full h-full -rotate-90">
          <circle
            ref={ringRef}
            cx="100"
            cy="100"
            r="88"
            fill="none"
            stroke="#C5A059"
            strokeWidth="1.75"
          />
        </svg>
        <div
          ref={markRef}
          className="font-display text-6xl font-medium tracking-[-0.04em] text-[#FFF0DC]"
        >
          Y<span className="text-[#C5A059]">K</span>
        </div>
      </div>

      <p
        ref={subRef}
        className="mt-6 font-orbit text-[11px] uppercase tracking-[0.28em] text-[#DFC182]"
      >
        ORBIT INITIALIZING
      </p>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          completeIntro();
        }}
        className="absolute bottom-8 font-mono-tech text-[11px] tracking-[0.2em] uppercase text-[#FFF0DC]/60 hover:text-[#DFC182] transition-colors border-b border-transparent hover:border-[#DFC182] pb-0.5"
      >
        Skip Intro [Esc]
      </button>
    </div>
  );
};
