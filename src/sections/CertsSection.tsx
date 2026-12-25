import React, { useState } from 'react';
import { Award, ShieldCheck } from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { CREDENTIAL_ISSUERS, CREDENTIALS } from '../data/portfolio';

export const CertsSection: React.FC = () => {
  const [issuer, setIssuer] = useState<(typeof CREDENTIAL_ISSUERS)[number]>('All');

  const visible =
    issuer === 'All'
      ? CREDENTIALS
      : CREDENTIALS.filter((c) => c.issuer === issuer);

  return (
    <section aria-label="Credential vault">
      <SectionHeader
        code="09"
        eyebrow="Consolidated Credential Vault"
        title="Certs & Tracks."
        subtitle="Over 20 consolidated learning credentials across seven issuers. Course-completion certificates are explicitly distinguished from professional certification examinations; unverified IDs or images are never fabricated."
      />

      {/* Issuer Filters */}
      <div className="flex flex-wrap gap-2 mb-7">
        {CREDENTIAL_ISSUERS.map((name) => (
          <button
            key={name}
            type="button"
            onClick={() => setIssuer(name)}
            className={`px-3 py-1.5 font-orbit text-[10px] tracking-[0.15em] uppercase border transition-colors ${
              issuer === name
                ? 'border-[#DFC182] bg-[#C5A059] text-[#340307] font-semibold'
                : 'border-[#FFF0DC]/16 bg-[#340307]/45 text-[#FFF0DC]/75 hover:border-[#C5A059]'
            }`}
          >
            {name}
          </button>
        ))}
      </div>

      {/* Vault Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {visible.map((cred) => (
          <article key={cred.id} className="yk-panel yk-sweep p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="font-orbit text-xs tracking-[0.18em] text-[#DFC182] uppercase">
                  {cred.issuer}
                </span>
                <span className="inline-flex items-center gap-1 font-mono-tech text-[10px] px-2 py-0.5 border border-[#FFF0DC]/18 text-[#FFF0DC]/70">
                  <ShieldCheck className="w-3 h-3 text-[#C5A059]" />
                  {cred.kind}
                </span>
              </div>

              <h2 className="font-display text-2xl text-[#FFF0DC]">{cred.focus}</h2>
              <p className="text-sm leading-relaxed text-[#FFF0DC]/78 mt-2.5">{cred.summary}</p>

              <ul className="mt-4 pt-4 border-t border-[#FFF0DC]/10 space-y-1.5">
                {cred.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5 text-xs text-[#FFF0DC]/72">
                    <Award className="w-3.5 h-3.5 text-[#C5A059] shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-4 font-mono-tech text-[10px] tracking-[0.14em] text-[#FFF0DC]/46 uppercase">
              Direct verification links shared upon recruiter request
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
