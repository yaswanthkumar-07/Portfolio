import React from 'react';

interface SectionHeaderProps {
  code: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  code,
  eyebrow,
  title,
  subtitle,
}) => (
  <header className="mb-8 lg:mb-10">
    <div className="flex items-center gap-3 mb-3">
      <span className="font-orbit text-xs font-semibold tracking-[0.26em] text-[#C5A059]">
        {code}
      </span>
      <span className="h-px w-8 bg-[#C5A059]/60" aria-hidden="true" />
      <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#FFF0DC]/70">
        {eyebrow}
      </span>
    </div>
    <h1
      className="font-display font-medium leading-[1.02] tracking-[-0.02em] text-[#FFF0DC]"
      style={{ fontSize: 'var(--text-h1)' }}
    >
      {title}
    </h1>
    {subtitle && (
      <p className="mt-3 max-w-2xl text-[0.98rem] leading-[1.68] text-[#FFF0DC]/78">
        {subtitle}
      </p>
    )}
    <div className="yk-rule mt-6" aria-hidden="true" />
  </header>
);
