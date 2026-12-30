import { useState } from 'react';
import { EXPLORING_STACK, SKILL_CATEGORIES, SkillCategory } from '../data/portfolio';

type FilterGroup = 'all' | SkillCategory['group'];

const FILTERS: { id: FilterGroup; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'backend', label: 'Backend & data' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'infra', label: 'Infra & integrations' },
];

export function Skills() {
  const [filter, setFilter] = useState<FilterGroup>('all');

  const visibleCategories =
    filter === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.group === filter);

  return (
    <section id="skills" className="w-full py-16 lg:py-24 bg-[#FFFFFF]">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <div>
            <p className="section-label mb-2">Stack</p>
            <h2 className="section-title text-[#1C1B18]">
              Production capabilities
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
                  className="h-9 px-3.5 rounded-md font-body font-medium text-sm border transition-[background-color,color,border-color] duration-150 cursor-pointer"
                  style={{
                    background: active ? '#1C1B18' : 'transparent',
                    color: active ? '#FAF7F2' : '#4A453D',
                    borderColor: active ? '#1C1B18' : 'rgba(28, 27, 24, 0.16)',
                  }}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="border-t border-[rgba(28,27,24,0.14)]">
          {visibleCategories.map((cat) => (
            <div
              key={cat.id}
              className="py-5 border-b border-[rgba(28,27,24,0.1)] grid sm:grid-cols-[260px_1fr] gap-2 sm:gap-8 items-baseline"
            >
              <h3 className="font-display font-medium text-base text-[#1C1B18]">
                {cat.label}
              </h3>
              <p className="font-body text-sm sm:text-base text-[#4A453D] leading-relaxed">
                {cat.skills.join(', ')}
              </p>
            </div>
          ))}

          <div className="py-5 border-b border-[rgba(28,27,24,0.1)] grid sm:grid-cols-[260px_1fr] gap-2 sm:gap-8 items-baseline">
            <h3 className="font-display font-medium text-base text-[#7A5010]">
              Currently exploring
            </h3>
            <p className="font-body text-sm sm:text-base text-[#4A453D] leading-relaxed">
              {EXPLORING_STACK.join(', ')}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
