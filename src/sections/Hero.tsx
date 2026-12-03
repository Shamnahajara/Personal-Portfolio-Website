import { useEffect, useState } from 'react';
import { HERO_QUICK_FACTS, PROFILE } from '../data/portfolio';
import { HeroSunflower } from '../components/Sunflower';
import { CopyEmailButton } from '../components/CopyEmailButton';
import { ArrowRightIcon, GitHubIcon, LinkedInIcon } from '../components/Icons';

export function Hero() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollParallax = Math.min(scrollY * 0.16, 90);
  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-[#FAF7F2]">
      {/* Subtle organic background lines */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <path
          d="M-80 700 C200 500 400 750 700 550 C1000 350 1200 600 1600 400"
          stroke="#EDB82A"
          strokeWidth="1.5"
          opacity="0.1"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M-40 450 C150 300 300 550 550 380 C800 210 1050 480 1480 300"
          stroke="#6DAA52"
          strokeWidth="1"
          opacity="0.08"
          strokeLinecap="round"
          fill="none"
        />
      </svg>

      <div className="max-w-[1320px] mx-auto px-6 lg:px-12 w-full pt-28 pb-14 relative z-10">
        <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-10 lg:gap-12 items-center">
          {/* Left: Employer-focused intro */}
          <div className="order-2 lg:order-1">
            <div className="inline-flex items-center gap-2.5 mb-7 px-3.5 py-1.5 rounded-full border border-[rgba(90,154,66,0.3)] bg-[#EEF5EB]">
              <span
                className="w-2 h-2 rounded-full bg-[#5A9A42]"
                style={{ animation: 'pulse-dot 2.2s ease-in-out infinite' }}
              />
              <span className="font-mono-ui text-[11px] tracking-[0.1em] text-[#3B6D28] uppercase">
                {PROFILE.availability}
              </span>
            </div>

            <p className="font-mono-ui text-xs tracking-[0.14em] uppercase text-[#7A5010] mb-3">
              {PROFILE.name} · {PROFILE.roleTitle}
            </p>

            <h1
              className="font-display font-extrabold text-[#1C1B18] mb-5"
              style={{
                fontSize: 'clamp(2.65rem, 5.4vw, 4.75rem)',
                lineHeight: 1.03,
                letterSpacing: '-0.03em',
              }}
            >
              Backend-heavy MERN engineer building{' '}
              <span className="text-[#D49B1A] italic font-bold">production SaaS</span> that scales cleanly.
            </h1>

            <p className="font-body text-base sm:text-[1.08rem] text-[#3A3835] leading-relaxed max-w-[580px] mb-7">
              3+ years shipping multi-tenant CRMs, healthcare record systems, and automated payment platforms with{' '}
              <strong className="font-semibold text-[#1C1B18]">Node.js, TypeScript, Express, MongoDB, React & Next.js</strong>.
              I take ownership from database schema and RBAC security to deployed UI.
            </p>

            {/* Primary actions */}
            <div className="flex flex-wrap items-center gap-3 mb-7">
              <button type="button" className="btn btn-dark" onClick={() => scrollTo('projects')}>
                Explore case studies
                <ArrowRightIcon />
              </button>
              <button type="button" className="btn btn-gold" onClick={() => scrollTo('architecture')}>
                Backend architecture
              </button>
              <CopyEmailButton />
            </div>

            {/* Social quick links */}
            <div className="flex flex-wrap items-center gap-5 text-sm text-[#6E685F]">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-[#1C1B18] transition-colors font-mono-ui text-xs"
              >
                <GitHubIcon size={14} />
                <span>{PROFILE.github.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')}</span>
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-[#1C1B18] transition-colors font-mono-ui text-xs"
              >
                <LinkedInIcon size={14} />
                <span>{PROFILE.linkedin.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')}</span>
              </a>
            </div>
          </div>

          {/* Right: Signature sunflower artwork */}
          <div className="order-1 lg:order-2 relative flex items-center justify-center min-h-[300px] lg:min-h-[420px]">
            <div
              className="absolute rounded-full pointer-events-none"
              style={{
                width: '380px',
                height: '380px',
                background: 'radial-gradient(circle, rgba(237,184,42,0.2) 0%, transparent 70%)',
                top: '50%',
                left: '50%',
                transform: `translate(-50%, calc(-50% + ${-scrollParallax * 0.25}px))`,
              }}
            />

            <div style={{ transform: `translateY(${-scrollParallax}px)`, transition: 'transform 0.1s linear' }}>
              <HeroSunflower className="w-[270px] sm:w-[330px] lg:w-[390px] drop-shadow-md" />
            </div>

            <div
              className="absolute bottom-8 left-0 xl:-left-4 hidden lg:flex items-center gap-2 px-3.5 py-2 rounded-sm bg-[#FAF7F2]/95 border border-[rgba(180,174,164,0.45)] shadow-sm"
              style={{ animation: 'sf-bob 3.8s ease-in-out infinite 0.4s' }}
            >
              <span className="w-2 h-2 rounded-full bg-[#EDB82A]" />
              <span className="font-mono-ui text-[11px] text-[#3A3835]">
                Node.js · TypeScript · MongoDB · Next.js
              </span>
            </div>

            <div
              className="absolute top-8 right-0 hidden lg:flex items-center gap-2 px-3.5 py-2 rounded-sm bg-[#FDF6D6]/95 border border-[rgba(237,184,42,0.45)] shadow-sm"
              style={{ animation: 'sf-bob 4.2s ease-in-out infinite 1s' }}
            >
              <span className="font-mono-ui text-[11px] text-[#5C3E18]">
                Multi-Tenant SaaS · RBAC · WebSockets
              </span>
            </div>
          </div>
        </div>

        {/* Recruiter Quick-Facts Strip */}
        <div className="mt-12 lg:mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {HERO_QUICK_FACTS.map((fact) => (
            <div
              key={fact.label}
              className="p-4 sm:p-5 rounded-sm bg-[#F5EFE3]/80 border border-[rgba(180,174,164,0.34)]"
            >
              <p className="font-mono-ui text-[10px] tracking-[0.14em] uppercase text-[#7A5010] mb-1">
                {fact.label}
              </p>
              <p className="font-display font-bold text-xl text-[#1C1B18] tracking-tight mb-1">
                {fact.value}
              </p>
              <p className="font-body text-xs text-[#6E685F] leading-relaxed">
                {fact.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
