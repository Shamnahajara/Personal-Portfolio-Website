import { useState } from 'react';
import { ARCHITECTURE_DOMAINS, WORKING_PRINCIPLES } from '../data/portfolio';

export function EngineeringDepth() {
  const [activeId, setActiveId] = useState(ARCHITECTURE_DOMAINS[0].id);

  const activeDomain =
    ARCHITECTURE_DOMAINS.find((d) => d.id === activeId) ?? ARCHITECTURE_DOMAINS[0];

  return (
    <section id="architecture" className="dark-surface w-full py-16 lg:py-24 bg-[#161513]">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="section-label-dark mb-2">Architecture</p>
          <h2 className="section-title text-[#EFE9DE] mb-3">
            Backend systems &amp; production practices
          </h2>
          <p className="font-body text-sm sm:text-base text-[#B5ADA2] leading-relaxed">
            Select a domain to inspect the patterns, safeguards, and stack I own in production.
          </p>
        </div>

        <div className="grid lg:grid-cols-[0.85fr_1.15fr] gap-6 items-stretch mb-16">
          <div
            className="flex flex-col justify-between gap-2"
            role="tablist"
            aria-label="Backend architecture capabilities"
          >
            {ARCHITECTURE_DOMAINS.map((domain) => {
              const isSelected = domain.id === activeDomain.id;
              return (
                <button
                  key={domain.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`panel-${domain.id}`}
                  id={`tab-${domain.id}`}
                  onClick={() => setActiveId(domain.id)}
                  className="flex-1 w-full text-left px-5 py-4 rounded-xl border transition-[background-color,border-color] duration-150 cursor-pointer flex items-center justify-between gap-4"
                  style={{
                    background: isSelected ? '#292622' : '#1F1D1A',
                    borderColor: isSelected ? 'rgba(232, 184, 56, 0.5)' : 'rgba(239, 233, 222, 0.08)',
                  }}
                >
                  <div className="min-w-0">
                    <div className="flex items-baseline gap-3 mb-0.5">
                      <span className="font-mono-ui text-xs text-[#E8B838] shrink-0">
                        {domain.num}
                      </span>
                      <h3 className="font-display font-medium text-base text-[#EFE9DE]">
                        {domain.title}
                      </h3>
                    </div>
                    <p className="font-body text-xs text-[#938C82] pl-7 truncate">
                      {domain.subtitle}
                    </p>
                  </div>
                  <span
                    className="w-2 h-2 rounded-full shrink-0 transition-opacity duration-150"
                    style={{
                      background: '#E8B838',
                      opacity: isSelected ? 1 : 0.14,
                    }}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          <div
            id={`panel-${activeDomain.id}`}
            role="tabpanel"
            aria-labelledby={`tab-${activeDomain.id}`}
            className="p-6 sm:p-8 rounded-xl border border-[rgba(232,184,56,0.3)] bg-[#1F1D1A] card-offset-dark flex flex-col justify-between gap-6"
          >
            <div>
              <h3 className="font-display font-medium text-2xl text-[#EFE9DE] mb-2 tracking-tight">
                {activeDomain.title}
              </h3>

              <p className="font-body text-sm sm:text-base text-[#B5ADA2] leading-relaxed mb-6">
                {activeDomain.summary}
              </p>

              <p className="font-mono-ui text-xs text-[#938C82] mb-3">
                In production
              </p>
              <ul className="space-y-3 mb-6">
                {activeDomain.whatIDesign.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#E8B838] shrink-0" aria-hidden="true" />
                    <span className="font-body text-sm text-[#EFE9DE] leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-4 border-t border-[rgba(239,233,222,0.1)]">
                <p className="font-mono-ui text-xs text-[#E8B838] mb-1">
                  Safeguard
                </p>
                <p className="font-body text-sm text-[#B5ADA2] leading-relaxed">
                  {activeDomain.safeguards}
                </p>
              </div>
            </div>

            <p className="font-mono-ui text-xs text-[#938C82] pt-4 border-t border-[rgba(239,233,222,0.1)] leading-relaxed">
              {activeDomain.stack.join(' · ')}
            </p>
          </div>
        </div>

        {/* Large serif step numbers (calgary.carrd.co reference) */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 pt-10 border-t border-[rgba(239,233,222,0.14)]">
          {WORKING_PRINCIPLES.map((principle, index) => (
            <div key={principle.num}>
              <p className="font-display font-medium text-4xl text-[#E8B838] leading-none mb-3">
                {index + 1}.
              </p>
              <h3 className="font-display font-medium text-lg text-[#EFE9DE] mb-2">
                {principle.title}
              </h3>
              <p className="font-body text-sm text-[#938C82] leading-relaxed">
                {principle.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
