import React, { useEffect, useRef } from 'react';
import { useOrbitStore } from '../stores/orbitStore';

interface StarPoint {
  x: number;
  y: number;
  r: number;
  alpha: number;
  speed: number;
  phase: number;
  gold: boolean;
}

/**
 * Adaptive procedural astronomical background.
 * Uses lightweight 2D canvas (capped DPR, paused when tab hidden or reduced-motion)
 * so even low-powered devices (e.g. Intel Celeron N4500) render smoothly without GPU stalls.
 */
export const ProceduralAtmosphere: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const reducedMotion = useOrbitStore((s) => s.reducedMotion);
  const motionPaused = useOrbitStore((s) => s.motionPaused);
  const rotationDeg = useOrbitStore((s) => s.rotationDeg);
  const rotRef = useRef(rotationDeg);
  const pointerRef = useRef({ x: 0.35, y: 0.5, tx: 0.35, ty: 0.5 });

  useEffect(() => {
    rotRef.current = rotationDeg;
  }, [rotationDeg]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const isLowPower =
      (typeof navigator !== 'undefined' && (navigator.hardwareConcurrency || 4) <= 2) ||
      window.innerWidth < 900;
    const dprCap = isLowPower ? 1 : Math.min(window.devicePixelRatio || 1, 1.5);
    const starCount = isLowPower ? 28 : 54;

    let width = 0;
    let height = 0;
    let rafId = 0;
    let running = true;

    const stars: StarPoint[] = Array.from({ length: starCount }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.6 + Math.random() * 1.35,
      alpha: 0.08 + Math.random() * 0.24,
      speed: 0.0008 + Math.random() * 0.0014,
      phase: (i * 1.718) % (Math.PI * 2),
      gold: i % 5 === 0,
    }));

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dprCap);
      canvas.height = Math.floor(height * dprCap);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dprCap, 0, 0, dprCap, 0, 0);
    };

    resize();

    const drawFrame = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      // Smooth pointer interpolation
      const p = pointerRef.current;
      p.x += (p.tx - p.x) * 0.05;
      p.y += (p.ty - p.y) * 0.05;

      // Subtle pointer-responsive antique gold atmospheric sheen
      const sheenX = width * p.x;
      const sheenY = height * p.y;
      const sheenR = Math.max(width, height) * 0.42;
      const grad = ctx.createRadialGradient(sheenX, sheenY, 0, sheenX, sheenY, sheenR);
      grad.addColorStop(0, 'rgba(197, 160, 89, 0.085)');
      grad.addColorStop(0.45, 'rgba(146, 16, 25, 0.055)');
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      // Faint architectural astrolabe circles anchored to the orbit focal side
      const originX = width >= 900 ? 0 : width * 0.5;
      const originY = width >= 900 ? height * 0.5 : height + 70;
      const baseR = width >= 900 ? Math.min(height * 0.52, 460) : 280;
      const orbitRad = (rotRef.current * Math.PI) / 180;

      ctx.save();
      ctx.translate(originX, originY);

      [1.0, 1.38, 1.82].forEach((mult, idx) => {
        ctx.beginPath();
        ctx.arc(0, 0, baseR * mult, 0, Math.PI * 2);
        ctx.strokeStyle =
          idx === 1 ? 'rgba(197, 160, 89, 0.065)' : 'rgba(255, 240, 220, 0.045)';
        ctx.lineWidth = idx === 1 ? 1 : 0.75;
        ctx.stroke();
      });

      // Subtle slowly rotating meridian ticks linked to orbit rotation
      ctx.rotate(orbitRad * 0.25 + (reducedMotion || motionPaused ? 0 : time * 0.000018));
      const tickCount = 36;
      const tickInner = baseR * 1.35;
      const tickOuter = baseR * 1.41;
      ctx.beginPath();
      for (let i = 0; i < tickCount; i++) {
        const a = (i / tickCount) * Math.PI * 2;
        const len = i % 3 === 0 ? tickOuter + 8 : tickOuter;
        ctx.moveTo(Math.cos(a) * tickInner, Math.sin(a) * tickInner);
        ctx.lineTo(Math.cos(a) * len, Math.sin(a) * len);
      }
      ctx.strokeStyle = 'rgba(197, 160, 89, 0.075)';
      ctx.lineWidth = 0.8;
      ctx.stroke();
      ctx.restore();

      // Restrained dust/star specks
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        const pulse =
          reducedMotion || motionPaused
            ? 0.7
            : 0.45 + 0.55 * Math.sin(time * s.speed + s.phase);
        ctx.beginPath();
        ctx.arc(s.x * width, s.y * height, s.r, 0, Math.PI * 2);
        ctx.fillStyle = s.gold
          ? `rgba(197, 160, 89, ${(s.alpha * pulse).toFixed(3)})`
          : `rgba(255, 240, 220, ${(s.alpha * 0.65 * pulse).toFixed(3)})`;
        ctx.fill();
      }
    };

    const animate = (time: number) => {
      if (!running) return;
      drawFrame(time);
      if (!reducedMotion && !motionPaused) {
        rafId = window.requestAnimationFrame(animate);
      }
    };

    const handlePointer = (e: PointerEvent) => {
      if (width <= 0 || height <= 0) return;
      pointerRef.current.tx = e.clientX / width;
      pointerRef.current.ty = e.clientY / height;
    };

    const handleVisibility = () => {
      if (document.hidden) {
        running = false;
        if (rafId) window.cancelAnimationFrame(rafId);
      } else {
        running = true;
        if (!reducedMotion && !motionPaused) {
          rafId = window.requestAnimationFrame(animate);
        } else {
          drawFrame(performance.now());
        }
      }
    };

    const handleResize = () => {
      resize();
      if (reducedMotion || motionPaused) drawFrame(performance.now());
    };

    window.addEventListener('resize', handleResize, { passive: true });
    window.addEventListener('pointermove', handlePointer, { passive: true });
    document.addEventListener('visibilitychange', handleVisibility);

    drawFrame(performance.now());
    if (!reducedMotion && !motionPaused) {
      rafId = window.requestAnimationFrame(animate);
    }

    return () => {
      running = false;
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointermove', handlePointer);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [reducedMotion, motionPaused]);

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
      />
      <div className="yk-grain" aria-hidden="true" />
    </>
  );
};
