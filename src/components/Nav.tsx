import { useState, useEffect } from 'react';
import { PROFILE } from '../data/portfolio';
import { SunflowerMark } from './Sunflower';
import { CopyEmailButton } from './CopyEmailButton';

const NAV_LINKS = [
  { label: 'About', id: 'about' },
  { label: 'Architecture', id: 'architecture' },
  { label: 'Stack', id: 'skills' },
  { label: 'Experience', id: 'experience' },
  { label: 'Work', id: 'projects' },
  { label: 'Contact', id: 'contact' },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>('');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const scrollBottom = window.scrollY + window.innerHeight;
      if (scrollBottom >= document.documentElement.scrollHeight - 40) {
        setActiveId('contact');
        return;
      }
      const probe = window.scrollY + 180;
      let current = '';
      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (el && el.offsetTop <= probe) {
          current = link.id;
        }
      }
      setActiveId(current);
    };

    onScroll();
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
      className="fixed top-0 left-0 right-0 z-40 bg-[#FAF7F2] transition-[border-color] duration-150"
      style={{
        borderBottom: scrolled ? '1px solid rgba(28, 27, 24, 0.1)' : '1px solid transparent',
      }}
    >
      {/* Solid top accent strip (calgary.carrd.co reference) */}
      <div className="h-[5px] w-full bg-[#E0AC24]" aria-hidden="true" />

      <nav aria-label="Primary navigation" className="h-16 max-w-[1200px] mx-auto px-6 lg:px-8 w-full flex items-center justify-between gap-4">
        <a
          href="#"
          className="flex items-center gap-2 select-none shrink-0"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
            setMenuOpen(false);
          }}
        >
          <SunflowerMark size={18} />
          <span className="font-display font-medium text-[#1C1B18] text-[1.125rem] leading-none">
            Shamna
          </span>
        </a>

        <div className="hidden lg:flex items-center gap-6">
          {NAV_LINKS.map((link) => {
            const active = activeId === link.id;
            return (
              <button
                key={link.id}
                type="button"
                aria-current={active ? 'true' : undefined}
                onClick={(e) => {
                  scrollTo(link.id);
                  e.currentTarget.blur();
                }}
                className={`nav-link font-body text-sm ${
                  active ? 'text-[#1C1B18] font-medium' : 'text-[#4A453D] font-normal hover:text-[#1C1B18]'
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </div>

        <div className="hidden md:flex items-center shrink-0">
          <a
            href={`mailto:${PROFILE.email}?subject=Opportunity%20for%20Full-Stack%20%2F%20Backend%20Engineer`}
            className="btn btn-outline-accent btn-sm"
          >
            Email me
          </a>
        </div>

        <button
          type="button"
          className="lg:hidden flex flex-col justify-center gap-1 p-2 rounded-md text-[#1C1B18]"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
        >
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="block w-5 h-px bg-[#1C1B18] transition-[transform,opacity] duration-150"
              style={{
                transform: menuOpen
                  ? i === 0
                    ? 'rotate(45deg) translateY(3.5px)'
                    : i === 2
                      ? 'rotate(-45deg) translateY(-3.5px)'
                      : 'scaleX(0)'
                  : 'none',
                opacity: menuOpen && i === 1 ? 0 : 1,
              }}
            />
          ))}
        </button>
      </nav>

      {menuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-[#FAF7F2] border-b border-[rgba(28,27,24,0.12)] card-offset">
          <div className="max-w-[1200px] mx-auto px-6 py-6 flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => scrollTo(link.id)}
                className="font-display font-medium text-lg text-[#1C1B18] text-left"
              >
                {link.label}
              </button>
            ))}
            <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-[rgba(28,27,24,0.12)]">
              <a href={`mailto:${PROFILE.email}`} className="btn btn-primary btn-sm">
                Email me
              </a>
              <CopyEmailButton variant="link" label={PROFILE.email} />
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
