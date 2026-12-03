import { MARQUEE_TECHS } from '../data/portfolio';
import { SunflowerMini } from '../components/Sunflower';

export function TechMarquee() {
  return (
    <div
      className="overflow-hidden py-4 border-y"
      style={{ borderColor: 'rgba(180,174,164,0.3)', background: '#F5EFE3' }}
      aria-label="Core engineering technologies"
    >
      <div className="marquee-track flex items-center gap-6 whitespace-nowrap" style={{ width: 'max-content' }}>
        {[0, 1].map((dup) => (
          <div key={dup} className="flex items-center gap-6" aria-hidden={dup === 1}>
            {MARQUEE_TECHS.map((tech) => (
              <span key={`${dup}-${tech}`} className="inline-flex items-center gap-6">
                <span className="font-mono-ui text-[11px] tracking-[0.1em] text-[#5A5450] uppercase">
                  {tech}
                </span>
                <SunflowerMini size={12} className="opacity-70 flex-shrink-0" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
