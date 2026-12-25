import React, { useState } from 'react';
import {
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  Plane,
  Scissors,
} from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { IDENTITY } from '../data/portfolio';
import { useOrbitStore } from '../stores/orbitStore';
import { playConfirmChime } from '../utilities/audio';

export const PingSection: React.FC = () => {
  const soundEnabled = useOrbitStore((s) => s.soundEnabled);
  const showToast = useOrbitStore((s) => s.showToast);
  const [torn, setTorn] = useState(false);
  const [copied, setCopied] = useState(false);
  const [foil, setFoil] = useState({ x: 30, y: 40 });

  const copyEmail = () => {
    navigator.clipboard?.writeText(IDENTITY.email).catch(() => {});
    setCopied(true);
    playConfirmChime(soundEnabled);
    showToast(`Copied ${IDENTITY.email}`);
    window.setTimeout(() => setCopied(false), 2400);
  };

  const handleTear = () => {
    setTorn((t) => !t);
    playConfirmChime(soundEnabled);
    if (!torn) {
      showToast('Boarding pass detached — ready to dispatch');
    }
  };

  return (
    <section aria-label="Contact boarding pass">
      <SectionHeader
        code="10"
        eyebrow="Direct Dispatch · Boarding Pass"
        title="Ping & Connect."
        subtitle="Open to entry-level software development opportunities in backend engineering, full-stack development, and cloud computing."
      />

      {/* Interactive Digital Boarding Pass */}
      <div
        onMouseMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          setFoil({
            x: ((e.clientX - rect.left) / rect.width) * 100,
            y: ((e.clientY - rect.top) / rect.height) * 100,
          });
        }}
        className="grid grid-cols-1 lg:grid-cols-12 overflow-visible"
      >
        {/* Main Ticket Body */}
        <div className="lg:col-span-8 yk-panel-gold p-6 sm:p-8 relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background: `radial-gradient(circle at ${foil.x}% ${foil.y}%, rgba(223,193,130,0.16), transparent 55%)`,
            }}
          />

          <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[#C5A059]/25">
            <div className="font-orbit text-xs font-semibold tracking-[0.26em] text-[#DFC182]">
              YK / ORBIT <span className="text-[#FFF0DC]/50">AIRLINES</span>
            </div>
            <div className="font-mono-tech text-[11px] tracking-[0.2em] text-[#FFF0DC]/75 uppercase">
              PASS NO. YK-2027
            </div>
          </div>

          {/* Route VTZ -> YOU */}
          <div className="relative z-10 py-8 flex items-center justify-between gap-4">
            <div>
              <div className="font-display text-4xl sm:text-6xl font-medium text-[#FFF0DC] leading-none">
                VTZ
              </div>
              <div className="font-mono-tech text-[10px] sm:text-[11px] tracking-[0.16em] text-[#FFF0DC]/65 uppercase mt-2">
                Visakhapatnam, IN
              </div>
            </div>

            <div className="flex-1 flex items-center gap-2 px-2">
              <div className="h-px flex-1 bg-gradient-to-r from-[#C5A059]/40 to-[#DFC182]" />
              <Plane className="w-5 h-5 text-[#DFC182] shrink-0" />
              <div className="h-px flex-1 bg-gradient-to-r from-[#DFC182] to-[#C5A059]/40" />
            </div>

            <div className="text-right">
              <div className="font-display text-4xl sm:text-6xl font-medium text-[#DFC182] leading-none">
                YOU
              </div>
              <div className="font-mono-tech text-[10px] sm:text-[11px] tracking-[0.16em] text-[#FFF0DC]/65 uppercase mt-2">
                Engineering Team
              </div>
            </div>
          </div>

          {/* Ticket Metadata Row */}
          <div className="relative z-10 grid grid-cols-2 sm:grid-cols-3 gap-4 py-4 border-t border-b border-[#FFF0DC]/12 font-mono-tech text-xs">
            <div>
              <span className="block text-[10px] text-[#FFF0DC]/48 tracking-[0.16em]">PASSENGER</span>
              <span className="text-[#FFF0DC] mt-0.5 block">{IDENTITY.displayName}</span>
            </div>
            <div>
              <span className="block text-[10px] text-[#FFF0DC]/48 tracking-[0.16em]">CLASS</span>
              <span className="text-[#FFF0DC] mt-0.5 block">SDE · Entry Level</span>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <span className="block text-[10px] text-[#FFF0DC]/48 tracking-[0.16em]">STATUS</span>
              <span className="text-[#DFC182] mt-0.5 block">OPEN TO OPPORTUNITIES</span>
            </div>
          </div>

          {/* Direct Contact Actions (Always accessible regardless of tear state) */}
          <div className="relative z-10 mt-6 flex flex-wrap gap-3">
            <a href={`mailto:${IDENTITY.email}`} className="yk-btn-primary">
              <Mail className="w-3.5 h-3.5" />
              Email Yaswanth
            </a>
            <button type="button" onClick={copyEmail} className="yk-btn-ghost">
              {copied ? <Check className="w-3.5 h-3.5 text-[#DFC182]" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? 'Copied!' : 'Copy Email'}
            </button>
          </div>
          <p className="relative z-10 mt-3 font-mono-tech text-xs text-[#FFF0DC]/72 select-all">
            {IDENTITY.email}
          </p>
        </div>

        {/* Perforation + Tearable Stub */}
        <div
          className={`lg:col-span-4 yk-panel p-6 sm:p-7 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-dashed border-[#C5A059]/60 transition-transform duration-500 ${
            torn ? 'lg:translate-x-4 lg:rotate-[2.5deg] translate-y-2' : ''
          }`}
          style={{ transitionTimingFunction: 'cubic-bezier(0.22, 0.8, 0.24, 1)' }}
        >
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="font-mono-tech text-[10px] tracking-[0.2em] text-[#C5A059] uppercase">
                Stub // YK-2027
              </span>
              <button
                type="button"
                onClick={handleTear}
                className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[#DFC182] hover:text-[#FFF0DC]"
              >
                <Scissors className="w-3.5 h-3.5" />
                {torn ? 'Re-attach' : 'Tear Stub'}
              </button>
            </div>

            <div className="space-y-3 pt-2">
              <a
                href={IDENTITY.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between px-3.5 py-2.5 border border-[#FFF0DC]/16 bg-[#340307]/55 text-xs text-[#FFF0DC] hover:border-[#C5A059] transition-colors"
              >
                <span className="inline-flex items-center gap-2">
                  <Github className="w-3.5 h-3.5 text-[#C5A059]" /> GitHub
                </span>
                <span className="font-mono-tech text-[10px] text-[#FFF0DC]/55">@yaswanthkumar-07</span>
              </a>
              <a
                href={IDENTITY.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between px-3.5 py-2.5 border border-[#FFF0DC]/16 bg-[#340307]/55 text-xs text-[#FFF0DC] hover:border-[#C5A059] transition-colors"
              >
                <span className="inline-flex items-center gap-2">
                  <Linkedin className="w-3.5 h-3.5 text-[#C5A059]" /> LinkedIn
                </span>
                <span className="font-mono-tech text-[10px] text-[#FFF0DC]/55">/in/yaswanth-kumar-kolla</span>
              </a>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-[#FFF0DC]/12">
            {/* Decorative geometric boarding barcode */}
            <div className="flex items-end gap-[2.5px] h-9 opacity-75" aria-hidden="true">
              {[2, 1, 3, 1, 2, 2, 1, 3, 1, 1, 2, 3, 1, 2, 1, 3, 2, 1, 2, 1, 3, 1, 2].map((w, i) => (
                <div
                  key={i}
                  className="bg-[#FFF0DC]"
                  style={{ width: `${w * 1.5}px`, height: `${i % 3 === 0 ? 100 : 76}%` }}
                />
              ))}
            </div>
            <p className="font-mono-tech text-[10px] tracking-[0.18em] text-[#FFF0DC]/55 mt-2">
              {torn ? 'DISPATCH READY · VTZ-YOU' : 'RESUME PDF ON EMAIL REQUEST'}
            </p>
          </div>
        </div>
      </div>

      {/* Honest note instead of fake form */}
      <p className="mt-6 text-xs text-[#FFF0DC]/55 max-w-2xl leading-relaxed">
        No simulated contact form is used here. Use the direct email link above to send real messages immediately to{' '}
        <span className="font-mono-tech text-[#DFC182]">{IDENTITY.email}</span>.
      </p>
    </section>
  );
};
