import React from 'react';
import {
  ArrowUpRight,
  Copy,
  Github,
  Linkedin,
  Mail,
  X,
} from 'lucide-react';
import {
  ACHIEVEMENTS,
  CREDENTIALS,
  EXPERIENCES,
  FLAGSHIP_PROJECTS,
  IDENTITY,
  SKILL_CATEGORIES,
  SKILLS,
} from '../data/portfolio';
import { useOrbitStore } from '../stores/orbitStore';
import { playConfirmChime } from '../utilities/audio';

/**
 * Fast, scannable Recruiter Brief Mode.
 * Gives hiring managers immediate access to every verified fact without requiring orbital exploration.
 */
export const RecruiterModeView: React.FC = () => {
  const toggleRecruiterMode = useOrbitStore((s) => s.toggleRecruiterMode);
  const openProject = useOrbitStore((s) => s.openProject);
  const soundEnabled = useOrbitStore((s) => s.soundEnabled);
  const showToast = useOrbitStore((s) => s.showToast);

  const copyEmail = () => {
    navigator.clipboard?.writeText(IDENTITY.email).catch(() => {});
    playConfirmChime(soundEnabled);
    showToast(`Copied ${IDENTITY.email}`);
  };

  return (
    <section
      aria-label="Recruiter brief"
      className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-10 pt-24 pb-24"
    >
      <div className="yk-panel-gold p-6 sm:p-10">
        {/* Header */}
        <div className="flex flex-wrap items-start justify-between gap-4 pb-6 border-b border-[#C5A059]/30">
          <div>
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#C5A059]">
              Recruiter Brief · Fast Access
            </p>
            <h1 className="font-display text-4xl sm:text-5xl text-[#FFF0DC] mt-1">
              {IDENTITY.displayName}
            </h1>
            <p className="text-sm sm:text-base text-[#FFF0DC]/80 mt-2 max-w-2xl">
              {IDENTITY.headline} · {IDENTITY.location}
            </p>
            <p className="font-mono-tech text-xs text-[#DFC182] mt-2">
              Status: {IDENTITY.status}
            </p>
          </div>
          <button
            type="button"
            onClick={() => toggleRecruiterMode(false)}
            className="yk-btn-ghost"
          >
            <X className="w-3.5 h-3.5" />
            Return to Orbit
          </button>
        </div>

        {/* Action Links */}
        <div className="flex flex-wrap gap-2.5 py-5 border-b border-[#FFF0DC]/12">
          <a href={`mailto:${IDENTITY.email}`} className="yk-btn-primary">
            <Mail className="w-3.5 h-3.5" />
            {IDENTITY.email}
          </a>
          <button type="button" onClick={copyEmail} className="yk-btn-ghost">
            <Copy className="w-3.5 h-3.5" />
            Copy Email
          </button>
          <a href={IDENTITY.github} target="_blank" rel="noreferrer" className="yk-btn-ghost">
            <Github className="w-3.5 h-3.5" />
            GitHub
          </a>
          <a href={IDENTITY.linkedin} target="_blank" rel="noreferrer" className="yk-btn-ghost">
            <Linkedin className="w-3.5 h-3.5" />
            LinkedIn
          </a>
        </div>

        {/* Grid Summary */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 py-8 border-b border-[#FFF0DC]/12">
          <div>
            <h2 className="font-orbit text-xs tracking-[0.22em] text-[#C5A059] uppercase mb-3">
              Summary
            </h2>
            <p className="text-sm leading-relaxed text-[#FFF0DC]/82">{IDENTITY.bio}</p>
            <p className="text-sm leading-relaxed text-[#FFF0DC]/75 mt-3">
              {IDENTITY.careerAmbition}
            </p>
          </div>
          <div>
            <h2 className="font-orbit text-xs tracking-[0.22em] text-[#C5A059] uppercase mb-3">
              Education
            </h2>
            <div className="p-4 border border-[#FFF0DC]/14 bg-[#340307]/50">
              <div className="font-display text-xl text-[#FFF0DC]">
                {IDENTITY.education.degree}
              </div>
              <div className="text-sm text-[#DFC182] mt-0.5">
                Minor: {IDENTITY.education.minor}
              </div>
              <div className="text-sm text-[#FFF0DC]/78 mt-2">
                {IDENTITY.education.institution} ({IDENTITY.education.affiliation})
              </div>
              <div className="font-mono-tech text-xs text-[#FFF0DC]/65 mt-2">
                {IDENTITY.education.period} · CGPA: {IDENTITY.education.cgpa} · Graduation: {IDENTITY.education.graduationYear}
              </div>
            </div>
          </div>
        </div>

        {/* Projects */}
        <div className="py-8 border-b border-[#FFF0DC]/12">
          <h2 className="font-orbit text-xs tracking-[0.22em] text-[#C5A059] uppercase mb-4">
            Flagship Projects ({FLAGSHIP_PROJECTS.length})
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {FLAGSHIP_PROJECTS.map((p) => (
              <div key={p.slug} className="p-4 border border-[#FFF0DC]/14 bg-[#340307]/45">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="font-mono-tech text-[10px] text-[#C5A059]">
                      {p.index} · {p.category}
                    </div>
                    <h3 className="font-display text-xl text-[#FFF0DC]">{p.name}</h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => openProject(p.slug)}
                    className="font-mono-tech text-[11px] text-[#DFC182] hover:underline whitespace-nowrap"
                  >
                    Case Study →
                  </button>
                </div>
                <p className="text-xs text-[#FFF0DC]/75 mt-1.5 leading-relaxed">{p.subtitle}</p>
                <p className="font-mono-tech text-[10px] text-[#FFF0DC]/58 mt-2.5">
                  {p.tech.join(' · ')}
                </p>
                <div className="flex gap-3 mt-3 text-[11px] font-mono-tech">
                  <a href={p.github} target="_blank" rel="noreferrer" className="text-[#C5A059] hover:text-[#FFF0DC] inline-flex items-center gap-1">
                    GitHub <ArrowUpRight className="w-3 h-3" />
                  </a>
                  {p.liveUrl && (
                    <a href={p.liveUrl} target="_blank" rel="noreferrer" className="text-[#FFF0DC]/80 hover:text-[#DFC182] inline-flex items-center gap-1">
                      Live Demo <ArrowUpRight className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Experience & Achievements */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 py-8 border-b border-[#FFF0DC]/12">
          <div>
            <h2 className="font-orbit text-xs tracking-[0.22em] text-[#C5A059] uppercase mb-4">
              Experience
            </h2>
            <div className="space-y-4">
              {EXPERIENCES.map((exp) => (
                <div key={exp.id} className="border-l border-[#C5A059]/45 pl-4">
                  <div className="font-mono-tech text-[10px] text-[#C5A059]">
                    {exp.status} · {exp.period}
                  </div>
                  <div className="font-medium text-[#FFF0DC] text-sm mt-0.5">{exp.role}</div>
                  <div className="text-xs text-[#FFF0DC]/65">{exp.organization}</div>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h2 className="font-orbit text-xs tracking-[0.22em] text-[#C5A059] uppercase mb-4">
              Achievements
            </h2>
            <div className="space-y-3">
              {ACHIEVEMENTS.map((a) => (
                <div key={a.id} className="border-l border-[#C5A059]/45 pl-4">
                  <div className="font-mono-tech text-[10px] text-[#DFC182]">{a.badge}</div>
                  <div className="text-sm font-medium text-[#FFF0DC]">{a.title}</div>
                  <div className="text-xs text-[#FFF0DC]/65">{a.context}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Skills & Credentials */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8">
          <div>
            <h2 className="font-orbit text-xs tracking-[0.22em] text-[#C5A059] uppercase mb-3">
              Technical Stack
            </h2>
            <div className="space-y-2.5 text-xs">
              {SKILL_CATEGORIES.map((cat) => (
                <div key={cat}>
                  <span className="font-mono-tech text-[#C5A059] uppercase mr-2">{cat}:</span>
                  <span className="text-[#FFF0DC]/80">
                    {SKILLS.filter((s) => s.category === cat).map((s) => s.name).join(', ')}
                  </span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h2 className="font-orbit text-xs tracking-[0.22em] text-[#C5A059] uppercase mb-3">
              Credentials (20+ Consolidated)
            </h2>
            <p className="text-xs text-[#FFF0DC]/75 leading-relaxed">
              Learning credentials from {CREDENTIALS.map((c) => c.issuer).join(', ')}. Course completions are strictly distinguished from professional certification exams.
            </p>
            <p className="text-xs text-[#FFF0DC]/55 mt-3">
              Resume PDF: Available upon direct email request at {IDENTITY.email}.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
