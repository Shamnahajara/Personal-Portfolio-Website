import { PROFILE } from '../data/portfolio';
import { SunflowerMark } from '../components/Sunflower';

const FOOTER_LINKS = [
  { label: 'About', id: 'about' },
  { label: 'Architecture', id: 'architecture' },
  { label: 'Stack', id: 'skills' },
  { label: 'Experience', id: 'experience' },
  { label: 'Work', id: 'projects' },
  { label: 'Contact', id: 'contact' },
];

export function Footer() {
  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <footer className="w-full py-8 border-t border-[rgba(28,27,24,0.1)] bg-[#F3EEE4]">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <SunflowerMark size={16} />
              <span className="font-display font-medium text-sm text-[#1C1B18]">
                {PROFILE.brand}
              </span>
              <span className="font-mono-ui text-xs text-[#6B655C]">
                · {PROFILE.email}
              </span>
            </div>
            <p className="font-mono-ui text-xs text-[#6B655C]">
              © {new Date().getFullYear()} {PROFILE.name}
            </p>
          </div>

          <div className="flex items-center gap-6 flex-wrap">
            {FOOTER_LINKS.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => scrollTo(link.id)}
                className="nav-link font-body text-xs text-[#4A453D] hover:text-[#1C1B18]"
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
