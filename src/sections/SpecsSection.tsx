import React, { useState } from 'react';
import { GraduationCap, MapPin, RotateCw, Sparkles } from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { IDENTITY } from '../data/portfolio';
import { useOrbitStore } from '../stores/orbitStore';

export const SpecsSection: React.FC = () => {
  const reducedMotion = useOrbitStore((s) => s.reducedMotion);
  const [flipped, setFlipped] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, mx: 50, my: 50 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || flipped) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 10,
      ry: (px - 0.5) * 12,
      mx: px * 100,
      my: py * 100,
    });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0, mx: 50, my: 50 });

  return (
    <section aria-label="Personal identity specifications">
      <SectionHeader
        code="02"
        eyebrow="Personal Identity Dossier"
        title="Specs & Identity."
        subtitle="A structured overview of my academic foundation, technical interests, and engineering ambition — grounded strictly in verified details."
      />

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
        {/* Left: Editorial Copy & Education */}
        <div className="xl:col-span-7 space-y-6">
          <div className="yk-panel p-6">
            <h2 className="font-orbit text-[11px] tracking-[0.22em] text-[#C5A059] uppercase mb-3">
              Profile Statement
            </h2>
            <p className="text-[0.98rem] leading-[1.75] text-[#FFF0DC]/86">{IDENTITY.bio}</p>
            <p className="text-[0.95rem] leading-[1.72] text-[#FFF0DC]/76 mt-4">
              {IDENTITY.careerAmbition}
            </p>
          </div>

          {/* Education Card (Strictly degree-level only) */}
          <div className="yk-panel-gold p-6">
            <div className="flex items-center gap-2.5 text-[#DFC182] mb-3">
              <GraduationCap className="w-4 h-4" />
              <span className="font-orbit text-[11px] tracking-[0.22em] uppercase">
                Academic Foundation
              </span>
            </div>
            <h3 className="font-display text-2xl sm:text-3xl text-[#FFF0DC]">
              {IDENTITY.education.degree}
            </h3>
            <p className="font-mono-tech text-xs tracking-[0.14em] text-[#DFC182] uppercase mt-1">
              Minor: {IDENTITY.education.minor}
            </p>
            <p className="text-sm text-[#FFF0DC]/82 mt-3">
              {IDENTITY.education.institution} — {IDENTITY.education.affiliation}
            </p>
            <div className="mt-4 pt-4 border-t border-[#FFF0DC]/12 flex flex-wrap gap-6 font-mono-tech text-xs">
              <div>
                <span className="text-[#FFF0DC]/50 block text-[10px] tracking-[0.16em]">PERIOD</span>
                <span className="text-[#FFF0DC]">{IDENTITY.education.period}</span>
              </div>
              <div>
                <span className="text-[#FFF0DC]/50 block text-[10px] tracking-[0.16em]">CGPA</span>
                <span className="text-[#DFC182] font-semibold">{IDENTITY.education.cgpa}</span>
              </div>
              <div>
                <span className="text-[#FFF0DC]/50 block text-[10px] tracking-[0.16em]">GRADUATION</span>
                <span className="text-[#FFF0DC]">{IDENTITY.education.graduationYear}</span>
              </div>
            </div>
          </div>

          {/* Focus Domains */}
          <div className="yk-panel p-6">
            <div className="flex items-center gap-2 text-[#C5A059] mb-4">
              <Sparkles className="w-4 h-4" />
              <span className="font-orbit text-[11px] tracking-[0.22em] uppercase">
                Engineering Interests
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {IDENTITY.interests.map((item, i) => (
                <div
                  key={item}
                  className="flex items-center gap-3 px-3 py-2 border border-[#FFF0DC]/10 bg-[#340307]/40 text-sm text-[#FFF0DC]/84"
                >
                  <span className="font-mono-tech text-[10px] text-[#C5A059]">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Interactive 3D Developer Identification Card */}
        <div className="xl:col-span-5">
          <div style={{ perspective: '1100px' }}>
            <div
              onMouseMove={handleMove}
              onMouseLeave={resetTilt}
              onClick={() => setFlipped((f) => !f)}
              role="button"
              tabIndex={0}
              aria-pressed={flipped}
              aria-label="Flip developer identification card"
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setFlipped((f) => !f);
                }
              }}
              className="relative w-full min-h-[370px] cursor-pointer transition-transform duration-500"
              style={{
                transformStyle: 'preserve-3d',
                transform: flipped
                  ? 'rotateY(180deg)'
                  : `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                transitionTimingFunction: 'cubic-bezier(0.22, 0.8, 0.24, 1)',
              }}
            >
              {/* Front Face */}
              <div
                className="absolute inset-0 yk-panel-gold p-6 flex flex-col justify-between overflow-hidden"
                style={{ backfaceVisibility: 'hidden' }}
              >
                {/* Controlled antique-gold sheen */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background: `radial-gradient(circle at ${tilt.mx}% ${tilt.my}%, rgba(223,193,130,0.22), transparent 55%)`,
                  }}
                />
                <div className="relative z-10 flex items-start justify-between">
                  <div>
                    <div className="font-mono-tech text-[10px] tracking-[0.22em] text-[#C5A059] uppercase">
                      Developer Identity
                    </div>
                    <div className="font-orbit text-xs tracking-[0.2em] text-[#FFF0DC] mt-0.5">
                      YK / ORBIT · 2027
                    </div>
                  </div>
                  <div className="w-11 h-11 border border-[#C5A059]/60 flex items-center justify-center font-display text-lg text-[#DFC182]">
                    YK
                  </div>
                </div>

                <div className="relative z-10 my-6">
                  <div className="font-display text-3xl text-[#FFF0DC] leading-tight">
                    {IDENTITY.displayName}
                  </div>
                  <div className="font-mono-tech text-[11px] text-[#DFC182] mt-1 tracking-[0.06em]">
                    Legal: {IDENTITY.fullName}
                  </div>
                  <div className="yk-rule my-4" />
                  <div className="space-y-1.5 text-xs text-[#FFF0DC]/80">
                    <div>Backend · Full Stack · Cloud Computing</div>
                    <div className="flex items-center gap-1.5 text-[#FFF0DC]/68">
                      <MapPin className="w-3.5 h-3.5 text-[#C5A059]" />
                      {IDENTITY.location}
                    </div>
                  </div>
                </div>

                <div className="relative z-10 flex items-center justify-between pt-3 border-t border-[#FFF0DC]/12 font-mono-tech text-[10px] tracking-[0.16em] text-[#C5A059] uppercase">
                  <span>VTZ // CGPA {IDENTITY.education.cgpa}</span>
                  <span className="inline-flex items-center gap-1 text-[#FFF0DC]/70">
                    <RotateCw className="w-3 h-3" /> Flip
                  </span>
                </div>
              </div>

              {/* Back Face */}
              <div
                className="absolute inset-0 yk-panel-gold p-6 flex flex-col justify-between bg-[#340307]"
                style={{
                  backfaceVisibility: 'hidden',
                  transform: 'rotateY(180deg)',
                }}
              >
                <div>
                  <div className="font-mono-tech text-[10px] tracking-[0.22em] text-[#C5A059] uppercase mb-4">
                    Public Coordinates · Zero Private IDs
                  </div>
                  <div className="space-y-3 text-xs font-mono-tech">
                    <div>
                      <span className="text-[#FFF0DC]/45 block text-[10px]">STATUS</span>
                      <span className="text-[#DFC182]">{IDENTITY.status}</span>
                    </div>
                    <div>
                      <span className="text-[#FFF0DC]/45 block text-[10px]">DOMAIN</span>
                      <span className="text-[#FFF0DC]">yaswanthkumar.xyz</span>
                    </div>
                    <div>
                      <span className="text-[#FFF0DC]/45 block text-[10px]">GITHUB</span>
                      <span className="text-[#FFF0DC]">@yaswanthkumar-07</span>
                    </div>
                    <div>
                      <span className="text-[#FFF0DC]/45 block text-[10px]">CURRENT FOCUS</span>
                      <span className="text-[#FFF0DC]/85 font-sans">
                        Python & AI/ML foundations, backend APIs, cloud architecture, and creative frontend craft.
                      </span>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#FFF0DC]/12 flex items-center justify-between font-mono-tech text-[10px] tracking-[0.16em] text-[#C5A059] uppercase">
                  <span>PASS YK-2027</span>
                  <span className="inline-flex items-center gap-1 text-[#FFF0DC]/70">
                    <RotateCw className="w-3 h-3" /> Front
                  </span>
                </div>
              </div>
            </div>
          </div>
          <p className="mt-3 text-center font-mono-tech text-[10px] tracking-[0.14em] text-[#FFF0DC]/48 uppercase">
            Hover to inspect foil · Click or press Enter to flip
          </p>
        </div>
      </div>
    </section>
  );
};
