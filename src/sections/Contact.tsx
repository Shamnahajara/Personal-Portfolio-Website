import { ENGAGEMENT_AREAS, PROFILE } from '../data/portfolio';
import { SunflowerDecor } from '../components/Sunflower';
import { CopyEmailButton } from '../components/CopyEmailButton';
import { GitHubIcon, LinkedInIcon, MailIcon } from '../components/Icons';
import { useReveal } from '../hooks/useReveal';

const ROLE_BADGES = [
  'Full-time Backend / MERN Roles',
  'Remote or Onsite',
  'Focused SaaS Builds',
];

export function Contact() {
  const ref = useReveal();

  return (
    <section id="contact" className="py-24 lg:py-32 relative overflow-hidden bg-[#F5EFE3]">
      <div className="absolute left-0 bottom-0 opacity-10 pointer-events-none">
        <SunflowerDecor size={280} />
      </div>

      <div className="max-w-[1320px] mx-auto px-6 lg:px-12 relative z-10">
        <div ref={ref} className="reveal grid lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-16 items-start">
          {/* Left: Direct hiring contact */}
          <div>
            <p className="section-eyebrow mb-4">07 — Get in touch</p>

            <h2
              className="font-display font-extrabold text-[#1C1B18] mb-5"
              style={{
                fontSize: 'clamp(2.5rem, 5vw, 4.4rem)',
                lineHeight: 1.02,
                letterSpacing: '-0.03em',
              }}
            >
              Let’s build something{' '}
              <em className="text-[#D49B1A] font-normal italic">dependable.</em>
            </h2>

            <p className="font-body text-base text-[#5A5450] max-w-lg leading-relaxed mb-8">
              Looking for a 3+ year full-stack engineer who can own Node.js/TypeScript APIs, MongoDB architecture, and Next.js/React delivery? Reach out directly — I respond promptly.
            </p>

            <div className="flex flex-wrap gap-3 mb-8">
              <a
                href={`mailto:${PROFILE.email}?subject=Full-Stack%20%2F%20Backend%20Engineer%20Opportunity`}
                className="btn btn-dark"
              >
                <MailIcon />
                <span>Email Shamna</span>
              </a>

              <CopyEmailButton />

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost"
              >
                <LinkedInIcon />
                <span>LinkedIn</span>
              </a>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost"
              >
                <GitHubIcon />
                <span>GitHub</span>
              </a>
            </div>

            <div className="inline-flex flex-wrap items-center gap-2.5 p-4 rounded-sm bg-[#FAF7F2]/85 border border-[rgba(180,174,164,0.35)]">
              <span className="font-mono-ui text-[10px] tracking-[0.12em] text-[#6E685F] uppercase mr-1">
                Open to:
              </span>
              {ROLE_BADGES.map((badge) => (
                <span
                  key={badge}
                  className="px-3 py-1 rounded-full font-body text-xs bg-[#FDF6D6] text-[#5C3E18] border border-[rgba(237,184,42,0.35)]"
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>

          {/* Right: What I help engineering teams ship */}
          <div className="p-7 sm:p-9 rounded-sm bg-[#FAF7F2] border border-[rgba(180,174,164,0.35)]">
            <p className="font-mono-ui text-[11px] uppercase tracking-[0.15em] text-[#7A5010] mb-2">
              Team Fit &amp; Deliverables
            </p>
            <h3 className="font-display font-bold text-xl text-[#1C1B18] mb-5">
              Where I add immediate value
            </h3>
            <ul className="space-y-3">
              {ENGAGEMENT_AREAS.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#EDB82A] shrink-0" aria-hidden="true" />
                  <span className="font-body text-sm text-[#3A3835] leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
