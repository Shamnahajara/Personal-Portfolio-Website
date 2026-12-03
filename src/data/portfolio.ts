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
  accent: string;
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
  description: string;
  problem: string;
  role: string;
  challenge: string;
  outcome: string;
  tech: string[];
  accentColor: string;
  bgColor: string;
  architectureFlow: ArchitectureStep[];
  engineeringDecisions: string[];
}

export interface InterestItem {
  emoji: string;
  label: string;
  sub: string;
}

export const PROFILE: ProfileInfo = {
  name: 'Hajarathu Shamna',
  brand: 'SHAMNA',
  roleTitle: 'Full-Stack Software Engineer · Backend-Heavy (MERN)',
  experienceSummary: '3+ Years Building Production SaaS',
  location: 'Ernakulam, Kerala, India',
  availability: 'Open to full-time backend & MERN full-stack roles · Remote & Onsite',
  email: 'shamnahajara@gmail.com',
  linkedin: 'https://www.linkedin.com/in/hajarathu-shamna-755122273/',
  github: 'https://github.com/Shamnahajara',
  portraitPath: '/images/portfolio-portrait.png',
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
    label: 'Backend Focus',
    value: 'APIs & Data',
    detail: 'Multi-tenancy, JWT/RBAC, WebSockets',
  },
  {
    label: 'Deployment',
    value: 'AWS & Docker',
    detail: 'EC2, Nginx, PM2, CI/CD, Payment Webhooks',
  },
];

export const ABOUT_TAGS = [
  'Backend-Heavy Full-Stack',
  'MERN & TypeScript',
  'Multi-Tenant SaaS',
  'REST API & Schema Design',
  'JWT & RBAC Security',
  'Real-Time WebSockets',
  'Kerala · Remote-Ready',
  'Open to Onsite Roles',
];

