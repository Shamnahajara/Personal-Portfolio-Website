import { useState } from 'react';
import { EXPERIENCES } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';

export function Experience() {
  const ref = useReveal();
  const [expanded, setExpanded] = useState<string | null>(EXPERIENCES[0]?.id ?? null);

  return (
    <section id="experience" className="py-24 lg:py-32" style={{ background: '#F5EFE3' }}>
      <div className="max-w-[1320px] mx-auto px-6 lg:px-12">
        <div ref={ref} className="reveal">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="section-eyebrow mb-4">04 — Career</p>
              <h2 className="section-title text-[#1C1B18]">Experience</h2>
            </div>
            <p className="font-mono-ui text-xs text-[#6E685F] tracking-wide">
              3+ Years · Production SaaS Engineering
            </p>
          </div>

          <div className="space-y-4">
            {EXPERIENCES.map((job) => {
              const isOpen = expanded === job.id;
              return (
                <div
                  key={job.id}
                  className="rounded-sm overflow-hidden bg-[#FAF7F2] border border-[rgba(180,174,164,0.35)]"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    className="w-full p-7 lg:p-10 flex items-start gap-5 text-left cursor-pointer"
                    onClick={() => setExpanded(isOpen ? null : job.id)}
                  >
                    <div className="relative pl-4 shrink-0 mt-1.5" aria-hidden="true">
                      <div
                        className="w-2.5 h-2.5 rounded-full"
                        style={{
                          background: '#EDB82A',
                          boxShadow: '0 0 0 4px rgba(237,184,42,0.22)',
                        }}
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2.5 mb-1.5">
                        <h3 className="font-display font-bold text-xl sm:text-2xl text-[#1C1B18] tracking-tight">
                          {job.company}
                        </h3>
                        <span className="px-2.5 py-0.5 rounded font-mono-ui text-[11px] bg-[#FDF6D6] text-[#7A5010] border border-[rgba(237,184,42,0.35)]">
                          {job.employmentType}
                        </span>
                      </div>
                      <p className="font-body font-medium text-base text-[#3A3835] mb-1">
                        {job.role}
                      </p>
                      <p className="font-mono-ui text-xs text-[#6E685F] tracking-wide">
                        {job.period} · {job.location}
                      </p>
                    </div>

                    <div
                      className="shrink-0 text-[#6E685F] mt-2 transition-transform duration-300"
                      style={{ transform: isOpen ? 'rotate(180deg)' : 'none' }}
                      aria-hidden="true"
                    >
                      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                        <path
                          d="M4.5 6.75L9 11.25L13.5 6.75"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-7 lg:px-10 pb-9 border-t border-[rgba(180,174,164,0.25)]">
                      <p className="font-body text-[0.95rem] text-[#4A4640] leading-relaxed my-6">
                        {job.summary}
                      </p>

                      <ul className="grid md:grid-cols-2 gap-x-8 gap-y-3 mb-7">
                        {job.highlights.map((highlight) => (
                          <li key={highlight} className="flex items-start gap-3">
                            <span
                              className="mt-2 w-1.5 h-1.5 rounded-full shrink-0 bg-[#EDB82A]"
                              aria-hidden="true"
                            />
                            <span className="font-body text-sm text-[#3A3835] leading-relaxed">
                              {highlight}
                            </span>
                          </li>
                        ))}
                      </ul>

                      <div className="flex flex-wrap gap-2 pt-4 border-t border-[rgba(180,174,164,0.2)]">
                        {job.tech.map((tech) => (
                          <span key={tech} className="skill-chip">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
