import { PROFILE } from '../data/portfolio';
import { CopyEmailButton } from '../components/CopyEmailButton';
import { GitHubIcon, LinkedInIcon, MailIcon } from '../components/Icons';

export function Contact() {
  return (
    <section id="contact" className="w-full py-16 lg:py-24 bg-[#FAF7F2]">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-10 lg:gap-16 items-end">
          <div>
            <p className="section-label mb-3">Contact</p>

            <h2
              className="font-display font-medium text-[#1C1B18] mb-5"
              style={{
                fontSize: 'clamp(2.125rem, 4vw, 3.25rem)',
                lineHeight: 1.06,
                letterSpacing: '-0.025em',
              }}
            >
              Let’s build something dependable
            </h2>

            <p className="font-body text-base text-[#4A453D] max-w-lg leading-relaxed mb-8">
              Hiring for a backend-heavy MERN or full-stack TypeScript role? Email me directly — I reply promptly.
            </p>

            <div className="flex flex-wrap items-center gap-3 mb-6">
              <a
                href={`mailto:${PROFILE.email}?subject=Full-Stack%20%2F%20Backend%20Engineer%20Opportunity`}
                className="btn btn-primary"
              >
                <MailIcon />
                <span>{PROFILE.email}</span>
              </a>
              <CopyEmailButton />
            </div>

            <div className="flex flex-wrap items-center gap-6 text-sm text-[#4A453D]">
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

          <dl className="border-t border-[rgba(28,27,24,0.12)] text-sm">
            <div className="py-3.5 border-b border-[rgba(28,27,24,0.1)] flex items-baseline justify-between gap-4">
              <dt className="font-mono-ui text-xs text-[#6B655C]">Roles</dt>
              <dd className="font-body text-[#1C1B18] text-right">Full-time backend / MERN full-stack</dd>
            </div>
            <div className="py-3.5 border-b border-[rgba(28,27,24,0.1)] flex items-baseline justify-between gap-4">
              <dt className="font-mono-ui text-xs text-[#6B655C]">Setup</dt>
              <dd className="font-body text-[#1C1B18] text-right">Remote or onsite</dd>
            </div>
            <div className="py-3.5 border-b border-[rgba(28,27,24,0.1)] flex items-baseline justify-between gap-4">
              <dt className="font-mono-ui text-xs text-[#6B655C]">Base</dt>
              <dd className="font-body text-[#1C1B18] text-right">{PROFILE.location}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
