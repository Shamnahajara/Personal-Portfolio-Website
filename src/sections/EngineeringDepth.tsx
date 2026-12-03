import { useState } from 'react';
import { ARCHITECTURE_DOMAINS, WORKING_PRINCIPLES } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';

export function EngineeringDepth() {
  const ref = useReveal();
  const [activeId, setActiveId] = useState(ARCHITECTURE_DOMAINS[0].id);

  const activeDomain =
    ARCHITECTURE_DOMAINS.find((d) => d.id === activeId) ?? ARCHITECTURE_DOMAINS[0];

  return (
    <section id="architecture" className="py-24 lg:py-32 bg-[#1C1B18] relative overflow-hidden">
      <div className="max-w-[1320px] mx-auto px-6 lg:px-12 relative z-10">
        <div ref={ref} className="reveal">
          {/* Header */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div>
              <p className="section-eyebrow mb-4">02 — Engineering depth</p>
              <h2 className="section-title text-[#FAF7F2]">
                Backend systems &amp;{' '}
                <em className="italic font-normal text-[#EDB82A]">architecture focus</em>
              </h2>
            </div>
            <p className="font-body text-sm text-[#A59E94] max-w-md leading-relaxed">
              What I own in production as a 3+ year backend-heavy MERN engineer — select a capability area to inspect design practices and safeguards.
            </p>
          </div>

          {/* Interactive Architecture Explorer */}
          <div className="grid lg:grid-cols-[0.92fr_1.08fr] gap-6 mb-16">
            {/* Domain selector list */}
            <div className="flex flex-col gap-2" role="tablist" aria-label="Backend architecture capabilities">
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
                    className="w-full text-left p-5 rounded-sm border transition-all duration-200 cursor-pointer"
                    style={{
                      background: isSelected ? 'rgba(237,184,42,0.1)' : 'rgba(255,255,255,0.025)',
                      borderColor: isSelected ? 'rgba(237,184,42,0.55)' : 'rgba(255,255,255,0.08)',
                    }}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-2.5 mb-1">
                          <span className="font-mono-ui text-xs text-[#EDB82A]">{domain.num}</span>
                          <h3 className="font-display font-semibold text-base sm:text-lg text-[#FAF7F2]">
                            {domain.title}
                          </h3>
                        </div>
                        <p className="font-mono-ui text-[11px] text-[#9A9490] tracking-wide">
                          {domain.subtitle}
                        </p>
                      </div>
                      <span
                        className="mt-1 w-2 h-2 rounded-full shrink-0 transition-opacity"
                        style={{
                          background: '#EDB82A',
                          opacity: isSelected ? 1 : 0.2,
                        }}
                        aria-hidden="true"
                      />
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active domain detail panel */}
            <div
              id={`panel-${activeDomain.id}`}
              role="tabpanel"
              aria-labelledby={`tab-${activeDomain.id}`}
              className="p-7 sm:p-9 rounded-sm border flex flex-col justify-between"
              style={{
                background: '#24221E',
                borderColor: 'rgba(255,255,255,0.1)',
              }}
            >
              <div>
                <div className="flex items-center justify-between gap-4 flex-wrap mb-4">
                  <span className="font-mono-ui text-[11px] uppercase tracking-[0.14em] text-[#EDB82A]">
                    Capability {activeDomain.num} · Production Practice
                  </span>
                  <span className="font-mono-ui text-[11px] text-[#9A9490]">
                    {activeDomain.subtitle}
                  </span>
                </div>

                <h3 className="font-display font-bold text-2xl text-[#FAF7F2] mb-3 tracking-tight">
                  {activeDomain.title}
                </h3>

                <p className="font-body text-sm sm:text-[0.95rem] text-[#CFC9BF] leading-relaxed mb-7">
                  {activeDomain.summary}
                </p>

                <p className="font-mono-ui text-[10px] uppercase tracking-[0.15em] text-[#9A9490] mb-3">
                  What I design &amp; implement
                </p>
                <ul className="space-y-3 mb-7">
                  {activeDomain.whatIDesign.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#EDB82A] shrink-0" aria-hidden="true" />
                      <span className="font-body text-sm text-[#EAE4DA] leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>

                <div
                  className="p-4 rounded-sm mb-7"
                  style={{
                    background: 'rgba(237,184,42,0.07)',
                    borderLeft: '2px solid #EDB82A',
                  }}
                >
                  <p className="font-mono-ui text-[10px] uppercase tracking-[0.14em] text-[#EDB82A] mb-1.5">
                    Reliability &amp; security safeguard
                  </p>
                  <p className="font-body text-xs sm:text-sm text-[#D6D0C6] leading-relaxed">
                    {activeDomain.safeguards}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 pt-2 border-t border-[rgba(255,255,255,0.08)]">
                {activeDomain.stack.map((tech) => (
                  <span
                    key={tech}
                    className="inline-flex items-center px-3 py-1 rounded-full font-mono-ui text-[11px] text-[#FAF7F2] bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.12)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* 4 Engineering Principles */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[rgba(255,255,255,0.08)] border border-[rgba(255,255,255,0.08)]">
            {WORKING_PRINCIPLES.map((principle) => (
              <div key={principle.num} className="p-7 bg-[#1C1B18]">
                <p className="font-display font-light text-3xl text-[#EDB82A] opacity-75 mb-4">
                  {principle.num}
                </p>
                <h3 className="font-display font-semibold text-lg text-[#FAF7F2] mb-2">
                  {principle.title}
                </h3>
                <p className="font-body text-sm text-[#9A9490] leading-relaxed">
                  {principle.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
