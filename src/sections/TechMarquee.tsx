import { MARQUEE_TECHS } from '../data/portfolio';

export function TechMarquee() {
  return (
    <section
      className="w-full py-5 border-y border-[rgba(28,27,24,0.1)] bg-[#F3EEE4]"
      aria-label="Core engineering technologies"
    >
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8 flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-6">
        <p className="font-mono-ui text-xs text-[#6B655C] shrink-0">
          Core stack
        </p>
        <p className="font-body text-sm text-[#4A453D] leading-relaxed">
          {MARQUEE_TECHS.join(' · ')}
        </p>
      </div>
    </section>
  );
}
