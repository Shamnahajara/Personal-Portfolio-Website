import { PROFILE } from '../data/portfolio';
import { SunflowerMini } from '../components/Sunflower';

const FOOTER_LINKS = [
  { label: 'About', id: 'about' },
  { label: 'Architecture', id: 'architecture' },
  { label: 'Skills', id: 'skills' },
  { label: 'Experience', id: 'experience' },
  { label: 'Projects', id: 'projects' },
  { label: 'Contact', id: 'contact' },
];

export function Footer() {
  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <footer
      className="py-10 border-t"
      style={{ background: '#FAF7F2', borderColor: 'rgba(180,174,164,0.3)' }}
    >
      <div className="max-w-[1320px] mx-auto px-6 lg:px-12">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <SunflowerMini size={16} />
              <span className="font-display font-bold text-sm text-[#1C1B18] tracking-wide">
                {PROFILE.brand}
              </span>
              <span className="font-mono-ui text-[11px] text-[#6E685F]">
                · {PROFILE.email}
              </span>
            </div>
            <p className="font-mono-ui text-[11px] text-[#9A9490] tracking-wide">
              © {new Date().getFullYear()} {PROFILE.name} · Built with React, TypeScript &amp; Tailwind CSS
            </p>
          </div>

          <div className="flex items-center gap-5 flex-wrap">
            {FOOTER_LINKS.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => scrollTo(link.id)}
                className="nav-ul font-body text-xs text-[#6E685F] hover:text-[#1C1B18] tracking-wide"
              >
                {link.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
