import React, { useState } from 'react';
import {
  ArrowUpRight,
  ChevronDown,
  ChevronRight,
  FolderGit2,
  Github,
} from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { IDENTITY, REPO_INDEX } from '../data/portfolio';
import { useOrbitStore } from '../stores/orbitStore';

export const SourceSection: React.FC = () => {
  const openProject = useOrbitStore((s) => s.openProject);
  const [selectedSlug, setSelectedSlug] = useState(REPO_INDEX[0].slug);
  const activeRepo = REPO_INDEX.find((r) => r.slug === selectedSlug) ?? REPO_INDEX[0];

  return (
    <section aria-label="Source code repositories">
      <SectionHeader
        code="06"
        eyebrow="Repository Exhibition"
        title="Source & Code."
        subtitle="Direct index of featured GitHub repositories under @yaswanthkumar-07. Live star, fork, and commit counts are intentionally omitted rather than fabricated."
      />

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        {/* Interactive Directory Tree */}
        <div className="xl:col-span-5 yk-panel overflow-hidden">
          <div className="px-4 py-3 border-b border-[#FFF0DC]/12 bg-[#340307]/75 flex items-center justify-between">
            <span className="font-mono-tech text-[11px] tracking-[0.16em] text-[#C5A059] uppercase">
              ~/yaswanthkumar-07
            </span>
            <a
              href={IDENTITY.github}
              target="_blank"
              rel="noreferrer"
              className="text-[11px] font-mono-tech text-[#FFF0DC]/70 hover:text-[#DFC182] inline-flex items-center gap-1"
            >
              <Github className="w-3.5 h-3.5" /> Profile
            </a>
          </div>

          <div className="divide-y divide-[#FFF0DC]/8">
            {REPO_INDEX.map((repo) => {
              const isOpen = repo.slug === activeRepo.slug;
              return (
                <div key={repo.slug}>
                  <button
                    type="button"
                    onClick={() => setSelectedSlug(repo.slug)}
                    className={`w-full px-4 py-3 flex items-center justify-between gap-2 text-left transition-colors ${
                      isOpen ? 'bg-[#C5A059]/14 text-[#FFF0DC]' : 'text-[#FFF0DC]/76 hover:bg-[#340307]/45'
                    }`}
                  >
                    <span className="flex items-center gap-2 min-w-0">
                      {isOpen ? (
                        <ChevronDown className="w-3.5 h-3.5 text-[#DFC182] shrink-0" />
                      ) : (
                        <ChevronRight className="w-3.5 h-3.5 text-[#FFF0DC]/45 shrink-0" />
                      )}
                      <FolderGit2 className="w-3.5 h-3.5 text-[#C5A059] shrink-0" />
                      <span className="font-mono-tech text-xs truncate">{repo.repoName}</span>
                    </span>
                    <span className="font-mono-tech text-[10px] text-[#FFF0DC]/48 shrink-0">
                      {repo.category}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="pl-11 pr-4 pb-3 pt-1 bg-[#340307]/35 space-y-1">
                      {repo.files.map((f) => (
                        <div key={f} className="font-mono-tech text-[11px] text-[#FFF0DC]/60">
                          ├── {f}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Syntax-Styled Repository Manifest Inspector */}
        <div className="xl:col-span-7 yk-panel-gold flex flex-col overflow-hidden">
          <div className="px-5 py-3 border-b border-[#C5A059]/25 bg-[#340307]/80 flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono-tech text-xs text-[#DFC182]">
              manifest://{activeRepo.repoName}.json
            </span>
            <span className="font-mono-tech text-[10px] tracking-[0.16em] text-[#FFF0DC]/50 uppercase">
              Public GitHub Repo
            </span>
          </div>

          <pre className="p-5 sm:p-6 text-xs sm:text-[13px] leading-[1.75] font-mono-tech text-[#FFF0DC]/86 overflow-x-auto yk-scroll flex-1">
            <code>
              {`{
  `}
              <span className="text-[#C5A059]">"name"</span>: <span className="text-[#DFC182]">"{activeRepo.displayName}"</span>,
              {`
  `}
              <span className="text-[#C5A059]">"repository"</span>: <span className="text-[#FFF0DC]">"{activeRepo.repoName}"</span>,
              {`
  `}
              <span className="text-[#C5A059]">"category"</span>: <span className="text-[#DFC182]">"{activeRepo.category}"</span>,
              {`
  `}
              <span className="text-[#C5A059]">"summary"</span>: <span className="text-[#FFF0DC]/85">"{activeRepo.summary}"</span>,
              {`
  `}
              <span className="text-[#C5A059]">"coreStack"</span>: [
              {activeRepo.primaryStack.map((s) => `"${s}"`).join(', ')}],
              {`
  `}
              <span className="text-[#C5A059]">"github"</span>: <span className="text-[#DFC182]">"{activeRepo.github}"</span>
              {activeRepo.liveUrl
                ? `,
  `
                : ''}
              {activeRepo.liveUrl && (
                <>
                  <span className="text-[#C5A059]">"live"</span>: <span className="text-[#DFC182]">"{activeRepo.liveUrl}"</span>
                </>
              )}
              {`
}`}
            </code>
          </pre>

          <div className="px-5 py-4 border-t border-[#FFF0DC]/12 bg-[#340307]/55 flex flex-wrap gap-3">
            <a href={activeRepo.github} target="_blank" rel="noreferrer" className="yk-btn-primary py-2.5 px-4">
              <Github className="w-3.5 h-3.5" />
              Open on GitHub
            </a>
            <button
              type="button"
              onClick={() => openProject(activeRepo.slug)}
              className="yk-btn-ghost py-2.5 px-4"
            >
              Architecture X-Ray
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
