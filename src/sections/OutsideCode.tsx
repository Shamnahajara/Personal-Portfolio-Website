import { INTERESTS } from '../data/portfolio';
import { InterestIcon } from '../components/Icons';

export function OutsideCode() {
  return (
    <section className="w-full py-16 lg:py-20 bg-[#F7EED4] border-y border-[rgba(122,80,16,0.12)]">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-[260px_1fr] gap-8 lg:gap-16 items-start">
          <div>
            <p className="section-label mb-2">Outside code</p>
            <h2 className="section-title text-[#1C1B18]">
              Beyond the terminal
            </h2>
          </div>

          <div>
            <p className="font-body text-base text-[#4A453D] leading-relaxed max-w-[40rem] mb-8">
              The sunflower in the hero photo is real — a quiet preference for software and days that feel clear, unhurried, and built to last.
            </p>

            <ul className="grid sm:grid-cols-2 gap-x-10 border-t border-[rgba(122,80,16,0.16)]">
              {INTERESTS.map((item) => (
                <li
                  key={item.label}
                  className="py-4 border-b border-[rgba(122,80,16,0.14)] flex items-start gap-3"
                >
                  <span className="mt-0.5 text-[#7A5010] shrink-0">
                    <InterestIcon name={item.icon} size={16} />
                  </span>
                  <div>
                    <p className="font-body font-medium text-sm text-[#1C1B18]">
                      {item.label}
                    </p>
                    <p className="font-body text-xs text-[#4A453D] leading-relaxed">
                      {item.sub}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
