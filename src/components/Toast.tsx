import React from 'react';
import { Check } from 'lucide-react';
import { useOrbitStore } from '../stores/orbitStore';

export const Toast: React.FC = () => {
  const toast = useOrbitStore((s) => s.toast);
  if (!toast) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-28 lg:bottom-8 right-5 flex items-center gap-2.5 px-4 py-2.5 border border-[#DFC182]/60 bg-[#340307]/95 text-[#FFF0DC] shadow-lg"
      style={{ zIndex: 'var(--z-toast)' as unknown as number }}
    >
      <Check className="w-3.5 h-3.5 text-[#DFC182]" />
      <span className="font-mono-tech text-xs tracking-[0.08em]">{toast}</span>
    </div>
  );
};
