import { useState } from 'react';
import { PROJECTS, ProjectItem } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';
import { ArrowRightIcon } from '../components/Icons';

function ProjectArchitecturePreview({ project }: { project: ProjectItem }) {
  return (
    <div
      className="relative p-5 sm:p-6 flex flex-col justify-between h-full overflow-hidden"
      style={{ background: project.bgColor }}
    >
      <div className="flex items-center justify-between gap-2 mb-4">
        <span
          className="font-display font-extrabold text-3xl leading-none tracking-tight"
          style={{ color: project.accentColor, opacity: 0.35 }}
        >
          {project.num}
        </span>
        <span className="font-mono-ui text-[10px] uppercase tracking-[0.14em] px-2.5 py-1 rounded-full bg-white/75 text-[#3A3835] border border-[rgba(28,27,24,0.08)]">
          System Pipeline
        </span>
      </div>

      {/* Mini 4-step architecture pipeline */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 relative z-10">
        {project.architectureFlow.map((node) => (
          <div
            key={node.step}
            className="p-2.5 rounded-sm bg-white/85 border border-[rgba(28,27,24,0.08)] shadow-[0_1px_2px_rgba(28,27,24,0.03)]"
          >
            <div className="flex items-center gap-1.5 mb-0.5">
              <span
                className="font-mono-ui text-[10px] font-medium"
                style={{ color: project.accentColor }}
              >
                {node.step}
              </span>
              <span className="font-mono-ui text-[10px] font-medium text-[#1C1B18] truncate">
                {node.layer}
              </span>
            </div>
            <p className="font-body text-[11px] text-[#5A5450] leading-snug line-clamp-2">
              {node.detail}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

function ProjectCard({
  project,
  featured,
  onOpen,
}: {
  project: ProjectItem;
  featured: boolean;
  onOpen: (id: string) => void;
}) {
  const [hovered, setHovered] = useState(false);
  const ref = useReveal();

  return (
    <article
      ref={ref}
      className={`reveal proj-card rounded-sm overflow-hidden bg-[#FAF7F2] border border-[rgba(180,174,164,0.35)] transition-shadow duration-300 hover:shadow-md ${
        featured ? 'md:col-span-2 grid md:grid-cols-[1.05fr_0.95fr]' : 'flex flex-col'
      }`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Visual architecture preview */}
      <div className={`relative ${featured ? 'order-1 md:order-2 min-h-[240px]' : 'min-h-[210px]'}`}>
        <ProjectArchitecturePreview project={project} />
        <div
          className="absolute bottom-0 left-0 h-0.5 transition-all duration-500"
          style={{ width: hovered ? '100%' : '0%', background: project.accentColor }}
        />
      </div>

      {/* Info */}
      <div className={`p-6 lg:p-8 flex flex-col justify-between ${featured ? 'order-2 md:order-1' : 'flex-1'}`}>
        <div>
          <p
            className="font-mono-ui text-[11px] uppercase tracking-[0.14em] mb-2"
            style={{ color: '#7A5010' }}
          >
            {project.tagline}
          </p>

          <h3
            className="font-display font-bold text-xl lg:text-2xl text-[#1C1B18] tracking-tight mb-3 transition-transform duration-300"
            style={{ transform: hovered ? 'translateX(3px)' : 'translateX(0)' }}
          >
            {project.name}
          </h3>

          <p className="font-body text-sm text-[#5A5450] leading-relaxed mb-4">
            {project.description}
          </p>

          {/* Engineering challenge callout */}
          <div
            className="p-3.5 rounded-sm mb-5"
            style={{ background: '#F5EFE3', borderLeft: `2px solid ${project.accentColor}` }}
          >
            <p className="font-mono-ui text-[10px] tracking-[0.12em] text-[#6E685F] uppercase mb-1">
              Key engineering challenge
            </p>
            <p className="font-body text-xs sm:text-[0.82rem] text-[#3A3835] leading-relaxed">
              {project.challenge}
            </p>
          </div>
        </div>

        <div>
          <div className="flex flex-wrap gap-1.5 mb-5">
            {project.tech.slice(0, featured ? 7 : 5).map((tech) => (
              <span key={tech} className="skill-chip" style={{ fontSize: '0.65rem', padding: '0.22rem 0.6rem' }}>
                {tech}
              </span>
            ))}
            {project.tech.length > (featured ? 7 : 5) && (
              <span className="skill-chip" style={{ fontSize: '0.65rem', padding: '0.22rem 0.6rem' }}>
                +{project.tech.length - (featured ? 7 : 5)}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => onOpen(project.id)}
            className="inline-flex items-center gap-2 font-body font-medium text-sm text-[#1C1B18] hover:text-[#7A5010] transition-colors cursor-pointer group"
          >
            <span>Inspect case study &amp; architecture</span>
            <ArrowRightIcon size={12} className="transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </article>
  );
}

interface ProjectsProps {
  onOpenCase: (id: string) => void;
}

export function Projects({ onOpenCase }: ProjectsProps) {
  const ref = useReveal();

  return (
    <section id="projects" className="py-24 lg:py-32 bg-[#FAF7F2]">
      <div className="max-w-[1320px] mx-auto px-6 lg:px-12">
        <div ref={ref} className="reveal mb-14">
          <p className="section-eyebrow mb-4">05 — Case Studies</p>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <h2 className="section-title text-[#1C1B18]">Production systems built</h2>
            <p className="font-body text-sm text-[#6E685F] max-w-sm leading-relaxed">
              Commercial SaaS and automation platforms shipped in production — open any project to inspect its architecture flow and engineering decisions.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {PROJECTS.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              featured={index === 0}
              onOpen={onOpenCase}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
