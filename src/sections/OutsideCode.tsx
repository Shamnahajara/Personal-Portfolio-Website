import { useState } from 'react';
import { INTERESTS } from '../data/portfolio';
import { FrogFace, FrogExpression } from '../components/Frog';
import { SunflowerDecor } from '../components/Sunflower';
import { useReveal } from '../hooks/useReveal';

const FROG_EXPRESSIONS: FrogExpression[] = ['neutral', 'surprised', 'confused', 'speechless'];

export function OutsideCode() {
  const ref = useReveal();
  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  const [clickStep, setClickStep] = useState(0);

  const frogExpression: FrogExpression =
    activeIdx !== null
      ? FROG_EXPRESSIONS[activeIdx % FROG_EXPRESSIONS.length]
      : FROG_EXPRESSIONS[clickStep % FROG_EXPRESSIONS.length];

  return (
    <section className="py-24 lg:py-32" style={{ background: '#FDF6D6' }}>
      <div className="max-w-[1320px] mx-auto px-6 lg:px-12">
        <div ref={ref} className="reveal">
          <p className="section-eyebrow mb-4" style={{ color: '#7A5010' }}>
            06 — Beyond the terminal
          </p>

          <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-12 lg:gap-16 items-center">
            <div>
              <h2 className="section-title text-[#1C1B18] mb-5">
                Thoughtful craft,{' '}
                <em className="italic font-normal">human behind the PRs</em>
              </h2>

              <blockquote className="font-display font-light italic text-xl sm:text-2xl text-[#1C1B18] leading-snug mb-4 max-w-xl">
                “Great software is not only functional — it is thoughtful, clear and built to last.”
              </blockquote>

              <p className="font-body text-sm sm:text-base text-[#5A5450] leading-relaxed max-w-xl mb-8">
                I care about the reliability of the systems behind an interface as much as the experience on top of it. Outside of shipping APIs and schemas, here is what keeps me curious and grounded:
              </p>

              <div className="grid sm:grid-cols-2 gap-3">
                {INTERESTS.map((item, idx) => (
                  <div
                    key={item.label}
                    className="flex items-start gap-3 p-4 rounded-sm transition-colors bg-[#FAF7F2]/90 border border-[rgba(180,174,164,0.35)]"
                    onMouseEnter={() => setActiveIdx(idx)}
                    onMouseLeave={() => setActiveIdx(null)}
                  >
                    <span className="text-xl mt-0.5" aria-hidden="true">
                      {item.emoji}
                    </span>
                    <div>
                      <p className="font-body font-medium text-sm text-[#1C1B18]">{item.label}</p>
                      <p className="font-body text-xs text-[#6E685F] leading-relaxed">{item.sub}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Subtle sunflower & frog personality */}
            <div className="flex flex-col items-center justify-center gap-6 py-4">
              <SunflowerDecor size={156} className="opacity-85" />
              <button
                type="button"
                onClick={() => setClickStep((prev) => prev + 1)}
                className="flex flex-col items-center gap-2 p-4 rounded-xl bg-[#FAF7F2]/80 border border-[rgba(180,174,164,0.35)] hover:border-[#EDB82A] transition-colors cursor-pointer"
                aria-label="Cycle frog expression"
              >
                <FrogFace expression={frogExpression} size={52} />
                <span className="font-mono-ui text-[11px] text-[#6E685F] tracking-wide">
                  {activeIdx !== null ? 'Debugging mood: engaged' : 'Click for another mood'}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
