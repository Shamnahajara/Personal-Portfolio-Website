import { PROFILE } from '../data/portfolio';

const PROFILE_DETAILS = [
  { label: 'Role', value: 'Full-stack engineer (Backend-heavy)' },
  { label: 'Experience', value: '3+ years (Dec 2023 – Present)' },
  { label: 'Base', value: PROFILE.location },
  { label: 'Availability', value: 'Open to full-time roles' },
  { label: 'Working mode', value: 'Remote or onsite' },
  { label: 'Core stack', value: 'Node.js, TypeScript, MongoDB, Next.js' },
];

export function About() {
  return (
    <section id="about" className="w-full py-16 lg:py-24 bg-[#FFFFFF]">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-12 lg:gap-16 items-start">
          <div>
            <p className="section-label mb-2">About</p>
            <h2 className="section-title text-[#1C1B18] mb-6">
              Behind the systems
            </h2>
            <div className="space-y-4 font-body text-base text-[#4A453D] leading-[1.7] max-w-[40rem]">
              <p>
                I am a software engineer with a backend foundation and 3+ years of experience building commercial SaaS products used by business teams every day. I focus on predictable data models, clear API boundaries, and interfaces that keep complex operational workflows straightforward.
              </p>
              <p>
                My strength is owning the core engine that keeps a product dependable: RESTful API design in Node.js and TypeScript, JWT authentication and RBAC, multi-tenant MongoDB modelling, WebSocket real-time alerts, and third-party payment or document pipelines. I also deliver features end to end in Next.js and React.
              </p>
            </div>
          </div>

          {/* Cvio-inspired clean CV metadata grid */}
          <dl className="bg-[#FAF7F2] border border-[rgba(28,27,24,0.14)] rounded-xl p-6 lg:p-8 card-offset grid sm:grid-cols-2 gap-x-6 gap-y-5">
            {PROFILE_DETAILS.map((item) => (
              <div key={item.label} className="pb-4 border-b border-[rgba(28,27,24,0.1)]">
                <dt className="font-mono-ui text-xs text-[#6B655C] mb-1">
                  {item.label}
                </dt>
                <dd className="font-body font-medium text-sm text-[#1C1B18] leading-snug">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
