import { useState } from 'react';
import { EXPLORING_STACK, SKILL_CATEGORIES, SkillCategory } from '../data/portfolio';
import { SunflowerMini } from '../components/Sunflower';
import { useReveal } from '../hooks/useReveal';

type FilterGroup = 'all' | SkillCategory['group'];

const FILTERS: { id: FilterGroup; label: string }[] = [
  { id: 'all', label: 'All capabilities' },
  { id: 'backend', label: 'Backend & Data' },
  { id: 'frontend', label: 'Frontend (MERN)' },
  { id: 'infra', label: 'DevOps & Integrations' },
];

export function Skills() {
  const headRef = useReveal();
  const gridRef = useReveal();
  const exploreRef = useReveal();
  const [filter, setFilter] = useState<FilterGroup>('all');

  const visibleCategories =
    filter === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.group === filter);

  return (
    <section id="skills" className="py-24 lg:py-32 bg-[#FAF7F2]">
      <div className="max-w-[1320px] mx-auto px-6 lg:px-12">
        {/* Header + Filter tabs */}
        <div ref={headRef} className="reveal flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div>
            <p className="section-eyebrow mb-4">03 — Capabilities</p>
            <h2 className="section-title text-[#1C1B18]">
              Production stack
            </h2>
          </div>

          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter technical skills">
            {FILTERS.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFilter(f.id)}
                  aria-pressed={active}
                  className="px-3.5 py-1.5 rounded-full font-mono-ui text-xs border transition-colors cursor-pointer"
                  style={{
                    background: active ? '#1C1B18' : '#F5EFE3',
                    color: active ? '#FAF7F2' : '#3A3835',
                    borderColor: active ? '#1C1B18' : 'rgba(180,174,164,0.45)',
                  }}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Skill grid */}
        <div ref={gridRef} className="reveal grid sm:grid-cols-2 lg:grid-cols-3 gap-7 mb-14">
          {visibleCategories.map((cat) => (
            <div
              key={cat.id}
              className="p-6 rounded-sm bg-[#F5EFE3]/55 border border-[rgba(180,174,164,0.3)]"
            >
              <div className="flex items-center gap-2.5 mb-5 pb-3.5 border-b border-[rgba(180,174,164,0.3)]">
                <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: cat.accent }} />
                <h3 className="font-display font-semibold text-base text-[#1C1B18]">
                  {cat.label}
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <span key={skill} className="skill-chip">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Currently exploring */}
        <div
          ref={exploreRef}
          className="reveal p-7 lg:p-9 rounded-sm"
          style={{ background: '#FDF6D6', border: '1px solid rgba(237,184,42,0.35)' }}
        >
          <div className="flex items-center gap-3 mb-5 flex-wrap">
            <SunflowerMini size={18} />
            <h3 className="font-display font-semibold text-base text-[#1C1B18]">
              Currently exploring &amp; building with
            </h3>
            <span className="font-body text-xs text-[#6E685F] italic">
              — deepening distributed systems &amp; AI engineering
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {EXPLORING_STACK.map((item) => (
              <span
                key={item}
                className="skill-chip"
                style={{ background: '#FFFFFF', borderColor: 'rgba(237,184,42,0.45)', color: '#5C3E18' }}
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
