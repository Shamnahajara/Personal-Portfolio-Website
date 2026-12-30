import { useState } from 'react';
import { formatDisplayUrl, PROJECTS, ProjectItem } from '../data/portfolio';
import { ArrowRightIcon, ExternalLinkIcon } from '../components/Icons';

type ProjectFilter = 'all' | ProjectItem['domain'];

const FILTERS: { id: ProjectFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'crm', label: 'Multi-tenant SaaS' },
  { id: 'healthtech', label: 'HealthTech' },
  { id: 'automation', label: 'Automation' },
];

function PipelineDiagram({ project }: { project: ProjectItem }) {
  return (
    <div className="p-6 lg:p-8 bg-[#FAF7F2] border-t lg:border-t-0 lg:border-l border-[rgba(28,27,24,0.12)] flex flex-col justify-center">
      <p className="font-mono-ui text-xs text-[#6B655C] mb-5">
        Request &amp; data pipeline
      </p>

      <ol className="relative space-y-5">
        <span
          className="absolute left-[7px] top-2 bottom-2 w-px bg-[rgba(28,27,24,0.18)]"
          aria-hidden="true"
        />
        {project.architectureFlow.map((node) => (
          <li key={node.step} className="relative pl-7">
            <span
              className="absolute left-0 top-1.5 w-[15px] h-[15px] rounded-full bg-[#FFFFFF] border-2 border-[#C79210] flex items-center justify-center"
              aria-hidden="true"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#C79210]" />
            </span>
            <div className="flex items-baseline gap-2 mb-0.5">
              <span className="font-mono-ui text-xs text-[#7A5010] shrink-0">
                {node.step}
              </span>
              <span className="font-body font-medium text-sm text-[#1C1B18]">
                {node.layer}
              </span>
            </div>
            <p className="font-body text-xs sm:text-sm text-[#4A453D] leading-relaxed">
              {node.detail}
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}

interface ProjectsProps {
  onOpenCase: (id: string) => void;
}

export function Projects({ onOpenCase }: ProjectsProps) {
  const [filter, setFilter] = useState<ProjectFilter>('all');

  const visibleProjects =
    filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.domain === filter);

  const featured = filter === 'all' ? visibleProjects[0] : undefined;
  const gridItems = filter === 'all' ? visibleProjects.slice(1) : visibleProjects;

  return (
    <section id="projects" className="w-full py-16 lg:py-24 bg-[#FFFFFF]">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="section-label mb-2">Selected work</p>
            <h2 className="section-title text-[#1C1B18]">Production systems built</h2>
          </div>

          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects">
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

        {/* Flagship card with hard-offset ochre shadow (calgary reference) */}
        {featured && (
          <article className="rounded-xl overflow-hidden bg-[#FFFFFF] border border-[rgba(28,27,24,0.16)] card-offset-accent grid lg:grid-cols-[1.08fr_0.92fr] mb-12">
            <div className="p-6 lg:p-8 flex flex-col justify-between gap-6">
              <div>
                <p className="font-mono-ui text-xs text-[#7A5010] mb-2">
                  {featured.num} · {featured.tagline}
                </p>
                <h3 className="font-display font-medium text-2xl lg:text-3xl text-[#1C1B18] tracking-tight mb-3">
                  {featured.name}
                </h3>
                <p className="font-body text-sm sm:text-base text-[#4A453D] leading-relaxed mb-5">
                  {featured.description}
                </p>
                <p className="font-body text-sm text-[#4A453D] leading-relaxed">
                  <strong className="font-medium text-[#1C1B18]">Engineering challenge:</strong>{' '}
                  {featured.challenge}
                </p>
              </div>

              <div className="space-y-4 pt-5 border-t border-[rgba(28,27,24,0.12)]">
                <p className="font-mono-ui text-xs text-[#6B655C] leading-relaxed">
                  {featured.tech.join(' · ')}
                </p>
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => onOpenCase(featured.id)}
                    className="inline-flex items-center gap-2 font-body font-medium text-sm text-[#1C1B18] hover:text-[#7A5010] transition-colors cursor-pointer"
                  >
                    <span>Read case study</span>
                    <ArrowRightIcon />
                  </button>
                  {featured.liveUrl && (
                    <a
                      href={featured.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 font-mono-ui text-xs text-[#4A453D] hover:text-[#1C1B18] transition-colors"
                    >
                      <span>{formatDisplayUrl(featured.liveUrl)}</span>
                      <ExternalLinkIcon />
                    </a>
                  )}
                </div>
              </div>
            </div>

            <PipelineDiagram project={featured} />
          </article>
        )}

        {/* Secondary / filtered project cards */}
        <div className={`grid gap-8 ${gridItems.length > 1 ? 'md:grid-cols-2' : 'max-w-3xl'}`}>
          {gridItems.map((project) => (
            <article
              key={project.id}
              className="rounded-xl bg-[#FAF7F2] border border-[rgba(28,27,24,0.14)] p-6 lg:p-8 card-offset flex flex-col justify-between gap-6"
            >
              <div>
                <p className="font-mono-ui text-xs text-[#7A5010] mb-2">
                  {project.num} · {project.tagline}
                </p>
                <h3 className="font-display font-medium text-2xl text-[#1C1B18] tracking-tight mb-3">
                  {project.name}
                </h3>
                <p className="font-body text-sm sm:text-base text-[#4A453D] leading-relaxed mb-4">
                  {project.description}
                </p>
                <p className="font-body text-sm text-[#4A453D] leading-relaxed mb-5">
                  <strong className="font-medium text-[#1C1B18]">Key challenge:</strong>{' '}
                  {project.challenge}
                </p>

                <ol className="space-y-2 border-l-2 border-[#E0AC24] pl-4">
                  {project.architectureFlow.map((node) => (
                    <li key={node.step} className="text-xs sm:text-sm text-[#4A453D] leading-snug">
                      <span className="font-mono-ui text-xs text-[#7A5010] mr-2">{node.step}</span>
                      <span className="font-medium text-[#1C1B18]">{node.layer}:</span>{' '}
                      {node.detail}
                    </li>
                  ))}
                </ol>
              </div>

              <div className="space-y-3 pt-4 border-t border-[rgba(28,27,24,0.12)]">
                <p className="font-mono-ui text-xs text-[#6B655C] leading-relaxed">
                  {project.tech.join(' · ')}
                </p>
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => onOpenCase(project.id)}
                    className="inline-flex items-center gap-2 font-body font-medium text-sm text-[#1C1B18] hover:text-[#7A5010] transition-colors cursor-pointer"
                  >
                    <span>Read case study</span>
                    <ArrowRightIcon />
                  </button>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 font-mono-ui text-xs text-[#4A453D] hover:text-[#1C1B18] transition-colors"
                    >
                      <span>{formatDisplayUrl(project.liveUrl)}</span>
                      <ExternalLinkIcon />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
