import type { InterestIconName } from '../components/Icons';

export interface ProfileInfo {
  name: string;
  brand: string;
  roleTitle: string;
  experienceSummary: string;
  location: string;
  availability: string;
  email: string;
  linkedin: string;
  github: string;
  portraitPath: string;
}

export interface QuickFact {
  label: string;
  value: string;
  detail: string;
}

export interface ArchitectureDomain {
  id: string;
  num: string;
  title: string;
  subtitle: string;
  summary: string;
  whatIDesign: string[];
  safeguards: string;
  stack: string[];
}

export interface WorkingPrinciple {
  num: string;
  title: string;
  body: string;
}

export interface SkillCategory {
  id: string;
  label: string;
  group: 'backend' | 'frontend' | 'infra';
  skills: string[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  employmentType: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  tech: string[];
}

export interface ArchitectureStep {
  step: string;
  layer: string;
  detail: string;
}

export interface ProjectItem {
  id: string;
  num: string;
  name: string;
  tagline: string;
  domain: 'crm' | 'healthtech' | 'automation';
  liveUrl?: string;
  description: string;
  problem: string;
  role: string;
  challenge: string;
  outcome: string;
  tech: string[];
  architectureFlow: ArchitectureStep[];
  engineeringDecisions: string[];
}

export function formatDisplayUrl(url: string): string {
  return url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
}

export interface InterestItem {
  icon: InterestIconName;
  label: string;
  sub: string;
}

export const PROFILE: ProfileInfo = {
  name: 'Hajarathu Shamna',
  brand: 'Shamna',
  roleTitle: 'Full-stack software engineer · Backend-heavy (MERN)',
  experienceSummary: '3+ years building production SaaS',
  location: 'Kerala, India',
  availability: 'Open to full-time backend and MERN roles · Remote or onsite',
  email: 'shamnahajara@gmail.com',
  linkedin: 'https://www.linkedin.com/in/hajarathu-shamna-755122273/',
  github: 'https://github.com/Shamnahajara',
  portraitPath: `${import.meta.env.BASE_URL}images/portfolio-portrait.png`,
};

export const HERO_QUICK_FACTS: QuickFact[] = [
  {
    label: 'Experience',
    value: '3+ Years',
    detail: 'Dec 2023 – Present · Production SaaS',
  },
  {
    label: 'Primary Stack',
    value: 'MERN + TS',
    detail: 'Node.js, Express, MongoDB, React, Next.js',
  },
  {
    label: 'Backend Depth',
    value: 'APIs, Cache & Auth',
    detail: 'Multi-tenancy, JWT/RBAC, Redis, BullMQ, Zod',
  },
  {
    label: 'Quality & Ops',
    value: 'Tested & Deployed',
    detail: 'Jest/Vitest, Supertest, AWS EC2, Docker, Nginx',
  },
];

export const ABOUT_TAGS = [
  'Backend-Heavy Full-Stack',
  'MERN & TypeScript',
  'Multi-Tenant SaaS',
  'REST API & Schema Design',
  'Redis & BullMQ Queues',
  'JWT, RBAC & API Security',
  'Jest / Vitest / Supertest',
  'Kerala · Remote & Onsite',
];

export const ARCHITECTURE_DOMAINS: ArchitectureDomain[] = [
  {
    id: 'apis',
    num: '01',
    title: 'API Design, Validation & Testing',
    subtitle: 'Node.js · Express · TypeScript · Zod · Swagger · Jest',
    summary:
      'Structuring predictable, layered backend services with strict request validation, OpenAPI documentation, and automated integration tests.',
    whatIDesign: [
      'Versioned REST endpoints documented with Swagger / OpenAPI contracts',
      'Schema validation pipelines using Zod / Joi before data reaches service logic',
      'Unit and API integration test suites using Jest, Vitest, and Supertest',
    ],
    safeguards:
      'Consistent HTTP status semantics, strict payload validation before database writes, and regression coverage across critical endpoints.',
    stack: ['Node.js', 'TypeScript', 'Express.js', 'Zod / Joi', 'Swagger / OpenAPI', 'Jest / Vitest', 'Supertest'],
  },
  {
    id: 'auth',
    num: '02',
    title: 'Auth, RBAC & API Security',
    subtitle: 'JWT · RBAC · Rate Limiting · Helmet · CORS',
    summary:
      'Hardening multi-tenant SaaS APIs so every organisation and staff role only reaches authorised routes, tenants, and payloads.',
    whatIDesign: [
      'Stateless JWT authentication paired with Google OAuth flows',
      'Granular role-based access control (RBAC) enforced at middleware and query level',
      'API hardening with rate limiting, Helmet headers, strict CORS, and input sanitisation',
    ],
    safeguards:
      'Never trusting client-supplied role or tenant identifiers; deriving scope from verified tokens and defending endpoints against abuse.',
    stack: ['JWT', 'RBAC', 'Google OAuth', 'Rate Limiting', 'Helmet & CORS', 'Multi-Tenant SaaS'],
  },
  {
    id: 'database',
    num: '03',
    title: 'MongoDB Modelling, Redis & Performance',
    subtitle: 'MongoDB · Mongoose · Redis · PostgreSQL · MySQL',
    summary:
      'Designing schemas, compound indexes, and caching layers around real query patterns so data growth does not degrade API latency.',
    whatIDesign: [
      'Compound indexes aligned with high-frequency filter and sort paths',
      'Aggregation pipelines and Redis caching for hot read paths and session/rate state',
      'Audit-ready record versioning and schema validation for compliance workflows',
    ],
    safeguards:
      'Avoiding unbounded document growth, validating references at write time, and invalidating cache keys predictably on writes.',
    stack: ['MongoDB', 'Mongoose', 'Redis', 'Aggregation Pipelines', 'Indexing', 'PostgreSQL', 'MySQL'],
  },
  {
    id: 'realtime',
    num: '04',
    title: 'Real-Time, Queues & Batch Pipelines',
    subtitle: 'WebSockets · BullMQ · Cron Jobs · Webhooks',
    summary:
      'Handling asynchronous, high-stakes workloads reliably — from emergency care alerts and background job queues to payment webhooks and CSV imports.',
    whatIDesign: [
      'WebSocket channels for instant staff alerts and live CRM activity updates',
      'Background job queues and scheduled workflows using BullMQ and cron jobs',
      'CSV deduplication pipelines and payment webhook verification (Razorpay, Stripe, PayPal)',
    ],
    safeguards:
      'Idempotent webhook & job execution, deduplication keys on imports, and fallback state checks before releasing paid deliverables.',
    stack: ['WebSockets', 'BullMQ', 'Cron Jobs', 'CSV Processing', 'Razorpay', 'Stripe', 'PayPal'],
  },
  {
    id: 'infra',
    num: '05',
    title: 'Full-Stack Delivery & Production Infra',
    subtitle: 'Next.js App Router · React · TanStack Query · Docker · EC2',
    summary:
      'Owning features from database schema to deployed UI with modern React data fetching, containerised builds, and reliable server operations.',
    whatIDesign: [
      'Next.js App Router & React interfaces powered by TanStack Query and React Hook Form',
      'Dockerised deployments behind Nginx reverse proxies managed with PM2 on AWS EC2',
      'Environment configuration, media optimisation via Cloudinary, and CI/CD workflows',
    ],
    safeguards:
      'Zero-surprise deployments through environment parity, structured error states, and clean client-server cache synchronisation.',
    stack: ['Next.js App Router', 'React', 'TanStack Query', 'React Hook Form', 'AWS EC2', 'Docker', 'Nginx', 'PM2'],
  },
];

export const WORKING_PRINCIPLES: WorkingPrinciple[] = [
  {
    num: '01',
    title: 'Understand the domain first',
    body: 'Knowing why a workflow exists prevents over-engineering and surfaces edge cases before a line of schema or API code is written.',
  },
  {
    num: '02',
    title: 'Keep systems maintainable',
    body: 'Clear module boundaries, readable TypeScript contracts, and predictable data flows matter more than clever one-liners.',
  },
  {
    num: '03',
    title: 'Own the full lifecycle',
    body: 'From MongoDB indexes and Express middleware to React UI and Nginx deployment, end-to-end ownership keeps delivery fast.',
  },
  {
    num: '04',
    title: 'Keep sharpening the craft',
    body: 'Expanding beyond core MERN into Fastify, microservices architecture, structured observability, and practical AI agent workflows.',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'backend',
    label: 'Backend & APIs',
    group: 'backend',
    skills: [
      'Node.js',
      'TypeScript',
      'Express.js',
      'REST APIs',
      'Zod / Joi Validation',
      'Swagger / OpenAPI',
      'WebSockets',
      'Cron Jobs',
      'Multi-Tenant SaaS',
      'Server Architecture',
    ],
  },
  {
    id: 'database',
    label: 'Database, Caching & Queues',
    group: 'backend',
    skills: [
      'MongoDB',
      'Mongoose',
      'Redis',
      'BullMQ',
      'PostgreSQL',
      'MySQL',
      'Schema Design',
      'Aggregation Pipelines',
      'Indexing & Optimisation',
    ],
  },
  {
    id: 'testing-security',
    label: 'Testing & Security',
    group: 'backend',
    skills: [
      'Jest',
      'Vitest',
      'Supertest',
      'Unit & API Integration Testing',
      'JWT Auth',
      'RBAC',
      'Rate Limiting',
      'Helmet & CORS',
      'Input Sanitisation',
    ],
  },
  {
    id: 'frontend',
    label: 'Frontend (MERN / Next.js)',
    group: 'frontend',
    skills: [
      'Next.js (App Router)',
      'React',
      'TypeScript',
      'JavaScript (ES6+)',
      'TanStack Query',
      'React Hook Form',
      'Redux Toolkit',
      'Tailwind CSS',
      'Responsive UI',
    ],
  },
  {
    id: 'devops',
    label: 'DevOps & Production',
    group: 'infra',
    skills: [
      'AWS EC2',
      'Docker',
      'Nginx',
      'PM2',
      'CI/CD',
      'Git & GitHub',
      'Environment Config',
      'Deployment Automation',
      'Server Monitoring',
    ],
  },
  {
    id: 'integrations',
    label: 'Payments & Integrations',
    group: 'infra',
    skills: [
      'Stripe',
      'Razorpay',
      'PayPal',
      'Cloudinary',
      'Google OAuth',
      'Mapbox',
      'Multer',
      'Webhook Handling',
      'Third-Party APIs',
    ],
  },
];

export const EXPLORING_STACK = [
  'Fastify',
  'System Design',
  'Microservices',
  'Structured Logging (Pino / Winston)',
  'Observability & Sentry',
  'AI Agents',
  'LLM Workflows',
  'MCP',
  'RAG',
  'Vector Stores',
];

export const MARQUEE_TECHS = [
  'Node.js',
  'TypeScript',
  'Express.js',
  'MongoDB',
  'Mongoose',
  'Redis',
  'BullMQ',
  'Next.js',
  'React',
  'TanStack Query',
  'Zod',
  'Swagger / OpenAPI',
  'Jest & Vitest',
  'Supertest',
  'PostgreSQL',
  'MySQL',
  'JWT Auth',
  'RBAC',
  'WebSockets',
  'AWS EC2',
  'Docker',
  'Nginx',
  'PM2',
  'Stripe',
  'Razorpay',
  'Tailwind CSS',
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'i4',
    company: 'I4interface',
    role: 'Full Stack Developer',
    employmentType: 'Full-time',
    period: 'Dec 2023 – Present',
    location: 'Kerala, India · Remote',
    summary:
      'Leading end-to-end development of scalable SaaS applications — backend architecture, RESTful API design, database modelling, and frontend integration — for real business clients. Transformed internal tools into commercial multi-tenant SaaS products.',
    highlights: [
      'Converted an internal Lead Management CRM into a commercial multi-tenant SaaS product deployed across multiple client organisations',
      'Optimised MongoDB queries, aggregation pipelines, and indexing strategies to measurably improve API response latency',
      'Designed secure JWT authentication and granular role-based access control (RBAC) across multi-role workflows',
      'Built real-time staff alert systems using WebSockets to reduce emergency notification delays in a healthcare platform',
      'Engineered a dynamic CSV ingestion engine with automated deduplication to maintain high data integrity',
      'Designed structured MongoDB schemas and server-side validation logic to streamline care-home administrative workflows',
      'Integrated Stripe, Razorpay, PayPal, Cloudinary, Google OAuth, Mapbox, and external astrology APIs',
      'Mentored junior developers through code reviews and maintainable backend architecture practices',
    ],
    tech: [
      'Node.js',
      'TypeScript',
      'Express.js',
      'Next.js',
      'React',
      'MongoDB',
      'Mongoose',
      'JWT',
      'RBAC',
      'WebSockets',
      'REST APIs',
      'AWS EC2',
      'Docker',
      'Nginx',
      'PM2',
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'crm',
    num: '01',
    name: 'Lead Management CRM (SaaS)',
    tagline: 'Multi-Tenant SaaS · Flagship',
    domain: 'crm',
    liveUrl: 'https://leads.i4interface.com',
    description:
      'Architected and delivered a multi-tenant sales CRM for managing the full lead lifecycle across client organisations — from CSV intake and automated assignment to follow-up tracking and reporting.',
    problem:
      'The previous workflow relied on scattered spreadsheets and message threads, creating missed follow-ups, unclear lead ownership, and zero team visibility.',
    role:
      'Owned the backend architecture and core product workflows, including multi-tenant data modelling, JWT + RBAC authentication, assignment logic, REST APIs, and full-stack Next.js delivery.',
    challenge:
      'Designing a reliable CSV ingestion and deduplication pipeline for high-volume imports while enforcing tenant isolation and keeping production workflows responsive.',
    outcome:
      'Replaced fragmented manual processes with a commercial multi-tenant SaaS deployed across multiple client organisations with real-time assignment visibility.',
    tech: [
      'Node.js',
      'TypeScript',
      'Express.js',
      'Next.js',
      'MongoDB',
      'Mongoose',
      'JWT',
      'RBAC',
      'WebSockets',
      'CSV Processing',
    ],
    architectureFlow: [
      {
        step: '01',
        layer: 'Client & Edge',
        detail: 'Next.js dashboard sends authenticated requests & CSV batches over HTTPS',
      },
      {
        step: '02',
        layer: 'Auth & Tenant Guard',
        detail: 'Express middleware verifies JWT and binds organisation tenant scope + RBAC permissions',
      },
      {
        step: '03',
        layer: 'Ingestion & Rules',
        detail: 'CSV parser validates rows, runs automated deduplication, and executes assignment rules',
      },
      {
        step: '04',
        layer: 'Persistence & Realtime',
        detail: 'Indexed MongoDB collections persist leads while WebSockets broadcast instant updates to agents',
      },
    ],
    engineeringDecisions: [
      'Enforced tenant isolation in backend query middleware rather than relying on frontend filters.',
      'Normalised lead deduplication keys during CSV ingestion to prevent duplicate follow-ups across campaigns.',
      'Added compound MongoDB indexes on tenant, status, and assignee fields for fast filtered pipelines.',
    ],
  },
  {
    id: 'lhcc',
    num: '02',
    name: 'Care Home Management System',
    tagline: 'HealthTech SaaS',
    domain: 'healthtech',
    liveUrl: 'https://crm.lhccgroup.co.uk/',
    description:
      'Developed a secure healthcare platform for managing patient records, daily care actions, staff workflows, and compliance-oriented document tracking.',
    problem:
      'Care teams needed a dependable system for tracking medical records and staff actions while keeping audit trails accurate, accountable, and easy to review.',
    role:
      'Worked across the product lifecycle to build WebSocket real-time alerts, role-based access control, structured MongoDB schemas, and versioned record management.',
    challenge:
      'Creating a trustworthy audit and versioning model that supports fast, real-time care workflows without compromising record accuracy or role boundaries.',
    outcome:
      'Reduced operational friction and gave care providers structured, auditable record management and instant alert visibility.',
    tech: [
      'Next.js',
      'TypeScript',
      'MongoDB',
      'Mongoose',
      'WebSockets',
      'JWT',
      'RBAC',
      'Audit Logs',
      'Record Versioning',
    ],
    architectureFlow: [
      {
        step: '01',
        layer: 'Staff Portal',
        detail: 'Role-tailored Next.js views for care workers, nurses, and administrators',
      },
      {
        step: '02',
        layer: 'RBAC Authorisation',
        detail: 'JWT + role guards restrict medical record mutations and sensitive views per staff tier',
      },
      {
        step: '03',
        layer: 'Audit & Versioning',
        detail: 'Every record edit stores a structured version snapshot with actor and timestamp metadata',
      },
      {
        step: '04',
        layer: 'WebSocket Alerts',
        detail: 'Time-sensitive care events trigger immediate WebSocket notifications to on-duty staff',
      },
    ],
    engineeringDecisions: [
      'Modelled immutable audit history alongside active records so edits never overwrite prior clinical context.',
      'Scoped WebSocket rooms by facility and staff role so alerts reach the right responders immediately.',
      'Applied strict schema validation to reduce incomplete entries and streamline administrative review.',
    ],
  },
  {
    id: 'astro',
    num: '03',
    name: 'AstroVagmi — Astrology Platform',
    tagline: 'Automation & Payments Platform',
    domain: 'automation',
    liveUrl: 'https://astrovagmi.com',
    description:
      'Built an automation-driven astrology product for generating personalised reports, processing payments, and delivering media-rich outputs to a global audience.',
    problem:
      'Manual report preparation and fragmented integrations slowed delivery and created inconsistent user journeys across timezones and payment states.',
    role:
      'Handled backend development and external integrations — third-party astrology APIs, Razorpay payment verification, automated PDF generation, and Cloudinary media pipelines.',
    challenge:
      'Coordinating external calculation APIs, timezone-sensitive birth data, and verified payment states before triggering automated PDF generation.',
    outcome:
      'Automated a previously manual fulfilment workflow and delivered consistent, scalable report generation for end users.',
    tech: [
      'Node.js',
      'TypeScript',
      'Express.js',
      'MongoDB',
      'Razorpay',
      'Cloudinary',
      'PDF Generation',
      'API Integrations',
    ],
    architectureFlow: [
      {
        step: '01',
        layer: 'Order & Birth Input',
        detail: 'Client submits location and timezone-normalised birth parameters for report checkout',
      },
      {
        step: '02',
        layer: 'Payment Verification',
        detail: 'Razorpay signature & webhook verification confirms payment state before fulfilment starts',
      },
      {
        step: '03',
        layer: 'External API Pipeline',
        detail: 'Backend orchestrates external astrology APIs and maps calculation payloads into report templates',
      },
      {
        step: '04',
        layer: 'PDF & Media Delivery',
        detail: 'Automated PDF builder + Cloudinary asset optimisation deliver ready reports to the user',
      },
    ],
    engineeringDecisions: [
      'Gated report generation behind verified server-side payment checks rather than client redirect callbacks.',
      'Normalised location coordinates and timezone offsets before calling upstream calculation APIs.',
      'Optimised media assets through Cloudinary transformations to keep report delivery lightweight.',
    ],
  },
];

export const INTERESTS: InterestItem[] = [
  { icon: 'cpu', label: 'AI agents & automation', sub: 'Exploring LLM workflows & MCP after hours' },
  { icon: 'sun', label: 'Sunflowers', sub: 'Not just the motif — real fields too' },
  { icon: 'coffee', label: 'Coffee & tea', sub: 'Essential companions for reading and debugging' },
  { icon: 'book', label: 'Reading', sub: 'Engineering deep dives and non-fiction' },
  { icon: 'compass', label: 'Travel', sub: 'New cities, perspectives, and slow mornings' },
  { icon: 'mountain', label: 'Hiking', sub: 'Trails, fresh air, and resetting outside screens' },
];

export const ENGAGEMENT_AREAS = [
  'Backend API architecture (Node.js, Express, TypeScript, Zod)',
  'Multi-tenant SaaS, RBAC & API security hardening',
  'MongoDB schema design, Redis caching & BullMQ queues',
  'Unit & API integration testing (Jest, Vitest, Supertest)',
  'Next.js App Router, React & TanStack Query delivery',
  'Payment gateways & webhooks (Stripe, Razorpay, PayPal)',
  'Real-time WebSocket workflows & Swagger/OpenAPI docs',
  'Docker, Nginx & AWS EC2 deployment',
];
