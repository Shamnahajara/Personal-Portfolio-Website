import { ABOUT_TAGS, PROFILE } from '../data/portfolio';
import { SunflowerDecor } from '../components/Sunflower';
import { useReveal } from '../hooks/useReveal';

export function About() {
  const headRef = useReveal();
  const bodyRef = useReveal();

  return (
    <section id="about" className="relative py-24 lg:py-32 bg-[#FAF7F2] overflow-hidden">
      <div className="absolute -right-12 top-12 opacity-[0.07] pointer-events-none">
        <SunflowerDecor size={260} />
      </div>

      <div className="max-w-[1320px] mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-[320px_1fr] gap-12 lg:gap-20 items-start">
          {/* Left column */}
          <div ref={headRef} className="reveal">
            <p className="section-eyebrow mb-4">01 — About</p>
            <h2 className="section-title text-[#1C1B18]">
              Behind
              <br />
              <em className="italic font-normal">the systems</em>
            </h2>
            <div className="mt-7 mb-8 w-12 h-0.5 bg-[#EDB82A]" />
            <p className="font-body text-sm text-[#6E685F] leading-relaxed mb-6">
              Based in {PROFILE.location}. Experienced working in remote product teams and ready for both remote and onsite engineering roles.
            </p>
            <SunflowerDecor size={82} className="opacity-60 hidden lg:block" />
          </div>

          {/* Right column */}
          <div ref={bodyRef} className="reveal reveal-delay-1 space-y-6">
            <div className="space-y-4 font-body text-[1rem] sm:text-[1.08rem] text-[#3A3835] leading-[1.82]">
              <p>
                I’m a software engineer with a strong backend foundation and 3+ years of experience building commercial SaaS products used by real teams every day. My work sits at the intersection of systems architecture and product delivery: clean data models, secure API boundaries, and interfaces that make complex workflows feel effortless.
              </p>
              <p>
                My strength is owning the core engine that makes a product dependable — RESTful API design in Node.js and TypeScript, JWT authentication and RBAC, multi-tenant MongoDB modelling, WebSocket real-time alerts, and third-party payment or document pipelines. Because great user experiences depend on both sides working together, I also ship full-stack features end to end in Next.js and React.
              </p>
            </div>

            {/* Portrait */}
            <figure className="rounded-2xl overflow-hidden border border-[rgba(180,174,164,0.35)] shadow-[0_18px_45px_rgba(28,27,24,0.06)] bg-[#F5EFE3]">
              <img
                src={PROFILE.portraitPath}
                alt="Hajarathu Shamna standing in a sunflower field"
                loading="lazy"
                className="w-full h-[320px] sm:h-[400px] object-cover object-center"
              />
            </figure>

            {/* Clean role & focus tags */}
            <div className="flex flex-wrap gap-2 pt-2">
              {ABOUT_TAGS.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[rgba(180,174,164,0.5)] bg-[#F5EFE3] font-body text-[0.8rem] text-[#3A3835]"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#EDB82A]" aria-hidden="true" />
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
