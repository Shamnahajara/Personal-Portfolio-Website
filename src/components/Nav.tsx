import { useState, useEffect } from 'react';
import { PROFILE } from '../data/portfolio';
import { SunflowerMini } from './Sunflower';
import { CopyEmailButton } from './CopyEmailButton';

const NAV_LINKS = [
  { label: 'About', id: 'about' },
  { label: 'Architecture', id: 'architecture' },
  { label: 'Skills', id: 'skills' },
  { label: 'Experience', id: 'experience' },
  { label: 'Projects', id: 'projects' },
  { label: 'Contact', id: 'contact' },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <header
      className="fixed top-0 left-0 right-0 z-40 transition-all duration-300"
      style={{
        background: scrolled ? 'rgba(250,247,242,0.94)' : 'rgba(250,247,242,0.72)',
        backdropFilter: 'blur(12px)',
        borderBottom: scrolled ? '1px solid rgba(180,174,164,0.28)' : '1px solid transparent',
        padding: scrolled ? '0.65rem 0' : '0.95rem 0',
      }}
    >
      <nav aria-label="Primary navigation" className="max-w-[1320px] mx-auto px-6 lg:px-12 flex items-center justify-between gap-4">
        {/* Brand */}
        <a
          href="#"
          className="flex items-center gap-2.5 select-none shrink-0"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
            setMenuOpen(false);
          }}
        >
          <SunflowerMini size={scrolled ? 17 : 20} className="transition-all duration-300" />
          <span className="font-display font-bold text-[#1C1B18] tracking-wide text-sm sm:text-base">
            {PROFILE.brand}
          </span>
          <span className="hidden xl:inline-block font-mono-ui text-[11px] text-[#6E685F] border-l border-[rgba(180,174,164,0.45)] pl-2.5">
            Backend-Heavy MERN · 3+ yrs
          </span>
        </a>

        {/* Desktop links */}
        <div className="hidden lg:flex items-center gap-6">
          {NAV_LINKS.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => scrollTo(link.id)}
              className="nav-ul font-body font-medium text-[0.83rem] text-[#3A3835] tracking-wide"
            >
              {link.label}
            </button>
          ))}
        </div>

        {/* Desktop recruiter actions */}
        <div className="hidden md:flex items-center gap-2.5 shrink-0">
          <CopyEmailButton variant="pill" label="Copy email" className="hidden xl:inline-flex" />
          <a
            href={`mailto:${PROFILE.email}?subject=Opportunity%20for%20Full-Stack%20%2F%20Backend%20Engineer`}
            className="btn btn-dark"
            style={{ padding: '0.5rem 1.1rem', fontSize: '0.78rem' }}
          >
            Hire me
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          type="button"
          className="lg:hidden flex flex-col gap-1.5 p-2 rounded-sm"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
        >
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="block w-5 h-px bg-[#1C1B18] transition-all duration-200"
              style={{
                transform: menuOpen
                  ? i === 0
                    ? 'rotate(45deg) translateY(4px)'
                    : i === 2
                      ? 'rotate(-45deg) translateY(-4px)'
                      : 'scaleX(0)'
                  : 'none',
                opacity: menuOpen && i === 1 ? 0 : 1,
              }}
            />
          ))}
        </button>
      </nav>

      {/* Mobile drawer */}
      {menuOpen && (
        <div
          className="lg:hidden absolute top-full left-0 right-0 shadow-xl border-t"
          style={{
            background: 'rgba(250,247,242,0.98)',
            borderColor: 'rgba(180,174,164,0.3)',
            backdropFilter: 'blur(14px)',
          }}
        >
          <div className="max-w-[1320px] mx-auto px-6 py-6 flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => scrollTo(link.id)}
                className="font-display font-semibold text-xl text-[#1C1B18] text-left tracking-tight"
              >
                {link.label}
              </button>
            ))}
            <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-[rgba(180,174,164,0.3)]">
              <a href={`mailto:${PROFILE.email}`} className="btn btn-dark">
                Hire me
              </a>
              <CopyEmailButton variant="pill" label={PROFILE.email} />
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
