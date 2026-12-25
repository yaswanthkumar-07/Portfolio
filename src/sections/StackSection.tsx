import React, { useMemo, useRef, useState } from 'react';
import { ArrowRight, RotateCcw } from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import {
  FLAGSHIP_PROJECTS,
  SKILL_CATEGORIES,
  SkillCategory,
  SkillItem,
  SKILLS,
} from '../data/portfolio';
import { useOrbitStore } from '../stores/orbitStore';

interface NodePos {
  x: number;
  y: number;
}

function computeInitialPositions(items: SkillItem[]): Record<string, NodePos> {
  const map: Record<string, NodePos> = {};
  const cols = 4;
  items.forEach((s, i) => {
    const col = i % cols;
    const row = Math.floor(i / cols);
    const jitterX = ((i * 37) % 18) - 9;
    const jitterY = ((i * 23) % 12) - 6;
    map[s.name] = {
      x: Math.min(88, Math.max(12, 16 + col * 22 + jitterX * 0.45)),
      y: Math.min(88, Math.max(12, 18 + row * 19 + jitterY * 0.45)),
    };
  });
  return map;
}

export const StackSection: React.FC = () => {
  const openProject = useOrbitStore((s) => s.openProject);
  const [category, setCategory] = useState<'All' | SkillCategory>('Programming');
  const [selectedSkill, setSelectedSkill] = useState<SkillItem | null>(SKILLS[3]); // JavaScript
  const [viewMode, setViewMode] = useState<'constellation' | 'index'>('constellation');

  const filtered = useMemo(
    () => (category === 'All' ? SKILLS : SKILLS.filter((s) => s.category === category)),
    [category]
  );

  const [positions, setPositions] = useState<Record<string, NodePos>>(() =>
    computeInitialPositions(SKILLS)
  );
  const arenaRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef<string | null>(null);

  const handleReset = () => {
    setPositions(computeInitialPositions(SKILLS));
  };

  const handleCategory = (cat: 'All' | SkillCategory) => {
    setCategory(cat);
    const list = cat === 'All' ? SKILLS : SKILLS.filter((s) => s.category === cat);
    setSelectedSkill(list[0] ?? null);
    setPositions((prev) => ({ ...prev, ...computeInitialPositions(list) }));
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const name = draggingRef.current;
    const arena = arenaRef.current;
    if (!name || !arena) return;
    const rect = arena.getBoundingClientRect();
    const px = Math.min(90, Math.max(10, ((e.clientX - rect.left) / rect.width) * 100));
    const py = Math.min(88, Math.max(12, ((e.clientY - rect.top) / rect.height) * 100));
    setPositions((prev) => ({ ...prev, [name]: { x: px, y: py } }));
  };

  const stopDrag = () => {
    draggingRef.current = null;
  };

  return (
    <section aria-label="Skills and technology constellation">
      <SectionHeader
        code="08"
        eyebrow="Interactive Technology System"
        title="Stack & Craft."
        subtitle="Drag nodes across the orbital board to explore relationships with verified builds. Zero arbitrary percentages — every technology is grounded in actual coursework or projects."
      />

      {/* Category Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div className="flex flex-wrap gap-1.5">
          {(['All', ...SKILL_CATEGORIES] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => handleCategory(cat)}
              className={`px-3 py-1.5 font-orbit text-[10px] tracking-[0.16em] uppercase border transition-colors ${
                category === cat
                  ? 'border-[#DFC182] bg-[#C5A059] text-[#340307] font-semibold'
                  : 'border-[#FFF0DC]/16 bg-[#340307]/45 text-[#FFF0DC]/75 hover:border-[#C5A059]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setViewMode((m) => (m === 'constellation' ? 'index' : 'constellation'))}
            className="px-3 py-1.5 border border-[#FFF0DC]/18 font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[#FFF0DC]/80 hover:border-[#C5A059]"
          >
            {viewMode === 'constellation' ? 'Accessible List' : 'Interactive Board'}
          </button>
          {viewMode === 'constellation' && (
            <button
              type="button"
              onClick={handleReset}
              className="px-3 py-1.5 border border-[#C5A059]/38 font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[#DFC182] hover:bg-[#C5A059]/12 inline-flex items-center gap-1.5"
            >
              <RotateCcw className="w-3 h-3" /> Re-hang All
            </button>
          )}
        </div>
      </div>

      {viewMode === 'constellation' ? (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-stretch">
          {/* Interactive Draggable Field */}
          <div
            ref={arenaRef}
            onPointerMove={handlePointerMove}
            onPointerUp={stopDrag}
            onPointerLeave={stopDrag}
            className="xl:col-span-8 relative min-h-[340px] sm:min-h-[380px] yk-panel-gold overflow-hidden select-none touch-none"
          >
            {/* Subtle polar target rings */}
            <svg
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 w-full h-full"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
            >
              <circle cx="50" cy="50" r="24" fill="none" stroke="rgba(197,160,89,0.12)" strokeWidth="0.3" />
              <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(255,240,220,0.07)" strokeWidth="0.25" />
            </svg>

            {filtered.map((skill) => {
              const pos = positions[skill.name] ?? { x: 50, y: 50 };
              const isSelected = selectedSkill?.name === skill.name;
              return (
                <button
                  key={skill.name}
                  type="button"
                  onPointerDown={() => {
                    draggingRef.current = skill.name;
                    setSelectedSkill(skill);
                  }}
                  onFocus={() => setSelectedSkill(skill)}
                  style={{
                    left: `${pos.x}%`,
                    top: `${pos.y}%`,
                    transform: 'translate(-50%, -50%)',
                  }}
                  className={`absolute px-3 py-1.5 border font-mono-tech text-[11px] tracking-[0.06em] cursor-grab active:cursor-grabbing whitespace-nowrap transition-colors ${
                    isSelected
                      ? 'z-20 border-[#DFC182] bg-[#C5A059] text-[#340307] font-semibold shadow-lg'
                      : 'z-10 border-[#FFF0DC]/25 bg-[#340307]/85 text-[#FFF0DC] hover:border-[#C5A059]'
                  }`}
                >
                  {skill.name}
                </button>
              );
            })}
          </div>

          {/* Detail Inspector */}
          <div className="xl:col-span-4 yk-panel p-6 flex flex-col justify-between">
            {selectedSkill ? (
              <div>
                <div className="font-mono-tech text-[10px] tracking-[0.2em] text-[#C5A059] uppercase">
                  {selectedSkill.category}
                </div>
                <h2 className="font-display text-3xl text-[#FFF0DC] mt-1">{selectedSkill.name}</h2>
                <div className="yk-rule my-4" />
                <p className="text-sm leading-relaxed text-[#FFF0DC]/80">{selectedSkill.note}</p>

                {selectedSkill.projects.length > 0 ? (
                  <div className="mt-5">
                    <div className="font-mono-tech text-[10px] tracking-[0.18em] text-[#FFF0DC]/50 uppercase mb-2">
                      Used In Verified Builds
                    </div>
                    <div className="space-y-2">
                      {selectedSkill.projects.map((slug) => {
                        const proj = FLAGSHIP_PROJECTS.find((p) => p.slug === slug);
                        if (!proj) return null;
                        return (
                          <button
                            key={slug}
                            type="button"
                            onClick={() => openProject(slug)}
                            className="w-full px-3 py-2 border border-[#FFF0DC]/14 bg-[#340307]/55 flex items-center justify-between text-xs text-[#DFC182] hover:border-[#C5A059]"
                          >
                            <span>{proj.name}</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ) : (
                  <p className="mt-5 font-mono-tech text-[11px] text-[#FFF0DC]/52">
                    Coursework, tooling, or ongoing learning practice.
                  </p>
                )}
              </div>
            ) : (
              <p className="text-sm text-[#FFF0DC]/65">Select a node to inspect its context.</p>
            )}
          </div>
        </div>
      ) : (
        /* Accessible Structured Matrix View */
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {SKILL_CATEGORIES.map((cat) => (
            <div key={cat} className="yk-panel p-5">
              <h2 className="font-orbit text-xs tracking-[0.2em] text-[#C5A059] uppercase mb-3">
                {cat}
              </h2>
              <div className="flex flex-wrap gap-2">
                {SKILLS.filter((s) => s.category === cat).map((s) => (
                  <span
                    key={s.name}
                    className="px-2.5 py-1 border border-[#FFF0DC]/16 bg-[#340307]/55 text-xs text-[#FFF0DC]/86"
                  >
                    {s.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};
