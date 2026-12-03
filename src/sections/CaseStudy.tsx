import { useEffect, useRef, useState } from 'react';
import { PROFILE, PROJECTS, ProjectItem } from '../data/portfolio';
import { SunflowerDecor, SunflowerMini } from '../components/Sunflower';
import { ArrowRightIcon } from '../components/Icons';

interface CaseStudyProps {
  projectId: string;
  onClose: () => void;
}

type ModalTab = 'overview' | 'architecture';

function CaseStudyContent({
  project,
  activeTab,
  onTabChange,
}: {
  project: ProjectItem;
  activeTab: ModalTab;
  onTabChange: (tab: ModalTab) => void;
}) {
  const detailSections = [
    { label: 'The Problem', content: project.problem },
    { label: 'My Ownership & Role', content: project.role },
    { label: 'Key Engineering Challenge', content: project.challenge },
    { label: 'Outcome', content: project.outcome },
  ];

  return (
    <div className="relative">
      {/* Hero band */}
      <div
        className="relative overflow-hidden px-7 py-9 sm:px-10 sm:py-11"
        style={{ background: project.bgColor }}
      >
        <div className="absolute right-0 top-0 opacity-15 pointer-events-none">
          <SunflowerDecor size={200} />
        </div>

        <div className="relative z-10 max-w-xl pr-8">
          <p className="font-mono-ui text-[11px] tracking-[0.16em] uppercase text-[#5C3E18] mb-2">
            {project.tagline} · Case Study
          </p>
          <h2
            id="case-study-title"
            className="font-display font-extrabold text-2xl sm:text-4xl text-[#1C1B18] tracking-tight leading-tight"
          >
            {project.name}
          </h2>
        </div>

        {/* Interactive modal tabs */}
        <div className="relative z-10 flex flex-wrap gap-2 mt-6" role="tablist" aria-label="Case study view">
          {[
            { id: 'overview' as const, label: 'Case Study Overview' },
            { id: 'architecture' as const, label: 'Architecture & Backend Flow' },
          ].map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onTabChange(tab.id)}
                className="px-4 py-1.5 rounded-full font-mono-ui text-xs transition-colors cursor-pointer border"
                style={{
                  background: active ? '#1C1B18' : 'rgba(255,255,255,0.75)',
                  color: active ? '#FAF7F2' : '#3A3835',
                  borderColor: active ? '#1C1B18' : 'rgba(28,27,24,0.14)',
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Body */}
      <div className="p-7 sm:p-10">
        {activeTab === 'overview' ? (
          <>
            <div className="mb-8 pb-8 border-b border-[rgba(180,174,164,0.28)]">
              <p className="font-mono-ui text-[10px] tracking-[0.15em] text-[#6E685F] uppercase mb-2">
                Overview
              </p>
              <p className="font-body text-base text-[#3A3835] leading-relaxed">
                {project.description}
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-5 mb-8">
              {detailSections.map((sec) => (
                <div
                  key={sec.label}
                  className="p-5 rounded-sm bg-[#F5EFE3] border border-[rgba(180,174,164,0.32)]"
                >
                  <div className="flex items-center gap-2 mb-2.5">
                    <SunflowerMini size={13} />
                    <p className="font-mono-ui text-[10px] tracking-[0.14em] text-[#6E685F] uppercase">
                      {sec.label}
                    </p>
                  </div>
                  <p className="font-body text-sm text-[#3A3835] leading-relaxed">
                    {sec.content}
                  </p>
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="space-y-8 mb-8">
            <div>
              <p className="font-mono-ui text-[10px] tracking-[0.15em] text-[#6E685F] uppercase mb-4">
                Request &amp; Data Pipeline
              </p>
              <div className="grid sm:grid-cols-2 gap-4">
                {project.architectureFlow.map((node) => (
                  <div
                    key={node.step}
                    className="p-5 rounded-sm bg-[#F5EFE3] border border-[rgba(180,174,164,0.32)]"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <span
                        className="font-mono-ui text-xs font-medium px-2 py-0.5 rounded bg-white border border-[rgba(180,174,164,0.3)]"
                        style={{ color: '#5C3E18' }}
                      >
                        {node.step}
                      </span>
                      <h3 className="font-display font-semibold text-base text-[#1C1B18]">
                        {node.layer}
                      </h3>
                    </div>
                    <p className="font-body text-sm text-[#3A3835] leading-relaxed">
                      {node.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-6 rounded-sm bg-[#1C1B18] text-[#FAF7F2]">
              <p className="font-mono-ui text-[10px] tracking-[0.15em] text-[#EDB82A] uppercase mb-3">
                Key Engineering Decisions
              </p>
              <ul className="space-y-2.5">
                {project.engineeringDecisions.map((decision) => (
                  <li key={decision} className="flex items-start gap-3">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#EDB82A] shrink-0" aria-hidden="true" />
                    <span className="font-body text-sm text-[#E5DFD5] leading-relaxed">{decision}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* Tech stack */}
        <div className="mb-8">
          <p className="font-mono-ui text-[10px] tracking-[0.15em] text-[#6E685F] uppercase mb-3">
            Technology Stack
          </p>
          <div className="flex flex-wrap gap-2">
            {project.tech.map((tech) => (
              <span key={tech} className="skill-chip">
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div
          className="p-7 rounded-sm text-center"
          style={{ background: project.bgColor, border: `1px solid ${project.accentColor}40` }}
        >
          <p className="font-display font-semibold text-lg text-[#1C1B18] mb-1">
            Hiring for a backend-heavy full-stack role?
          </p>
          <p className="font-body text-sm text-[#5A5450] mb-5">
            Happy to walk through the architecture, trade-offs, and code standards on a technical call.
          </p>
          <a
            href={`mailto:${PROFILE.email}?subject=Discussion%20regarding%20${encodeURIComponent(project.name)}`}
            className="btn btn-dark"
          >
            Email Shamna
            <ArrowRightIcon />
          </a>
        </div>
      </div>
    </div>
  );
}

export function CaseStudyModal({ projectId, onClose }: CaseStudyProps) {
  const project = PROJECTS.find((p) => p.id === projectId);
  const [activeTab, setActiveTab] = useState<ModalTab>('overview');
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setActiveTab('overview');
  }, [projectId]);

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handler);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handler);
      previouslyFocused?.focus();
    };
  }, [onClose]);

  if (!project) return null;

  return (
    <div
      className="modal-backdrop fixed inset-0 z-50 flex items-start justify-center overflow-y-auto no-scroll"
      style={{ background: 'rgba(28,27,24,0.72)', backdropFilter: 'blur(6px)', padding: '2rem 1rem' }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
    >
      <div className="modal-panel relative w-full max-w-3xl rounded-sm overflow-hidden shadow-2xl bg-[#FAF7F2]">
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full flex items-center justify-center bg-[rgba(28,27,24,0.1)] hover:bg-[rgba(28,27,24,0.18)] text-[#1C1B18] transition-colors cursor-pointer"
          aria-label="Close case study"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
            <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>

        <CaseStudyContent
          project={project}
          activeTab={activeTab}
          onTabChange={setActiveTab}
        />
      </div>
    </div>
  );
}
