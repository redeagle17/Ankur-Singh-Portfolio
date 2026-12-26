export const SITE = {
  brand: 'Ankur Singh',
  copyright: '© 2026 Ankur Singh. All rights reserved.',
  resumeUrl: `${import.meta.env.BASE_URL}Ankur_Singh_Resume.pdf`,
  resumeFilename: 'Ankur_Singh_Resume.pdf',
  photoUrl: `${import.meta.env.BASE_URL}ankur-photo.jpg`,
  githubUrl: 'https://github.com/redeagle17',
  email: 'singh.ankur.works@gmail.com',
  phone: '+91 9618930470',
  phoneHref: 'tel:+919618930470',
  location: 'Bangalore, India',
};

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'featured-projects', label: 'Featured' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export const HERO = {
  badge: 'Associate Technical Engineer @ Oracle',
  subtitle:
    'Building reliable, high-throughput backend systems that scale cleanly in production.',
  codeHeader: 'Oracle • Aug 2024 – Present',
  codeFields: [
    { key: 'name', value: '"Ankur Singh"' },
    { key: 'role', value: '"Associate Technical Engineer"' },
    { key: 'company', value: '"Oracle"' },
    { key: 'experience', value: '"2.4+ years"' },
  ],
  codeFooter: '> buildReliableSystems();',
};

export const ABOUT = {
  eyebrow: 'About Me',
  summary:
    "I'm a backend engineer currently at Oracle, with prior experience at YC-backed startup ClickPe.ai. I focus on resilient APIs, asynchronous processing, and production debugging across AWS and Oracle Cloud (OCI), backed by strong fundamentals in data structures, algorithms, and system design.",
};

export const SKILL_CATEGORIES = [
  'All',
  'Languages',
  'Backend',
  'Data & Caching',
  'Cloud & Testing',
  'Core CS',
];

export const SKILLS_GRID = [
  { id: 'js', name: 'JavaScript', category: 'Languages' },
  { id: 'ts', name: 'TypeScript', category: 'Languages' },
  { id: 'sql', name: 'SQL', category: 'Languages' },
  { id: 'python', name: 'Python', category: 'Languages' },
  { id: 'cpp', name: 'C++', category: 'Languages' },
  { id: 'node', name: 'Node.js', category: 'Backend' },
  { id: 'express', name: 'Express.js', category: 'Backend' },
  { id: 'rest', name: 'REST APIs', category: 'Backend' },
  { id: 'micro', name: 'Microservices', category: 'Backend' },
  { id: 'events', name: 'Event-Driven', category: 'Backend' },
  { id: 'queues', name: 'Queues', category: 'Backend' },
  { id: 'rbac', name: 'RBAC', category: 'Backend' },
  { id: 'postgres', name: 'PostgreSQL', category: 'Data & Caching' },
  { id: 'oracle-db', name: 'Oracle DB', category: 'Data & Caching' },
  { id: 'dynamodb', name: 'DynamoDB', category: 'Data & Caching' },
  { id: 'mongo', name: 'MongoDB', category: 'Data & Caching' },
  { id: 'redis', name: 'Redis', category: 'Data & Caching' },
  { id: 'redash', name: 'Redash', category: 'Data & Caching' },
  { id: 'aws', name: 'AWS', category: 'Cloud & Testing' },
  { id: 'oci', name: 'Oracle Cloud', category: 'Cloud & Testing' },
  { id: 'docker', name: 'Docker', category: 'Cloud & Testing' },
  { id: 'git', name: 'Git', category: 'Cloud & Testing' },
  { id: 'jest', name: 'Jest', category: 'Cloud & Testing' },
  { id: 'playwright', name: 'Playwright', category: 'Cloud & Testing' },
  { id: 'dsa', name: 'DSA', category: 'Core CS' },
  { id: 'sysdesign', name: 'System Design', category: 'Core CS' },
  { id: 'oop', name: 'OOP', category: 'Core CS' },
  { id: 'os', name: 'Operating Systems', category: 'Core CS' },
];

