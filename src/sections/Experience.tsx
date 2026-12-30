import { EXPERIENCES } from '../data/portfolio';

export function Experience() {
  return (
    <section id="experience" className="w-full py-16 lg:py-24 bg-[#FAF7F2]">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-[260px_1fr] gap-8 lg:gap-16 items-start">
          <div>
            <p className="section-label mb-2">Experience</p>
            <h2 className="section-title text-[#1C1B18] mb-2">Career</h2>
            <p className="font-mono-ui text-xs text-[#6B655C]">
              3+ years · Production SaaS
            </p>
          </div>

          {/* Cvio-inspired vertical resume timeline */}
          <div className="relative pl-8">
            <span
              className="absolute left-[7px] top-2 bottom-2 w-px bg-[rgba(28,27,24,0.18)]"
              aria-hidden="true"
            />
            <div className="space-y-10">
              {EXPERIENCES.map((job) => (
                <article
                  key={job.id}
                  className="relative bg-[#FFFFFF] border border-[rgba(28,27,24,0.14)] rounded-xl p-6 lg:p-8 card-offset"
                >
                  <span
                    className="absolute -left-8 top-8 w-[15px] h-[15px] rounded-full bg-[#FAF7F2] border-2 border-[#C79210] flex items-center justify-center"
                    aria-hidden="true"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C79210]" />
                  </span>

                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-4 pb-4 border-b border-[rgba(28,27,24,0.1)]">
                    <div>
                      <h3 className="font-display font-medium text-2xl text-[#1C1B18] tracking-tight">
                        {job.company}
                      </h3>
                      <p className="font-body font-medium text-base text-[#4A453D]">
                        {job.role} · {job.employmentType}
                      </p>
                    </div>
                    <p className="font-mono-ui text-xs text-[#7A5010] shrink-0">
                      {job.period} · {job.location}
                    </p>
                  </div>

                  <p className="font-body text-sm sm:text-base text-[#4A453D] leading-relaxed mb-6 max-w-[44rem]">
                    {job.summary}
                  </p>

                  <ul className="space-y-3 mb-6">
                    {job.highlights.map((highlight) => (
                      <li key={highlight} className="flex items-start gap-3">
                        <span
                          className="mt-2 w-1.5 h-1.5 rounded-full shrink-0 bg-[#C79210]"
                          aria-hidden="true"
                        />
                        <span className="font-body text-sm text-[#1C1B18] leading-relaxed">
                          {highlight}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <p className="font-mono-ui text-xs text-[#6B655C] pt-4 border-t border-[rgba(28,27,24,0.1)] leading-relaxed">
                    Stack: {job.tech.join(' · ')}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
