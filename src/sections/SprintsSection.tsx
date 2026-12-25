import React from 'react';
import { ArrowUpRight, Award } from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { ACHIEVEMENTS } from '../data/portfolio';

export const SprintsSection: React.FC = () => {
  return (
    <section aria-label="Achievements and hackathons">
      <SectionHeader
        code="07"
        eyebrow="Verified Honors & Milestones"
        title="Sprints & Awards."
        subtitle="Competitions, leadership milestones, and continuous learning commitments grounded in actual evidence — zero fabricated awards."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {ACHIEVEMENTS.map((item, idx) => (
          <article
            key={item.id}
            className={`${idx === 0 ? 'yk-panel-gold md:col-span-2' : 'yk-panel'} yk-sweep p-6 sm:p-8 flex flex-col justify-between`}
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <div className="flex items-center gap-2.5">
                  <Award className="w-4 h-4 text-[#DFC182]" />
                  <span className="font-mono-tech text-[10px] tracking-[0.22em] text-[#C5A059] uppercase">
                    SPRINT {item.code}
                  </span>
                </div>
                <span className="font-orbit text-[10px] tracking-[0.18em] uppercase px-2.5 py-1 border border-[#C5A059]/45 text-[#DFC182] bg-[#C5A059]/10">
                  {item.badge}
                </span>
              </div>

              <h2
                className={`font-display text-[#FFF0DC] leading-tight ${
                  idx === 0 ? 'text-3xl sm:text-4xl' : 'text-2xl sm:text-[1.7rem]'
                }`}
              >
                {item.title}
              </h2>
              <p className="font-mono-tech text-xs text-[#DFC182]/85 mt-1.5">{item.context}</p>
              <p className="text-sm leading-relaxed text-[#FFF0DC]/80 mt-4 max-w-3xl">
                {item.detail}
              </p>
            </div>

            {item.link && (
              <div className="mt-6 pt-4 border-t border-[#FFF0DC]/10">
                <a
                  href={item.link.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 font-orbit text-[11px] tracking-[0.16em] uppercase text-[#DFC182] hover:text-[#FFF0DC] transition-colors"
                >
                  {item.link.label}
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
};
