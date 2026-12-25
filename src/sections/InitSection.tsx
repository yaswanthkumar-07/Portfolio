import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Briefcase,
  Github,
  Linkedin,
  Mail,
  Pause,
  Play,
} from 'lucide-react';
import { IDENTITY } from '../data/portfolio';
import { useOrbitStore } from '../stores/orbitStore';
import { playOrbitTick } from '../utilities/audio';

const ROLES = IDENTITY.roles;

export const InitSection: React.FC = () => {
  const reducedMotion = useOrbitStore((s) => s.reducedMotion);
  const motionPaused = useOrbitStore((s) => s.motionPaused);
  const soundEnabled = useOrbitStore((s) => s.soundEnabled);
  const navigateToIndex = useOrbitStore((s) => s.navigateToIndex);
  const toggleRecruiterMode = useOrbitStore((s) => s.toggleRecruiterMode);

  const [roleIdx, setRoleIdx] = useState(0);
  const [text, setText] = useState(reducedMotion ? ROLES[0] : '');
  const [phase, setPhase] = useState<'typing' | 'hold' | 'deleting'>('typing');
  const [localPause, setLocalPause] = useState(false);

  const isPaused = reducedMotion || motionPaused || localPause;

  useEffect(() => {
    if (reducedMotion) {
      setText(ROLES[roleIdx]);
      return;
    }
    if (isPaused) {
      if (!text) setText(ROLES[roleIdx]);
      return;
    }

    const full = ROLES[roleIdx];
    let delay = 80;

    if (phase === 'typing') {
      if (text.length < full.length) {
        delay = 65 + Math.floor(Math.random() * 30); // 65–95ms natural typing speed
        const t = window.setTimeout(() => setText(full.slice(0, text.length + 1)), delay);
        return () => window.clearTimeout(t);
      } else {
        setPhase('hold');
        return;
      }
    }

    if (phase === 'hold') {
      delay = 1750; // 1500–2200ms reading pause
      const t = window.setTimeout(() => setPhase('deleting'), delay);
      return () => window.clearTimeout(t);
    }

    if (phase === 'deleting') {
      if (text.length > 0) {
        delay = 30 + Math.floor(Math.random() * 20); // 30–50ms deletion speed
        const t = window.setTimeout(() => setText(full.slice(0, text.length - 1)), delay);
        return () => window.clearTimeout(t);
      } else {
        setRoleIdx((i) => (i + 1) % ROLES.length);
        setPhase('typing');
      }
    }
  }, [text, phase, roleIdx, isPaused, reducedMotion]);

  const jump = (idx: number) => {
    playOrbitTick(soundEnabled);
    navigateToIndex(idx);
  };

  return (
    <section aria-label="Introduction" className="min-h-[calc(100svh-140px)] flex flex-col justify-center">
      {/* Mobile-only compact YK Monogram emblem */}
      <div className="lg:hidden flex items-center gap-4 mb-6">
        <div className="w-14 h-14 border border-[#C5A059]/55 bg-[#43050A]/75 flex items-center justify-center">
          <span className="font-display text-2xl font-medium tracking-[-0.04em] text-[#FFF0DC]">
            Y<span className="text-[#C5A059]">K</span>
          </span>
        </div>
        <div>
          <div className="font-mono-tech text-[10px] tracking-[0.22em] text-[#C5A059] uppercase">
            {IDENTITY.airportCode} · Visakhapatnam
          </div>
          <div className="font-orbit text-[11px] tracking-[0.18em] text-[#FFF0DC]/80 uppercase">
            01 INIT · {IDENTITY.projectTitle}
          </div>
        </div>
      </div>

      {/* Availability Status Line */}
      <div className="flex flex-wrap items-center gap-3 mb-5">
        <span className="inline-flex items-center gap-2 font-mono-tech text-[11px] tracking-[0.2em] uppercase text-[#DFC182]">
          <span className="w-1.5 h-1.5 bg-[#DFC182]" aria-hidden="true" />
          01 // {IDENTITY.status}
        </span>
      </div>

      {/* Monumental Editorial Display Name */}
      <h1
        className="font-display font-medium leading-[0.95] tracking-[-0.025em] text-[#FFF0DC]"
        style={{ fontSize: 'var(--text-hero)' }}
      >
        Yaswanth Kumar
        <br />
        <span className="italic font-normal text-[#FFF0DC]/95">Kolla</span>
        <span className="text-[#C5A059]">.</span>
      </h1>

      {/* Stable-Height Animated Typewriter (Zero CLS) */}
      <div className="mt-5 flex items-center gap-3 min-h-[2.2rem]">
        <span className="sr-only">
          Roles: {IDENTITY.roles.join(', ')}
        </span>
        <div
          aria-live="off"
          className="font-orbit text-sm sm:text-base md:text-lg font-medium tracking-[0.16em] uppercase text-[#DFC182]"
        >
          <span>{text || '\u00A0'}</span>
          {!reducedMotion && !isPaused && <span className="yk-cursor" aria-hidden="true" />}
        </div>
        {!reducedMotion && (
          <button
            type="button"
            onClick={() => setLocalPause((p) => !p)}
            aria-label={localPause ? 'Resume role animation' : 'Pause role animation'}
            className="shrink-0 w-7 h-7 flex items-center justify-center border border-[#FFF0DC]/18 text-[#FFF0DC]/65 hover:border-[#C5A059] hover:text-[#DFC182] transition-colors"
            title={localPause ? 'Resume role typing' : 'Pause role typing'}
          >
            {localPause ? <Play className="w-3 h-3" /> : <Pause className="w-3 h-3" />}
          </button>
        )}
      </div>

      <div className="yk-rule my-7 max-w-xl" aria-hidden="true" />

      {/* Concise Editorial Intro */}
      <p className="max-w-xl text-[1rem] sm:text-[1.06rem] leading-[1.72] text-[#FFF0DC]/84">
        Emerging software developer building reliable{' '}
        <span className="text-[#FFF0DC] font-medium">backend systems</span>,{' '}
        <span className="text-[#FFF0DC] font-medium">full-stack web applications</span>, and{' '}
        <span className="text-[#FFF0DC] font-medium">cloud-ready architecture</span> from{' '}
        {IDENTITY.location}.
      </p>

      {/* Primary Action Array */}
      <div className="mt-8 flex flex-wrap items-center gap-3">
        <button type="button" onClick={() => jump(4)} className="yk-btn-primary">
          Explore Builds
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
        <button type="button" onClick={() => toggleRecruiterMode(true)} className="yk-btn-ghost">
          <Briefcase className="w-3.5 h-3.5" />
          Recruiter Brief
        </button>
        <button type="button" onClick={() => jump(9)} className="yk-btn-ghost">
          <Mail className="w-3.5 h-3.5" />
          Contact
        </button>
      </div>

      {/* Direct Social Channels */}
      <div className="mt-6 flex flex-wrap items-center gap-5 font-mono-tech text-xs tracking-[0.12em]">
        <a
          href={IDENTITY.github}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 text-[#FFF0DC]/72 hover:text-[#DFC182] transition-colors"
        >
          <Github className="w-3.5 h-3.5 text-[#C5A059]" />
          github.com/yaswanthkumar-07
        </a>
        <a
          href={IDENTITY.linkedin}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 text-[#FFF0DC]/72 hover:text-[#DFC182] transition-colors"
        >
          <Linkedin className="w-3.5 h-3.5 text-[#C5A059]" />
          LinkedIn
        </a>
        <span className="text-[#FFF0DC]/42 hidden sm:inline">
          Resume PDF on email request
        </span>
      </div>

      {/* Verified Metrics Strip */}
      <div className="mt-10 grid grid-cols-3 gap-4 sm:gap-8 max-w-xl pt-6 border-t border-[#FFF0DC]/14">
        {IDENTITY.stats.map((stat) => (
          <div key={stat.label}>
            <div className="font-display text-2xl sm:text-3xl font-medium text-[#DFC182] leading-none">
              {stat.value}
            </div>
            <div className="font-orbit text-[10px] sm:text-[11px] tracking-[0.18em] text-[#FFF0DC] uppercase mt-2">
              {stat.label}
            </div>
            <div className="font-mono-tech text-[10px] text-[#FFF0DC]/55 mt-0.5 hidden sm:block">
              {stat.sub}
            </div>
          </div>
        ))}
      </div>

      {/* Subtle Keyboard Hint */}
      <p className="mt-8 font-mono-tech text-[10px] tracking-[0.18em] text-[#FFF0DC]/42 uppercase hidden lg:block">
        Use ↑ ↓ arrow keys, click the orbital wheel, or press ⌘K / Ctrl+K to jump
      </p>
    </section>
  );
};
