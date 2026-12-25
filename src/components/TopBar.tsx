import React from 'react';
import {
  Briefcase,
  Pause,
  Play,
  Search,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { ORBIT_DESTINATIONS } from '../data/portfolio';
import { useOrbitStore } from '../stores/orbitStore';

export const TopBar: React.FC = () => {
  const activeIndex = useOrbitStore((s) => s.activeIndex);
  const recruiterMode = useOrbitStore((s) => s.recruiterMode);
  const motionPaused = useOrbitStore((s) => s.motionPaused);
  const soundEnabled = useOrbitStore((s) => s.soundEnabled);
  const navigateToIndex = useOrbitStore((s) => s.navigateToIndex);
  const toggleRecruiterMode = useOrbitStore((s) => s.toggleRecruiterMode);
  const setCommandOpen = useOrbitStore((s) => s.setCommandOpen);
  const toggleMotionPaused = useOrbitStore((s) => s.toggleMotionPaused);
  const toggleSound = useOrbitStore((s) => s.toggleSound);

  const dest = ORBIT_DESTINATIONS[activeIndex];

  return (
    <header
      className="fixed top-0 left-0 right-0 flex items-center justify-between px-4 sm:px-6 lg:px-8 border-b border-[#FFF0DC]/10 backdrop-blur-md"
      style={{
        height: 'var(--topbar-h)',
        backgroundColor: 'rgba(67, 5, 10, 0.72)',
        zIndex: 'var(--z-topbar)' as unknown as number,
      }}
    >
      {/* Left Identity */}
      <div className="flex items-center gap-3 min-w-0">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            navigateToIndex(0);
          }}
          className="font-orbit text-xs font-bold tracking-[0.26em] text-[#FFF0DC] hover:text-[#DFC182] transition-colors whitespace-nowrap"
        >
          YK <span className="text-[#C5A059]">/</span> ORBIT
        </a>
        <span className="hidden sm:inline-block h-3.5 w-px bg-[#FFF0DC]/20" aria-hidden="true" />
        <span className="hidden sm:inline-block font-mono-tech text-[11px] tracking-[0.18em] text-[#C5A059] truncate">
          {recruiterMode ? 'RECRUITER BRIEF' : `${dest.code} · ${dest.label}`}
        </span>
      </div>

      {/* Right Utility Controls */}
      <div className="flex items-center gap-1.5 sm:gap-2">
        <button
          type="button"
          onClick={() => setCommandOpen(true)}
          aria-label="Open command palette (Ctrl+K)"
          className="h-9 px-2.5 sm:px-3 inline-flex items-center gap-2 border border-[#FFF0DC]/18 bg-[#340307]/55 text-[#FFF0DC]/85 hover:border-[#C5A059] hover:text-[#DFC182] transition-colors text-[11px] font-mono-tech tracking-[0.1em]"
        >
          <Search className="w-3.5 h-3.5" />
          <span className="hidden md:inline">Jump</span>
          <kbd className="hidden sm:inline text-[10px] text-[#C5A059]/90 border border-[#C5A059]/30 px-1 py-0.2">
            ⌘K
          </kbd>
        </button>

        <button
          type="button"
          onClick={() => toggleRecruiterMode()}
          aria-pressed={recruiterMode}
          className={`h-9 px-2.5 sm:px-3 inline-flex items-center gap-1.5 border text-[11px] font-orbit tracking-[0.13em] uppercase transition-colors whitespace-nowrap ${
            recruiterMode
              ? 'border-[#DFC182] bg-[#C5A059] text-[#340307] font-semibold'
              : 'border-[#C5A059]/45 bg-[#5C080E]/70 text-[#FFF0DC] hover:border-[#DFC182] hover:text-[#DFC182]'
          }`}
        >
          {recruiterMode ? <X className="w-3.5 h-3.5" /> : <Briefcase className="w-3.5 h-3.5" />}
          <span className="hidden sm:inline">{recruiterMode ? 'Exit Brief' : 'Recruiter'}</span>
        </button>

        <button
          type="button"
          onClick={toggleMotionPaused}
          aria-label={motionPaused ? 'Resume continuous animations' : 'Pause continuous animations'}
          aria-pressed={motionPaused}
          title={motionPaused ? 'Resume Motion' : 'Pause Motion'}
          className="h-9 w-9 inline-flex items-center justify-center border border-[#FFF0DC]/16 bg-[#340307]/50 text-[#FFF0DC]/80 hover:border-[#C5A059] hover:text-[#DFC182] transition-colors"
        >
          {motionPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
        </button>

        <button
          type="button"
          onClick={toggleSound}
          aria-label={soundEnabled ? 'Mute interface audio feedback' : 'Enable subtle audio feedback'}
          aria-pressed={soundEnabled}
          title={soundEnabled ? 'Sound On' : 'Sound Off'}
          className="h-9 w-9 inline-flex items-center justify-center border border-[#FFF0DC]/16 bg-[#340307]/50 text-[#FFF0DC]/80 hover:border-[#C5A059] hover:text-[#DFC182] transition-colors"
        >
          {soundEnabled ? <Volume2 className="w-3.5 h-3.5 text-[#DFC182]" /> : <VolumeX className="w-3.5 h-3.5" />}
        </button>
      </div>
    </header>
  );
};
