import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Briefcase, Calendar, FileText } from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { EXPERIENCES } from '../data/portfolio';
import { useOrbitStore } from '../stores/orbitStore';

export const StintsSection: React.FC = () => {
  const reducedMotion = useOrbitStore((s) => s.reducedMotion);
  const lineRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (reducedMotion || !lineRef.current) return;
    const tween = gsap.fromTo(
      lineRef.current,
      { scaleY: 0 },
      { scaleY: 1, duration: 0.9, ease: 'power3.out', transformOrigin: 'top center' }
    );
    return () => {
      tween.kill();
    };
  }, [reducedMotion]);

  return (
    <section aria-label="Experience timeline">
      <SectionHeader
        code="03"
        eyebrow="Chronological Timeline"
        title="Stints & Leadership."
        subtitle="Verified internships and campus leadership roles presented accurately without inflated titles or fabricated responsibilities."
      />

      <div className="relative pl-7 sm:pl-10">
        {/* Animated editorial spine */}
        <div
          ref={lineRef}
          aria-hidden="true"
          className="absolute left-2 sm:left-3 top-2 bottom-2 w-px bg-gradient-to-b from-[#DFC182] via-[#C5A059]/60 to-transparent"
        />

        <div className="space-y-8">
          {EXPERIENCES.map((exp) => (
            <article key={exp.id} className="relative yk-panel p-6 sm:p-7">
              {/* Timeline marker node */}
              <div
                aria-hidden="true"
                className={`absolute -left-[25px] sm:-left-[34px] top-7 w-3.5 h-3.5 border-2 ${
                  exp.status === 'Ongoing'
                    ? 'bg-[#C5A059] border-[#FFF0DC]'
                    : 'bg-[#43050A] border-[#C5A059]'
                }`}
              />

              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2.5 font-mono-tech text-[10px] tracking-[0.2em] uppercase">
                    <span className="text-[#C5A059]">{exp.index}</span>
                    <span className="text-[#FFF0DC]/35">//</span>
                    <span
                      className={`px-2 py-0.5 border ${
                        exp.status === 'Ongoing'
                          ? 'border-[#DFC182] text-[#DFC182] bg-[#C5A059]/12'
                          : 'border-[#FFF0DC]/20 text-[#FFF0DC]/75'
                      }`}
                    >
                      {exp.status}
                    </span>
                    <span className="text-[#FFF0DC]/55">{exp.type}</span>
                  </div>

                  <h2 className="font-display text-2xl sm:text-3xl text-[#FFF0DC] mt-2 leading-snug">
                    {exp.role}
                  </h2>

                  <div className="flex flex-wrap items-center gap-4 mt-2 text-xs sm:text-sm text-[#FFF0DC]/75">
                    <span className="inline-flex items-center gap-1.5">
                      <Briefcase className="w-3.5 h-3.5 text-[#C5A059]" />
                      {exp.organization}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono-tech text-xs text-[#DFC182]">
                      <Calendar className="w-3.5 h-3.5 text-[#C5A059]" />
                      {exp.period}
                    </span>
                  </div>
                </div>
              </div>

              <ul className="mt-5 space-y-2.5 border-t border-[#FFF0DC]/10 pt-4">
                {exp.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-3 text-sm text-[#FFF0DC]/82 leading-relaxed">
                    <span className="w-1.5 h-1.5 bg-[#C5A059] mt-2 shrink-0" aria-hidden="true" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              {exp.id === 'adhoc-mern' && (
                <div className="mt-4 inline-flex items-center gap-2 px-3 py-1.5 border border-[#C5A059]/35 bg-[#340307]/50 font-mono-tech text-[11px] text-[#DFC182]">
                  <FileText className="w-3.5 h-3.5" />
                  132-page technical internship report documented
                </div>
              )}

              {exp.note && (
                <p className="mt-4 text-xs italic text-[#FFF0DC]/60 border-l-2 border-[#C5A059]/45 pl-3">
                  {exp.note}
                </p>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