export const ARCHITECTURE_DOMAINS: ArchitectureDomain[] = [
  {
    id: 'apis',
    num: '01',
    title: 'API Design & Type-Safe Services',
    subtitle: 'Node.js · Express.js · TypeScript',
    summary:
      'Structuring predictable, layered backend services where routing, validation, domain logic, and persistence remain cleanly decoupled.',
    whatIDesign: [
      'Versioned REST endpoints with explicit request/response contracts',
      'Middleware pipelines for validation, auth guards, and centralised error handling',
      'Modular service layers in TypeScript that stay easy to test and extend',
    ],
    safeguards:
      'Consistent HTTP status semantics, strict schema validation before database writes, and clear separation between transport and business rules.',
    stack: ['Node.js', 'TypeScript', 'Express.js', 'REST APIs', 'Middleware'],
  },
  {
    id: 'auth',
    num: '02',
    title: 'Auth, RBAC & Multi-Tenancy',
    subtitle: 'JWT · Role Permissions · Tenant Isolation',
    summary:
      'Protecting shared SaaS platforms so every organisation and staff role sees only the records and actions it is authorised to touch.',
    whatIDesign: [
      'Stateless JWT authentication paired with Google OAuth flows',
      'Granular role-based access control (RBAC) enforced at middleware and query level',
      'Tenant-scoped data models for commercial multi-organisation CRMs',
    ],
    safeguards:
      'Never trusting client-supplied role or tenant identifiers; deriving scope from verified tokens and enforcing route-level permission checks.',
    stack: ['JWT', 'RBAC', 'Google OAuth', 'Multi-tenant Architecture', 'API Security'],
  },
  {
    id: 'database',
    num: '03',
    title: 'MongoDB Modelling & Query Performance',
    subtitle: 'MongoDB · Mongoose · PostgreSQL · MySQL',
    summary:
      'Designing schemas and indexing strategies around real query patterns instead of letting collection growth slow down production APIs.',
    whatIDesign: [
      'Compound indexes aligned with high-frequency filter and sort paths',
      'Aggregation pipelines for reporting, lead assignment, and analytics',
      'Audit-ready record versioning and schema validation for compliance workflows',
    ],
    safeguards:
      'Avoiding unbounded document growth, validating references at write time, and profiling slow queries before they impact users.',
    stack: ['MongoDB', 'Mongoose', 'Aggregation Pipelines', 'Indexing', 'PostgreSQL', 'MySQL'],
  },
  {
    id: 'realtime',
    num: '04',
    title: 'Real-Time Workflows & Batch Pipelines',
    subtitle: 'WebSockets · CSV Ingestion · Webhooks',
    summary:
      'Handling asynchronous, high-stakes events reliably — from emergency care-home alerts to payment verification and bulk CSV imports.',
    whatIDesign: [
      'WebSocket channels for instant staff alerts and live CRM activity updates',
      'CSV ingestion pipelines with automated deduplication and row-level validation',
      'Payment verification & webhook handlers for Razorpay, Stripe, and PayPal',
    ],
    safeguards:
      'Idempotent webhook processing, deduplication keys on imports, and fallback state checks before releasing paid deliverables.',
    stack: ['WebSockets', 'CSV Processing', 'Razorpay', 'Stripe', 'PayPal', 'PDF Generation'],
  },
  {
    id: 'infra',
    num: '05',
    title: 'Production Infra & Full-Stack Delivery',
    subtitle: 'Next.js · React · AWS EC2 · Docker · Nginx',
    summary:
      'Owning features from database schema to deployed UI so product teams do not hit handoff gaps between backend logic and frontend UX.',
    whatIDesign: [
      'Next.js & React interfaces with clean state management and responsive Tailwind UI',
      'Dockerised deployments behind Nginx reverse proxies managed with PM2 on AWS EC2',
      'Environment configuration, media optimisation via Cloudinary, and CI/CD workflows',
    ],
    safeguards:
      'Zero-surprise deployments through environment parity, structured logging, and careful frontend error/loading state handling.',
    stack: ['Next.js', 'React', 'Tailwind CSS', 'AWS EC2', 'Docker', 'Nginx', 'PM2', 'CI/CD'],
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
    body: 'Expanding beyond core MERN into Redis, BullMQ, Fastify, distributed system design, and practical AI agent workflows.',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'backend',
    label: 'Backend & APIs',
    group: 'backend',
    accent: '#EDB82A',
    skills: [
      'Node.js',
      'TypeScript',
      'Express.js',
      'REST APIs',
      'JWT Auth',
      'RBAC',
      'WebSockets',
      'Middleware',
      'API Design',
      'Server Architecture',
    ],
  },
  {
    id: 'database',
    label: 'Database & Modelling',
    group: 'backend',
    accent: '#C8882A',
    skills: [
      'MongoDB',
      'Mongoose',
      'PostgreSQL',
      'MySQL',
      'Schema Design',
      'Aggregation Pipelines',
      'Indexing',
      'Query Optimisation',
      'Data Modelling',
    ],
  },
  {
    id: 'frontend',
    label: 'Frontend (MERN / Next.js)',
    group: 'frontend',
    accent: '#6DAA52',
    skills: [
      'Next.js',
      'React',
      'TypeScript',
      'JavaScript (ES6+)',
      'Redux Toolkit',
      'Tailwind CSS',
      'HTML5 & CSS3',
      'Responsive UI',
      'Component Design',
    ],
  },
  {
    id: 'devops',
    label: 'DevOps & Production',
    group: 'infra',
    accent: '#5A9A42',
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
    accent: '#B86B2A',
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
  {
    id: 'product',
    label: 'Product & Architecture',
    group: 'backend',
    accent: '#8882C0',
    skills: [
      'Multi-Tenant SaaS',
      'Business Logic',
      'Workflow Design',
      'Audit & Versioning',
      'CSV Batch Processing',
      'Requirements Translation',
      'Code Reviews',
    ],
  },
];

export const EXPLORING_STACK = [
  'Redis',
  'BullMQ',
  'Fastify',
  'System Design',
  'Microservices',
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
  'Next.js',
  'React',
  'PostgreSQL',
  'MySQL',
  'REST APIs',
  'JWT Auth',
  'RBAC',
  'WebSockets',
  'AWS EC2',
  'Docker',
  'Nginx',
  'PM2',
  'Stripe',
  'Razorpay',
  'Cloudinary',
  'Tailwind CSS',
  'Redux Toolkit',
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'i4',
    company: 'I4interface',
    role: 'Full Stack Developer',
    employmentType: 'Full-time',
    period: 'Dec 2023 – Present',
    location: 'Ernakulam, Kerala · Remote',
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
    accentColor: '#EDB82A',
    bgColor: '#FDF6D6',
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
    accentColor: '#6DAA52',
    bgColor: '#EBF2E6',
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
    accentColor: '#8882C0',
    bgColor: '#EEEAF8',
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
  { emoji: '🤖', label: 'AI agents & automation', sub: 'Exploring LLM workflows & MCP after hours' },
  { emoji: '☕', label: 'Chai & debugging sessions', sub: 'Usually solving the trickiest edge case' },
  { emoji: '🌻', label: 'Sunflowers', sub: 'Not just the motif — real fields too' },
  { emoji: '🏃', label: 'Running & fitness', sub: 'Best way to reset after deep architecture work' },
  { emoji: '📷', label: 'Photography', sub: 'Visual framing & storytelling on slow weekends' },
  { emoji: '🌊', label: 'Kerala backwaters', sub: 'Home and the quietest reset button' },
];

export const ENGAGEMENT_AREAS = [
  'Backend API architecture (Node.js, Express, TypeScript)',
  'Multi-tenant SaaS & CRM systems',
  'MongoDB schema design & query optimisation',
  'JWT authentication & granular RBAC',
  'Next.js & React full-stack applications',
  'Payment gateways (Stripe, Razorpay, PayPal)',
  'Real-time WebSocket workflows',
  'Docker, Nginx & AWS EC2 deployment',
];
