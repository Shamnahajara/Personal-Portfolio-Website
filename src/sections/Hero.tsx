import { HERO_QUICK_FACTS, PROFILE } from '../data/portfolio';
import { CopyEmailButton } from '../components/CopyEmailButton';
import { ArrowRightIcon, GitHubIcon, LinkedInIcon } from '../components/Icons';

export function Hero() {
  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section className="w-full bg-[#FAF7F2] pt-28 pb-12 lg:pt-32 lg:pb-16">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8 w-full hero-enter">
        <div className="grid lg:grid-cols-[1.12fr_0.88fr] gap-12 lg:gap-16 items-center">
          {/* Left column */}
          <div className="order-2 lg:order-1">
            <p className="inline-flex items-center gap-2 text-xs font-mono-ui text-[#4A453D] mb-5">
              <span className="w-2 h-2 rounded-full bg-[#E0AC24] shrink-0" aria-hidden="true" />
              <span>{PROFILE.name} · {PROFILE.location}</span>
            </p>

            <h1
              className="font-display font-medium text-[#1C1B18] mb-5"
              style={{
                fontSize: 'clamp(2.25rem, 4.2vw, 3.6rem)',
                lineHeight: 1.07,
                letterSpacing: '-0.025em',
              }}
            >
              Backend-heavy MERN engineer building{' '}
              <span className="text-[#7A5010]">production SaaS</span>
            </h1>

            <p className="font-body text-base text-[#4A453D] leading-relaxed max-w-[33rem] mb-7">
              3+ years shipping multi-tenant CRMs, healthcare record systems, and automated payment platforms with Node.js, TypeScript, Express, MongoDB, React, and Next.js.
            </p>

            <div className="flex flex-wrap items-center gap-3 mb-7">
              <button type="button" className="btn btn-primary" onClick={() => scrollTo('projects')}>
                <span>Selected work</span>
                <ArrowRightIcon />
              </button>
              <button type="button" className="btn btn-secondary" onClick={() => scrollTo('architecture')}>
                <span>Architecture</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-sm text-[#4A453D]">
              <CopyEmailButton variant="link" label="Copy email" />
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-[#1C1B18] transition-colors"
              >
                <GitHubIcon />
                <span>GitHub</span>
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-[#1C1B18] transition-colors"
              >
                <LinkedInIcon />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          {/* Right column: real sunflower-field portrait with offset editorial frame (calgary reference) */}
          <div className="order-1 lg:order-2 flex justify-center lg:justify-end pr-3 pb-3">
            <div className="relative w-full max-w-[460px]">
              {/* Shifted thin ochre outline frame */}
              <div
                className="absolute inset-0 rounded-2xl border-2 border-[#E0AC24] translate-x-3 translate-y-3 pointer-events-none"
                aria-hidden="true"
              />
              <figure className="relative rounded-2xl overflow-hidden bg-[#F3EEE4] border border-[rgba(28,27,24,0.14)] aspect-[4/3] lg:aspect-[5/4] w-full">
                <img
                  src={PROFILE.portraitPath}
                  alt="Hajarathu Shamna standing in a sunflower field"
                  fetchPriority="high"
                  className="w-full h-full object-cover object-center"
                />
              </figure>
            </div>
          </div>
        </div>

        {/* Clean CV quick-facts strip kept inside 1440x900 above the fold */}
        <dl className="mt-12 lg:mt-14 pt-6 border-t border-[rgba(28,27,24,0.12)] grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {HERO_QUICK_FACTS.map((fact) => (
            <div key={fact.label}>
              <dt className="font-mono-ui text-xs text-[#6B655C] mb-1">
                {fact.label}
              </dt>
              <dd className="font-display font-medium text-lg text-[#1C1B18] leading-snug mb-1 tabular-nums">
                {fact.value}
              </dd>
              <dd className="font-body text-xs text-[#4A453D] leading-relaxed">
                {fact.detail}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