export const EXPERIENCES = [
  {
    company: 'Oracle',
    role: 'Associate Technical Engineer',
    date: 'Aug 2024 – Present',
    bullets: [
      ['Designed an event-driven ', { strong: 'Notification Service' }, ' with asynchronous message processing and retry mechanisms, cutting infrastructure overhead by ', { strong: '~40%' }, ' while sustaining ', { strong: '98%+' }, ' delivery reliability.'],
      ['Built asynchronous ', { strong: 'Supplier Creation APIs' }, ' with idempotent request handling and centralized validation across ', { strong: '15+' }, ' edge cases, eliminating duplicate processing.'],
      ['Engineered ', { strong: '10+' }, ' production RESTful APIs (Node.js, Express.js, SQL) for an enterprise travel platform, covering booking workflows, supplier integrations, validation, and error handling.'],
      ['Led root-cause analysis and long-term fixes for ', { strong: '10+' }, ' high-severity production issues across GL Accounting modules, improving system reliability.'],
      ['Delivered production-grade backend features for the ', { strong: 'Intelligent Payment Automation SuiteApp' }, ', designing scalable logic for high-volume financial workflows.'],
      ['Integrated ', { strong: 'Redis' }, ' for caching, rate limiting, and temporary state management, reducing redundant database calls and improving API responsiveness.'],
      ['Optimized multi-table join and aggregation queries through restructuring and ', { strong: 'indexing' }, ', improving database performance and data retrieval.'],
      ['Wrote ', { strong: 'Jest' }, ' unit tests for APIs, controllers, and services plus ', { strong: 'Playwright' }, ' end-to-end tests to validate critical workflows and prevent regressions.'],
    ],
  },
  {
    company: 'ClickPe.ai (YC W23)',
    role: 'Software Development Engineer Intern',
    date: 'Aug 2023 – May 2024',
    bullets: [
      ['Developed a production ', { strong: 'AutoPay API' }, ' for automated bounce-charge deductions with idempotent request handling, asynchronous callbacks, and input validation for consistent transaction processing.'],
      ['Implemented ', { strong: 'RBAC middleware' }, ' to validate roles and permissions on every incoming API request, protecting restricted application resources.'],
      ['Built a ', { strong: 'PostgreSQL' }, ' monitoring and analytics system tracking user behavior and operational metrics, with optimized SQL queries for efficient retrieval.'],
      ['Automated failure alerting with ', { strong: 'AWS Lambda, SES, CloudWatch, and SNS' }, ', improving visibility into critical financial workflows.'],
    ],
  },
];

export const FEATURED_PROJECTS = [
  {
    id: 'notification-service',
    visual: 'curve',
    category: 'EVENT-DRIVEN SYSTEMS',
    date: 'Aug 2024 – Present',
    meta: 'Oracle',
    title: 'Notification Service',
    summary:
      'Event-driven notification service built with asynchronous message queues, retry mechanisms, and Redis to deliver reliable notifications while cutting infrastructure overhead.',
    techStack: ['Node.js', 'Redis', 'SQL', 'Queues', 'Oracle Database'],
    previewTopLeft: 'NOTIFICATION SERVICE',
    previewTopRight: '98%+ DELIVERY',
    previewBottomLeft: '~40% less overhead',
    previewBottomRight: 'Redis + Queues',
    metrics: [
      { value: '~40%', label: 'Infra Overhead Cut' },
      { value: '98%+', label: 'Delivery Reliability' },
      { value: 'Async', label: 'Queues & Retries' },
    ],
    challenge:
      'Sending notifications synchronously inside request lifecycles created high infrastructure overhead and risked dropped messages during transient failures or traffic spikes.',
    architecture:
      'Decoupled notification dispatch into an event-driven architecture backed by message queues in Node.js, persisting notification records in Oracle Database (SQL) and using Redis for caching, rate limiting, and temporary state management with automated retry handling.',
    highlights: [
      'Processed notification jobs asynchronously through queues with retry mechanisms for resilient delivery.',
      'Cut infrastructure overhead by ~40% while sustaining 98%+ delivery reliability.',
      'Used Redis for caching, rate limiting, and transient state to avoid redundant Oracle Database calls.',
    ],
  },
  {
    id: 'payment-automation-suiteapp',
    visual: 'nodes',
    category: 'FINANCIAL WORKFLOWS',
    date: 'Aug 2024 – Present',
    meta: 'Oracle',
    title: 'Intelligent Payment Automation SuiteApp',
    summary:
      'Backend automation services for high-volume financial payment workflows, designed for reliable execution, query efficiency, and scale on Oracle Database.',
    techStack: ['Node.js', 'SQL', 'Redis', 'Oracle Database'],
    previewTopLeft: 'PAYMENT SUITEAPP',
    previewTopRight: 'ORACLE DB',
    previewBottomLeft: 'NODE.JS + SQL + REDIS',
    previewBottomRight: '',
    metrics: [
      { value: 'High-Volume', label: 'Payment Workflows' },
      { value: 'Oracle DB', label: 'Indexed SQL' },
      { value: 'Redis', label: 'Caching Layer' },
    ],
    challenge:
      'Automating high-volume financial payment workflows demanded scalable backend logic, safe concurrent execution, and fast SQL queries against large transactional tables in Oracle Database.',
    architecture:
      'Delivered production-grade Node.js backend services powering the Intelligent Payment Automation SuiteApp, backed by optimized SQL queries and indexing on Oracle Database with Redis caching and state management to keep payment processing fast and reliable.',
    highlights: [
      'Built scalable backend logic in Node.js tailored for high-volume financial payment automation.',
      'Structured and indexed SQL queries on Oracle Database for fast, reliable payment data retrieval.',
      'Integrated Redis caching and temporary state management to reduce redundant database load.',
    ],
  },
  {
    id: 'autopay-api',
    visual: 'bars',
    category: 'FINTECH BACKEND',
    date: 'Aug 2023 – May 2024',
    meta: 'ClickPe.ai (YC W23)',
    title: 'AutoPay API',
    summary:
      'Production AutoPay API automating bounce-charge deductions with idempotent request handling, asynchronous callbacks, DynamoDB state tracking, and AWS SNS event notifications.',
    techStack: ['Node.js', 'AWS Lambda', 'DynamoDB', 'AWS SNS', 'PostgreSQL'],
    previewTopLeft: 'AUTOPAY API',
    previewTopRight: 'YC W23',
    previewBars: [
      { label: 'IDEMPOTENT API', pct: 86, accent: true },
      { label: 'ASYNC CALLBACKS', pct: 76, accent: false },
      { label: 'LAMBDA + SNS', pct: 70, accent: false },
    ],
    metrics: [
      { value: 'Idempotent', label: 'Safe Deductions' },
      { value: 'DynamoDB', label: 'Event State' },
      { value: 'Lambda + SNS', label: 'Async Workflows' },
    ],
    challenge:
      'Automated bounce-charge deductions required strict protection against duplicate charges, reliable handling of asynchronous payment callbacks, and consistent transaction state across retries.',
    architecture:
      'Built the AutoPay API in Node.js backed by PostgreSQL for core transaction records and DynamoDB for fast idempotency and processing state. Triggered asynchronous deduction workflows and failure notifications via AWS Lambda and AWS SNS.',
    highlights: [
      'Enforced idempotent request handling and strict input validation to prevent duplicate deductions.',
      'Handled asynchronous payment callbacks while keeping transaction state consistent across retries.',
      'Combined PostgreSQL and DynamoDB with AWS Lambda and SNS for resilient automated processing.',
    ],
  },
  {
    id: 'postgres-monitoring',
    visual: 'ring',
    category: 'OBSERVABILITY & DATA',
    date: 'Aug 2023 – May 2024',
    meta: 'ClickPe.ai (YC W23)',
    title: 'PostgreSQL Monitoring & Analytics System',
    summary:
      'Operational monitoring and analytics system built on PostgreSQL and Redash to track user behavior, query live operational metrics, and deliver clear reporting dashboards.',
    techStack: ['Redash', 'PostgreSQL'],
    previewTopLeft: 'MONITORING STACK',
    previewTopRight: 'REDASH',
    previewBottomLeft: 'POSTGRESQL',
    previewBottomRight: 'ANALYTICS',
    metrics: [
      { value: 'PostgreSQL', label: 'Metrics Store' },
      { value: 'Redash', label: 'Live Dashboards' },
      { value: 'SQL', label: 'Optimized Queries' },
    ],
    challenge:
      'Teams needed clear, up-to-date visibility into user behavior and operational metrics directly from production data without degrading query performance.',
    architecture:
      'Designed a monitoring and analytics setup powered by PostgreSQL and Redash dashboards. Wrote optimized SQL queries and aggregations to efficiently retrieve behavioral and operational metrics for real-time visualization.',
    highlights: [
      'Tracked user behavior and key operational metrics in PostgreSQL.',
      'Built live dashboards and visual reports in Redash for fast operational insight.',
      'Optimized SQL queries for efficient retrieval and responsive dashboard refresh.',
    ],
  },
];

