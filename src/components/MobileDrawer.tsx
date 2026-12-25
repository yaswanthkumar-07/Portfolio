import React from 'react';
import { Briefcase, X } from 'lucide-react';
import { IDENTITY, ORBIT_DESTINATIONS } from '../data/portfolio';
import { useOrbitStore } from '../stores/orbitStore';
import { playOrbitTick } from '../utilities/audio';

export const MobileDrawer: React.FC = () => {
  const open = useOrbitStore((s) => s.mobileDrawerOpen);
  const activeIndex = useOrbitStore((s) => s.activeIndex);
  const soundEnabled = useOrbitStore((s) => s.soundEnabled);
  const setOpen = useOrbitStore((s) => s.setMobileDrawerOpen);
  const navigateToIndex = useOrbitStore((s) => s.navigateToIndex);
  const toggleRecruiterMode = useOrbitStore((s) => s.toggleRecruiterMode);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 lg:hidden flex flex-col justify-end"
      style={{
        backgroundColor: 'rgba(26, 2, 4, 0.82)',
        backdropFilter: 'blur(8px)',
        zIndex: 'var(--z-palette)' as unknown as number,
      }}
      role="dialog"
      aria-modal="true"
      aria-label="All orbital destinations"
      onClick={() => setOpen(false)}
    >
      <div
        className="w-full max-h-[82svh] overflow-y-auto yk-scroll border-t border-[#C5A059]/45 bg-[#43050A] p-5 pb-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#FFF0DC]/12">
          <div>
            <div className="font-mono-tech text-[10px] tracking-[0.2em] text-[#C5A059]">
              {IDENTITY.projectTitle}
            </div>
            <div className="font-display text-xl text-[#FFF0DC]">Ten Destinations</div>
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close navigation menu"
            className="w-10 h-10 flex items-center justify-center border border-[#FFF0DC]/20 text-[#FFF0DC]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          {ORBIT_DESTINATIONS.map((dest) => {
            const active = dest.index === activeIndex;
            return (
              <a
                key={dest.code}
                href={dest.path}
                onClick={(e) => {
                  e.preventDefault();
                  playOrbitTick(soundEnabled);
                  navigateToIndex(dest.index);
                }}
                className={`p-3 border transition-colors ${
                  active
                    ? 'border-[#DFC182] bg-[#C5A059]/18 text-[#FFF0DC]'
                    : 'border-[#FFF0DC]/14 bg-[#340307]/55 text-[#FFF0DC]/80'
                }`}
              >
                <div className="font-mono-tech text-[10px] tracking-[0.18em] text-[#C5A059]">
                  {dest.code} · {dest.angleDeg}°
                </div>
                <div className="font-orbit text-xs font-semibold tracking-[0.16em] mt-1">
                  {dest.label}
                </div>
                <div className="text-[11px] text-[#FFF0DC]/55 mt-0.5 truncate">{dest.shortDesc}</div>
              </a>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => toggleRecruiterMode(true)}
          className="mt-4 w-full yk-btn-primary"
        >
          <Briefcase className="w-3.5 h-3.5" />
          Open Recruiter Brief
        </button>
      </div>
    </div>
  );
};
