import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Award,
  Github,
  Info,
} from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { EngineeringXRay } from '../components/EngineeringXRay';
import {
  EXPLORATORY_PROJECTS,
  FLAGSHIP_PROJECTS,
  ProjectItem,
} from '../data/portfolio';
import { useOrbitStore } from '../stores/orbitStore';

const CATEGORIES = ['All', 'Full Stack', 'Backend', 'Frontend', 'Hackathon'] as const;

const ProjectCaseStudy: React.FC<{ project: ProjectItem; onBack: () => void }> = ({
  project,
  onBack,
}) => (
  <article aria-label={`${project.name} case study`}>
    <button
      type="button"
      onClick={onBack}
      className="inline-flex items-center gap-2 font-mono-tech text-xs tracking-[0.16em] uppercase text-[#C5A059] hover:text-[#DFC182] mb-6"
    >
      <ArrowLeft className="w-3.5 h-3.5" />
      Back to All Builds
    </button>

    <div className="flex flex-wrap items-center gap-3 mb-2">
      <span className="font-orbit text-xs font-semibold tracking-[0.22em] text-[#C5A059]">
        BUILD {project.index}
      </span>
      <span className="font-mono-tech text-[10px] tracking-[0.16em] uppercase px-2 py-0.5 border border-[#FFF0DC]/20 text-[#FFF0DC]/80">
        {project.category}
      </span>
      <span className="font-mono-tech text-[10px] tracking-[0.16em] uppercase px-2 py-0.5 border border-[#C5A059]/45 text-[#DFC182]">
        {project.status}
      </span>
    </div>

    <h1
      className="font-display font-medium leading-[1.02] text-[#FFF0DC]"
      style={{ fontSize: 'var(--text-h1)' }}
    >
      {project.name}
    </h1>
    <p className="mt-2 text-lg text-[#DFC182] font-display italic">{project.subtitle}</p>

    <div className="mt-5 flex flex-wrap gap-3">
      <a href={project.github} target="_blank" rel="noreferrer" className="yk-btn-primary">
        <Github className="w-3.5 h-3.5" />
        Source Repository
      </a>
      {project.liveUrl && (
        <a href={project.liveUrl} target="_blank" rel="noreferrer" className="yk-btn-ghost">
          Live Deployment
          <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
      )}
    </div>

    {project.disclaimer && (
      <div className="mt-6 flex items-start gap-3 p-4 border-l-2 border-[#C5A059] bg-[#340307]/65 text-xs sm:text-sm text-[#FFF0DC]/80">
        <Info className="w-4 h-4 text-[#DFC182] shrink-0 mt-0.5" />
        <span>{project.disclaimer}</span>
      </div>
    )}

    <div className="yk-rule my-8" />

    {/* Interactive Engineering X-Ray Architecture */}
    <EngineeringXRay project={project} />

    {/* Deep Case Study Details */}
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
      <div className="yk-panel p-6">
        <h2 className="font-orbit text-[11px] tracking-[0.22em] text-[#C5A059] uppercase mb-3">
          Problem Statement
        </h2>
        <p className="text-sm leading-relaxed text-[#FFF0DC]/82">{project.problem}</p>
      </div>
      <div className="yk-panel p-6">
        <h2 className="font-orbit text-[11px] tracking-[0.22em] text-[#C5A059] uppercase mb-3">
          Proposed Solution
        </h2>
        <p className="text-sm leading-relaxed text-[#FFF0DC]/82">{project.solution}</p>
      </div>
      <div className="yk-panel p-6">
        <h2 className="font-orbit text-[11px] tracking-[0.22em] text-[#C5A059] uppercase mb-3">
          Key Features
        </h2>
        <ul className="space-y-2 text-sm text-[#FFF0DC]/82">
          {project.features.map((f) => (
            <li key={f} className="flex items-start gap-2.5">
              <span className="w-1.5 h-1.5 bg-[#C5A059] mt-2 shrink-0" />
              <span>{f}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="yk-panel p-6">
        <h2 className="font-orbit text-[11px] tracking-[0.22em] text-[#C5A059] uppercase mb-3">
          Challenges & Outcomes
        </h2>
        <ul className="space-y-2 text-sm text-[#FFF0DC]/82">
          {project.challenges.map((c) => (
            <li key={c} className="flex items-start gap-2.5">
              <span className="w-1.5 h-1.5 bg-[#DFC182] mt-2 shrink-0" />
              <span>{c}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>

    <div className="yk-panel p-6 mt-6">
      <h2 className="font-orbit text-[11px] tracking-[0.22em] text-[#C5A059] uppercase mb-2">
        Personal Contribution & Stack
      </h2>
      <p className="text-sm leading-relaxed text-[#FFF0DC]/82 mb-4">{project.contribution}</p>
      <div className="flex flex-wrap gap-2">
        {project.tech.map((t) => (
          <span
            key={t}
            className="px-2.5 py-1 border border-[#FFF0DC]/16 bg-[#340307]/55 font-mono-tech text-[11px] text-[#DFC182]"
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  </article>
);

export const BuildsSection: React.FC = () => {
  const projectSlug = useOrbitStore((s) => s.projectSlug);
  const openProject = useOrbitStore((s) => s.openProject);
  const closeProject = useOrbitStore((s) => s.closeProject);
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>('All');

  if (projectSlug) {
    const project = FLAGSHIP_PROJECTS.find((p) => p.slug === projectSlug);
    if (project) {
      return <ProjectCaseStudy project={project} onBack={closeProject} />;
    }
  }

  const visible =
    filter === 'All'
      ? FLAGSHIP_PROJECTS
      : FLAGSHIP_PROJECTS.filter((p) => p.category === filter);

  return (
    <section aria-label="Project universe">
      <SectionHeader
        code="05"
        eyebrow="Flagship Project Universe"
        title="Builds & Systems."
        subtitle="Seven verified builds with problem statements, honest status notes, repository links, and interactive Engineering X-Ray architecture diagrams."
      />

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2 mb-7">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setFilter(cat)}
            className={`px-3.5 py-1.5 font-orbit text-[10px] tracking-[0.18em] uppercase border transition-colors ${
              filter === cat
                ? 'border-[#DFC182] bg-[#C5A059] text-[#340307] font-semibold'
                : 'border-[#FFF0DC]/18 bg-[#340307]/45 text-[#FFF0DC]/75 hover:border-[#C5A059]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Editorial Project Plates (intentionally varied — no generic rounded card soup) */}
      <div className="space-y-5">
        {visible.map((project) => (
          <article
            key={project.slug}
            className="yk-panel yk-sweep p-6 sm:p-7 hover:border-[#C5A059]/60 transition-colors"
          >
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="max-w-2xl">
                <div className="flex flex-wrap items-center gap-2.5 font-mono-tech text-[10px] tracking-[0.2em] uppercase">
                  <span className="text-[#C5A059]">{project.index}</span>
                  <span className="text-[#FFF0DC]/35">/</span>
                  <span className="text-[#FFF0DC]/70">{project.category}</span>
                  {project.award && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 border border-[#DFC182]/60 text-[#DFC182] bg-[#C5A059]/12">
                      <Award className="w-3 h-3" /> {project.award}
                    </span>
                  )}
                </div>

                <h2 className="font-display text-3xl sm:text-[2.15rem] text-[#FFF0DC] mt-2 leading-tight">
                  <a
                    href={`/projects/${project.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      openProject(project.slug);
                    }}
                    className="hover:text-[#DFC182] transition-colors"
                  >
                    {project.name}
                  </a>
                </h2>
                <p className="text-sm text-[#DFC182]/90 mt-1">{project.subtitle}</p>
                <p className="text-sm leading-relaxed text-[#FFF0DC]/78 mt-3">{project.overview}</p>
              </div>

              <div className="flex flex-col sm:items-end gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => openProject(project.slug)}
                  className="yk-btn-primary py-2.5 px-4"
                >
                  Open X-Ray
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
                <div className="flex gap-4 font-mono-tech text-[11px] pt-1">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#FFF0DC]/70 hover:text-[#DFC182] inline-flex items-center gap-1"
                  >
                    <Github className="w-3.5 h-3.5 text-[#C5A059]" /> Repo
                  </a>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[#FFF0DC]/70 hover:text-[#DFC182] inline-flex items-center gap-1"
                    >
                      Live <ArrowUpRight className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-[#FFF0DC]/10 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1.5">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="font-mono-tech text-[10px] tracking-[0.06em] px-2 py-0.5 bg-[#340307]/55 text-[#FFF0DC]/72 border border-[#FFF0DC]/10"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <span className="font-mono-tech text-[10px] text-[#FFF0DC]/50 uppercase tracking-[0.14em]">
                {project.status}
              </span>
            </div>
          </article>
        ))}
      </div>

      {/* Honest Exploratory Repositories Note */}
      <div className="mt-10 pt-6 border-t border-[#FFF0DC]/12">
        <h3 className="font-orbit text-[11px] tracking-[0.22em] text-[#C5A059] uppercase mb-3">
          Additional Exploratory Repositories
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {EXPLORATORY_PROJECTS.map((item) => (
            <div key={item.name} className="p-4 border border-[#FFF0DC]/12 bg-[#340307]/40">
              <div className="flex items-center justify-between gap-2">
                <span className="font-display text-lg text-[#FFF0DC]">{item.name}</span>
                <span className="font-mono-tech text-[10px] text-[#C5A059]">{item.status}</span>
              </div>
              <p className="text-xs text-[#FFF0DC]/60 mt-1.5">{item.note}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