export const EDUCATION = {
  school: 'Dayananda Sagar College of Engineering, Bangalore',
  degree: 'B.E. in Artificial Intelligence and Machine Learning',
  date: 'Dec 2020 – May 2024',
  cgpa: 'CGPA: 9.29',
};

export const PROJECTS = [
  {
    id: 'ai-site-builder',
    tag: '# Full-Stack • LLM',
    title: 'AI Website Builder',
    description:
      'LLM-driven generator converting natural-language requirements into website workflows with tool calling, persistent context, and Better Auth.',
    stack: 'TypeScript • Node.js • PostgreSQL • Prisma • React',
    url: 'https://github.com/redeagle17/ai-site-builder',
    previewKpis: [
      { label: 'Mode', value: 'Tool Call', accent: true },
      { label: 'Auth', value: 'Better Auth', accent: false },
      { label: 'DB', value: 'Postgres', accent: false },
    ],
    prompt: '> prompt: "Build SaaS landing page"',
  },
  {
    id: 'payflowx',
    tag: '# Backend • Fintech',
    title: 'PayFlowX',
    description:
      'Asynchronous, idempotent multi-provider payment orchestrator with AWS SQS workers, pluggable routing, retry handling, and a DynamoDB audit trail.',
    stack: 'Node.js • Express • AWS SQS • DynamoDB',
    url: 'https://github.com/redeagle17/PayFlowX',
    previewKpis: [
      { label: 'Queue', value: 'SQS', accent: true },
      { label: 'Store', value: 'DynamoDB', accent: false },
      { label: 'Mode', value: 'Idempotent', accent: false },
    ],
    prompt: '> POST /payments → PENDING',
  },
];

export const SOCIAL_LINKS = [
  { id: 'github', label: 'GitHub', href: 'https://github.com/redeagle17', external: true },
  { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/ankur-singh-255361233/', external: true },
  { id: 'leetcode', label: 'LeetCode', href: 'https://leetcode.com/u/redeagle17/', external: true },
  { id: 'email', label: 'Email', href: 'mailto:singh.ankur.works@gmail.com', external: false },
];
