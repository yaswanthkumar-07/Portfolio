import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Briefcase,
  Copy,
  Pause,
  Play,
  Search,
  Volume2,
  X,
} from 'lucide-react';
import {
  FLAGSHIP_PROJECTS,
  IDENTITY,
  ORBIT_DESTINATIONS,
} from '../data/portfolio';
import { useOrbitStore } from '../stores/orbitStore';
import { playConfirmChime, playOrbitTick } from '../utilities/audio';

interface PaletteAction {
  id: string;
  group: 'Orbit' | 'Builds' | 'System';
  label: string;
  sub: string;
  run: () => void;
}

export const CommandPalette: React.FC = () => {
  const commandOpen = useOrbitStore((s) => s.commandOpen);
  const soundEnabled = useOrbitStore((s) => s.soundEnabled);
  const motionPaused = useOrbitStore((s) => s.motionPaused);
  const setCommandOpen = useOrbitStore((s) => s.setCommandOpen);
  const navigateToIndex = useOrbitStore((s) => s.navigateToIndex);
  const openProject = useOrbitStore((s) => s.openProject);
  const toggleRecruiterMode = useOrbitStore((s) => s.toggleRecruiterMode);
  const toggleMotionPaused = useOrbitStore((s) => s.toggleMotionPaused);
  const toggleSound = useOrbitStore((s) => s.toggleSound);
  const showToast = useOrbitStore((s) => s.showToast);

  const [query, setQuery] = useState('');
  const [selectedIdx, setSelectedIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const actions = useMemo<PaletteAction[]>(() => {
    const orbitItems: PaletteAction[] = ORBIT_DESTINATIONS.map((d) => ({
      id: `dest-${d.code}`,
      group: 'Orbit',
      label: `${d.code} · ${d.label}`,
      sub: `${d.shortDesc} (${d.path})`,
      run: () => {
        playOrbitTick(soundEnabled);
        navigateToIndex(d.index);
        setCommandOpen(false);
      },
    }));

    const buildItems: PaletteAction[] = FLAGSHIP_PROJECTS.map((p) => ({
      id: `proj-${p.slug}`,
      group: 'Builds',
      label: p.name,
      sub: `${p.subtitle} — ${p.category}`,
      run: () => {
        playOrbitTick(soundEnabled);
        openProject(p.slug);
        setCommandOpen(false);
      },
    }));

    const sysItems: PaletteAction[] = [
      {
        id: 'sys-recruiter',
        group: 'System',
        label: 'Toggle Recruiter Brief Mode',
        sub: 'Fast single-page summary for hiring managers',
        run: () => {
          toggleRecruiterMode();
        },
      },
      {
        id: 'sys-email',
        group: 'System',
        label: 'Copy Email Address',
        sub: IDENTITY.email,
        run: () => {
          navigator.clipboard?.writeText(IDENTITY.email).catch(() => {});
          playConfirmChime(soundEnabled);
          showToast(`Copied ${IDENTITY.email}`);
          setCommandOpen(false);
        },
      },
      {
        id: 'sys-motion',
        group: 'System',
        label: motionPaused ? 'Resume Animations' : 'Pause Animations',
        sub: 'Toggle ambient motion and typewriter cycle',
        run: () => {
          toggleMotionPaused();
          setCommandOpen(false);
        },
      },
      {
        id: 'sys-sound',
        group: 'System',
        label: soundEnabled ? 'Mute Audio Feedback' : 'Enable Audio Feedback',
        sub: 'Subtle mechanical orbit click & chime',
        run: () => {
          toggleSound();
          setCommandOpen(false);
        },
      },
    ];

    return [...orbitItems, ...buildItems, ...sysItems];
  }, [
    soundEnabled,
    motionPaused,
    navigateToIndex,
    openProject,
    toggleRecruiterMode,
    toggleMotionPaused,
    toggleSound,
    setCommandOpen,
    showToast,
  ]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.sub.toLowerCase().includes(q) ||
        a.group.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    if (commandOpen) {
      setQuery('');
      setSelectedIdx(0);
      window.setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [commandOpen]);

  useEffect(() => {
    setSelectedIdx(0);
  }, [query]);

  if (!commandOpen) return null;

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      setCommandOpen(false);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIdx((i) => Math.min(i + 1, Math.max(filtered.length - 1, 0)));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIdx((i) => Math.max(i - 1, 0));
    } else if (e.key === 'Enter' && filtered[selectedIdx]) {
      e.preventDefault();
      filtered[selectedIdx].run();
    }
  };

  return (
    <div
      className="fixed inset-0 flex items-start justify-center px-4 pt-[12svh]"
      style={{
        backgroundColor: 'rgba(26, 2, 4, 0.78)',
        backdropFilter: 'blur(8px)',
        zIndex: 'var(--z-palette)' as unknown as number,
      }}
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      onClick={() => setCommandOpen(false)}
      onKeyDown={handleKeyDown}
    >
      <div
        className="w-full max-w-xl yk-panel-gold overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[#C5A059]/25 bg-[#340307]/70">
          <Search className="w-4 h-4 text-[#C5A059] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to destination, project, or action..."
            className="w-full bg-transparent text-[#FFF0DC] placeholder-[#FFF0DC]/40 text-sm outline-none font-sans"
          />
          <button
            type="button"
            onClick={() => setCommandOpen(false)}
            aria-label="Close command palette"
            className="p-1 text-[#FFF0DC]/65 hover:text-[#DFC182]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[55svh] overflow-y-auto yk-scroll py-2">
          {filtered.length === 0 ? (
            <div className="px-5 py-8 text-center text-sm text-[#FFF0DC]/60">
              No matching orbital destinations or builds for “{query}”.
            </div>
          ) : (
            filtered.map((item, idx) => {
              const active = idx === selectedIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setSelectedIdx(idx)}
                  onClick={item.run}
                  className={`w-full px-4 py-2.5 flex items-center justify-between gap-3 text-left transition-colors ${
                    active ? 'bg-[#C5A059]/18 text-[#FFF0DC]' : 'text-[#FFF0DC]/80'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#C5A059]">
                        {item.group}
                      </span>
                      <span className="text-sm font-medium truncate">{item.label}</span>
                    </div>
                    <div className="text-xs text-[#FFF0DC]/55 truncate mt-0.5">{item.sub}</div>
                  </div>
                  <div className="shrink-0 text-[#C5A059]">
                    {item.id === 'sys-email' ? (
                      <Copy className="w-3.5 h-3.5" />
                    ) : item.id === 'sys-recruiter' ? (
                      <Briefcase className="w-3.5 h-3.5" />
                    ) : item.id === 'sys-motion' ? (
                      motionPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />
                    ) : item.id === 'sys-sound' ? (
                      <Volume2 className="w-3.5 h-3.5" />
                    ) : (
                      <ArrowRight className="w-3.5 h-3.5" />
                    )}
                  </div>
                </button>
              );
            })
          )}
        </div>

        <div className="px-4 py-2 border-t border-[#FFF0DC]/10 bg-[#340307]/60 flex items-center justify-between text-[10px] font-mono-tech text-[#FFF0DC]/50 tracking-[0.12em]">
          <span>↑↓ NAVIGATE · ENTER SELECT</span>
          <span>ESC CLOSE</span>
        </div>
      </div>
    </div>
  );
};
