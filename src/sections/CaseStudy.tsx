import { useEffect, useRef, useState } from 'react';
import { formatDisplayUrl, PROFILE, PROJECTS, ProjectItem } from '../data/portfolio';
import { ArrowRightIcon, CloseIcon, ExternalLinkIcon } from '../components/Icons';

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
    { label: 'The problem', content: project.problem },
    { label: 'Ownership & role', content: project.role },
    { label: 'Key engineering challenge', content: project.challenge },
    { label: 'Outcome', content: project.outcome },
  ];

  return (
    <div>
      <div className="px-6 py-8 sm:px-8 bg-[#F3EEE4] border-b border-[rgba(28,27,24,0.1)]">
        <div className="max-w-xl pr-10">
          <p className="font-mono-ui text-xs text-[#7A5010] mb-2">
            {project.tagline} · Case study
          </p>
          <h2
            id="case-study-title"
            className="font-display font-medium text-2xl sm:text-3xl text-[#1C1B18] tracking-tight leading-tight"
          >
            {project.name}
          </h2>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 mt-6">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Case study view">
            {[
              { id: 'overview' as const, label: 'Overview' },
              { id: 'architecture' as const, label: 'Architecture & flow' },
            ].map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onTabChange(tab.id)}
                  className="h-9 px-4 rounded-lg font-body font-medium text-sm transition-[background-color,color,border-color] duration-150 cursor-pointer border"
                  style={{
                    background: active ? '#1C1B18' : '#FAF7F2',
                    color: active ? '#FAF7F2' : '#4A453D',
                    borderColor: active ? '#1C1B18' : 'rgba(28, 27, 24, 0.14)',
                  }}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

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

      <div className="p-6 sm:p-8 space-y-8">
        {activeTab === 'overview' ? (
          <>
            <p className="font-body text-base text-[#4A453D] leading-relaxed pb-6 border-b border-[rgba(28,27,24,0.1)]">
              {project.description}
            </p>

            <dl className="grid sm:grid-cols-2 gap-x-8 gap-y-6">
              {detailSections.map((sec) => (
                <div key={sec.label} className="pt-4 border-t border-[rgba(28,27,24,0.1)]">
                  <dt className="font-mono-ui text-xs text-[#7A5010] mb-1.5">
                    {sec.label}
                  </dt>
                  <dd className="font-body text-sm text-[#4A453D] leading-relaxed">
                    {sec.content}
                  </dd>
                </div>
              ))}
            </dl>
          </>
        ) : (
          <div className="space-y-8">
            <ol className="relative space-y-5">
              <span
                className="absolute left-[7px] top-2 bottom-2 w-px bg-[rgba(28,27,24,0.16)]"
                aria-hidden="true"
              />
              {project.architectureFlow.map((node) => (
                <li key={node.step} className="relative pl-7">
                  <span
                    className="absolute left-0 top-1.5 w-[15px] h-[15px] rounded-full bg-[#FAF7F2] border border-[#C79210] flex items-center justify-center"
                    aria-hidden="true"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C79210]" />
                  </span>
                  <div className="flex items-baseline gap-2 mb-0.5">
                    <span className="font-mono-ui text-xs text-[#7A5010] shrink-0">
                      {node.step}
                    </span>
                    <h3 className="font-body font-medium text-sm text-[#1C1B18]">
                      {node.layer}
                    </h3>
                  </div>
                  <p className="font-body text-sm text-[#4A453D] leading-relaxed">
                    {node.detail}
                  </p>
                </li>
              ))}
            </ol>

            <div className="p-6 rounded-xl bg-[#161513] text-[#EFE9DE]">
              <p className="font-mono-ui text-xs text-[#E8B838] mb-3">
                Key engineering decisions
              </p>
              <ul className="space-y-3">
                {project.engineeringDecisions.map((decision) => (
                  <li key={decision} className="flex items-start gap-3">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#E8B838] shrink-0" aria-hidden="true" />
                    <span className="font-body text-sm text-[#B5ADA2] leading-relaxed">{decision}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        <p className="font-mono-ui text-xs text-[#6B655C] pt-4 border-t border-[rgba(28,27,24,0.1)] leading-relaxed">
          Stack: {project.tech.join(' · ')}
        </p>

        <div className="p-6 rounded-xl bg-[#F3EEE4] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="font-display font-medium text-lg text-[#1C1B18] mb-1">
              Hiring for a backend-heavy full-stack role?
            </p>
            <p className="font-body text-sm text-[#4A453D]">
              Happy to walk through the architecture and trade-offs on a call.
            </p>
          </div>
          <a
            href={`mailto:${PROFILE.email}?subject=Discussion%20regarding%20${encodeURIComponent(project.name)}`}
            className="btn btn-primary shrink-0"
          >
            <span>Email Shamna</span>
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
      className="modal-backdrop fixed inset-0 z-50 flex items-start justify-center overflow-y-auto no-scroll p-4 sm:p-8"
      style={{ background: 'rgba(22, 21, 19, 0.72)' }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
    >
      <div
        className="modal-panel relative w-full max-w-3xl rounded-2xl overflow-hidden bg-[#FAF7F2] border border-[rgba(28,27,24,0.1)]"
        style={{ boxShadow: '0 8px 24px rgba(22, 21, 19, 0.16)' }}
      >
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 z-20 w-9 h-9 rounded-lg flex items-center justify-center bg-[#FAF7F2] border border-[rgba(28,27,24,0.14)] hover:bg-[#EFE9DF] text-[#1C1B18] transition-colors cursor-pointer"
          aria-label="Close case study"
        >
          <CloseIcon size={16} />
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
