export type AccentFinishId = 'obsidian' | 'silver' | 'glacier' | 'burgundy';

export interface AccentFinishConfig {
  id: AccentFinishId;
  label: string;
  swatchHex: string;
  accentHex: string;
  rimLightHex: string;
  secondaryLightHex: string;
  glowRgba: string;
  badgeTextHex: string;
}

export interface HeroBeat {
  id: string;
  eyebrow: string;
  headline: string;
  subheadline: string;
}

export interface HighlightMetric {
  id: string;
  metric: string;
  unit?: string;
  title: string;
  description: string;
  context: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  featuredSpan: 'wide' | 'tall' | 'standard';
  summary: string;
  impactHeadline: string;
  problemStatement: string;
  architecture: string;
  techStack: string[];
  measurableImpact: string[];
  githubUrl: string | null; // TODO: Replace null with project GitHub repository URL
  liveDemoUrl: string | null; // TODO: Replace null with live deployment URL
}

export interface TimelineEntry {
  id: string;
  kind: 'experience' | 'education';
  role: string;
  organization: string;
  location: string;
  period: string;
  highlightBadge?: string;
  bullets: string[];
  tags: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialId?: string;
}

export interface SkillSpecGroup {
  id: string;
  category: string;
  subtitle: string;
  items: string[];
}

export const ACCENT_FINISHES: Record<AccentFinishId, AccentFinishConfig> = {
  obsidian: {
    id: 'obsidian',
    label: 'Obsidian',
    swatchHex: '#27272A',
    accentHex: '#E4E4E7',
    rimLightHex: '#A1A1AA',
    secondaryLightHex: '#52525B',
    glowRgba: 'rgba(161, 161, 170, 0.16)',
    badgeTextHex: '#F5F5F7',
  },
  silver: {
    id: 'silver',
    label: 'Silver',
    swatchHex: '#D4D4D8',
    accentHex: '#F5F5F7',
    rimLightHex: '#F4F4F5',
    secondaryLightHex: '#94A3B8',
    glowRgba: 'rgba(244, 244, 245, 0.18)',
    badgeTextHex: '#F5F5F7',
  },
  glacier: {
    id: 'glacier',
    label: 'Glacier Blue',
    swatchHex: '#60A5FA',
    accentHex: '#7DD3FC',
    rimLightHex: '#38BDF8',
    secondaryLightHex: '#1D4ED8',
    glowRgba: 'rgba(56, 189, 248, 0.20)',
    badgeTextHex: '#BAE6FD',
  },
  burgundy: {
    id: 'burgundy',
    label: 'Burgundy',
    swatchHex: '#881337',
    accentHex: '#FB7185',
    rimLightHex: '#E11D48',
    secondaryLightHex: '#4C0519',
    glowRgba: 'rgba(225, 29, 72, 0.20)',
    badgeTextHex: '#FECDD3',
  },
};

// Default finish preference (can be switched live in the Hero pill bar)
export const DEFAULT_ACCENT_FINISH: AccentFinishId = 'glacier';

export const PORTFOLIO_DATA = {
  profile: {
    name: 'Akshat Singh',
    monogram: 'AS',
    role: 'Software Engineer · Full-Stack & Data Analyst',
    location: 'Ahmedabad, Gujarat, India',
    email: 'singh.akshat9660@gmail.com',
    phone: '+91 8106277716',
    githubUrl: 'https://github.com/akshaatsingh',
    linkedinUrl: 'https://www.linkedin.com/in/akshathere',
    // TODO: Place your resume PDF inside `public/Akshat_Singh_Resume.pdf` and set this path
    resumePdfUrl: '',
    summary:
      'BCA graduate and Software Engineer with 10+ months of hands-on experience shipping scalable full-stack web platforms, TensorFlow NLP chatbots, and financial data extraction pipelines.',
  },

  navLinks: [
    { label: 'Overview', href: '#overview' },
    { label: 'Highlights', href: '#highlights' },
    { label: 'Projects', href: '#projects' },
    { label: 'Experience', href: '#experience' },
    { label: 'Skills', href: '#skills' },
  ],

  heroBeats: [
    {
      id: 'identity',
      eyebrow: 'Software Engineer · Full-Stack & Data',
      headline: 'Akshat Singh.',
      subheadline:
        'Architecting resilient web platforms, normalized databases, and applied machine learning pipelines.',
    },
    {
      id: 'craft',
      eyebrow: 'End-to-End SDLC Precision',
      headline: 'Code to Production.',
      subheadline:
        'From PHP/Laravel and React.js systems to TensorFlow NLP inference and Pandas financial engines.',
    },
    {
      id: 'impact',
      eyebrow: 'Quantified Engineering',
      headline: '99.9% Uptime. Zero Guesswork.',
      subheadline:
        '40% faster ML inference latency, 30% quicker database lookups, and 100% KPI extraction accuracy.',
    },
  ] satisfies HeroBeat[],

  highlights: [
    {
      id: 'uptime',
      metric: '99.9',
      unit: '%',
      title: 'Production System Uptime',
      description:
        'Maintained across 10 months of production testing on TechGear Hub, serving 1,000+ active product listings and 100+ daily transactions.',
      context: 'Fruxinfo Pvt. Ltd. · Laravel & MySQL',
    },
    {
      id: 'latency',
      metric: '-40',
      unit: '%',
      title: 'ML Inference Latency',
      description:
        'Cut average chatbot response latency across 50+ concurrent sessions while maintaining a 95% satisfaction score on 50+ daily inquiries.',
      context: 'IBM SkillsBuild · TensorFlow & NLP',
    },
    {
      id: 'accuracy',
      metric: '100',
      unit: '%',
      title: 'Financial KPI Accuracy',
      description:
        'Extracted 15+ key performance indicators from multi-year 10-K and 10-Q filings, reducing manual financial lookup time by 35%.',
      context: 'BCG X Simulation · Python & Pandas',
    },
    {
      id: 'academics',
      metric: '7.50',
      unit: '/10',
      title: 'Final Semester SGPA',
      description:
        'Graduated BCA with First Class Honors (75.13%, Grade O — Outstanding-Exemplary in Sem VI; Overall CGPA 6.36/10 across 6 semesters).',
      context: "St. Xavier's College (Autonomous)",
    },
  ] satisfies HighlightMetric[],

  projects: [
    {
      id: 'bcgx-financial-ai',
      title: 'Financial Data Extraction & GenAI Chatbot',
      subtitle: 'BCG X Job Simulation',
      category: 'Data Analytics & AI',
      year: '2025',
      featuredSpan: 'wide',
      summary:
        'Automated multi-year 10-K and 10-Q corporate financial parsing paired with an interactive Python trend-reporting chatbot.',
      impactHeadline: '100% KPI accuracy · 35% faster lookup',
      problemStatement:
        'Extracting multi-year corporate financial metrics from raw 10-K and 10-Q filings manually is slow and error-prone when analysts need fast, verified trend comparisons.',
      architecture:
        'Built an automated Python and Pandas ingestion and normalization pipeline to extract 15+ key performance indicators across multi-year filings, feeding an interactive Python chatbot interface for instant trend queries.',
      techStack: ['Python', 'Pandas', 'Data Extraction', 'Generative AI', 'Financial Analysis'],
      measurableImpact: [
        '100% data accuracy across 15+ extracted financial KPIs.',
        '35% reduction in manual financial data lookup time.',
        'Automated multi-year trend reporting across 10-K & 10-Q filings.',
      ],
      githubUrl: null, // TODO: Add GitHub URL for Financial Data Extraction & GenAI Chatbot
      liveDemoUrl: null, // TODO: Add Live Demo URL if hosted
    },
    {
      id: 'modular-ecommerce',
      title: 'Modular E-Commerce Web Application',
      subtitle: 'Single-Page Storefront Architecture',
      category: 'Full-Stack Web',
      year: '2024',
      featuredSpan: 'tall',
      summary:
        'Dynamic single-page shopping application engineered with 12+ reusable React components, Node.js routing, and MySQL persistence.',
      impactHeadline: '30% faster page reload · 12+ React modules',
      problemStatement:
        'Conventional server-rendered storefronts incur full-page reloads on catalog filtering and cart transitions, degrading perceived responsiveness.',
      architecture:
        'Architected a decoupled SPA frontend composed of 12+ reusable React.js UI components communicating with custom Node.js backend routes and a relational MySQL database.',
      techStack: ['React.js', 'Node.js', 'MySQL', 'JavaScript', 'REST APIs'],
      measurableImpact: [
        'Reduced page reload time by 30% via client-side SPA routing.',
        'Shipped 12+ modular, reusable React UI components.',
      ],
      githubUrl: null, // TODO: Add GitHub URL for Modular E-Commerce Web Application
      liveDemoUrl: null, // TODO: Add Live Demo URL if hosted
    },
    {
      id: 'smart-task-manager',
      title: 'Smart Task Management Web App',
      subtitle: 'Cloud-Ready REST Service',
      category: 'Backend & APIs',
      year: '2024',
      featuredSpan: 'standard',
      summary:
        'Lightweight Flask and SQLite task-tracking platform serving daily university workflows with high-reliability CRUD endpoints.',
      impactHeadline: '500+ daily requests · 98% reliability',
      problemStatement:
        'Student teams needed a zero-friction, cloud-ready task tracker capable of handling frequent daily updates without heavy deployment overhead.',
      architecture:
        'Designed clean RESTful CRUD endpoints in Python and Flask backed by a normalized SQLite database schema for reliable concurrent task persistence.',
      techStack: ['Python', 'Flask', 'SQLite', 'REST APIs', 'CRUD'],
      measurableImpact: [
        'Processed 500+ daily CRUD API requests with 98% reliability.',
        'Adopted by 30+ active university users.',
      ],
      githubUrl: null, // TODO: Add GitHub URL for Smart Task Management Web App
      liveDemoUrl: null, // TODO: Add Live Demo URL if hosted
    },
    {
      id: 'campus-coding-club',
      title: 'Campus Coding Club Initiative',
      subtitle: "St. Xavier's College · Leadership & Hackathon",
      category: 'Engineering Leadership',
      year: '2024',
      featuredSpan: 'standard',
      summary:
        'Led a 10-member student developer team to 2nd place in the annual hackathon and taught 5+ Python & JavaScript workshops.',
      impactHeadline: '2nd Place / 50+ teams · 100+ attendees',
      problemStatement:
        'Peers needed hands-on exposure to production-style Python, JavaScript, and collaborative hackathon execution beyond standard coursework.',
      architecture:
        'Organized a 10-developer squad with clear module ownership for rapid hackathon delivery and designed curriculum-driven coding workshops for over a hundred students.',
      techStack: ['Python', 'JavaScript', 'Team Leadership', 'Workshops', 'Rapid Prototyping'],
      measurableImpact: [
        '2nd place out of 50+ competitors in the annual college hackathon.',
        'Delivered 5+ Python & JavaScript workshops to 100+ attendees.',
      ],
      githubUrl: null, // TODO: Add GitHub URL for Campus Coding Club resources if available
      liveDemoUrl: null, // TODO: Add event/demo URL if available
    },
  ] satisfies ProjectItem[],

  timeline: [
    {
      id: 'fruxinfo',
      kind: 'experience',
      role: 'Junior Software Developer',
      organization: 'Fruxinfo Pvt. Ltd.',
      location: 'Ahmedabad, Gujarat',
      period: '06/2024 — 04/2025',
      highlightBadge: 'TechGear Hub · 99.9% Uptime',
      bullets: [
        'Spearheaded a 3-member engineering team across the full SDLC to launch TechGear Hub, an enterprise e-commerce platform serving 1,000+ active product listings.',
        'Architected normalized relational database schemas using ERD and DFD modeling, improving query lookup speed by 30%.',
        'Developed responsive interfaces with HTML5, CSS3, JavaScript, and Bootstrap, lifting engagement by 25% and lowering bounce rates by 15%.',
        'Built scalable PHP, Laravel, and MySQL backend logic sustaining 99.9% uptime across 10 months of production testing.',
        'Integrated third-party payment gateway APIs processing 100+ daily transactions and automated PDF invoicing, cutting manual billing effort by 40%.',
      ],
      tags: ['PHP', 'Laravel', 'MySQL', 'JavaScript', 'Bootstrap', 'ERD / DFD', 'Payment APIs'],
    },
    {
      id: 'ibm-skillsbuild',
      kind: 'experience',
      role: 'AI & Machine Learning Intern',
      organization: 'IBM SkillsBuild (with CSRBOX)',
      location: 'Remote',
      period: '06/2024 — 07/2024',
      highlightBadge: '-40% Inference Latency',
      bullets: [
        'Engineered an automated customer-support chatbot using Python, TensorFlow, and NLP, resolving 50+ daily inquiries at a 95% satisfaction score.',
        'Optimized ML inference pipelines and query routing, reducing average response latency by 40% across 50+ concurrent user sessions.',
        'Authored technical documentation and trained 5 incoming interns, accelerating team onboarding speed by 15%.',
      ],
      tags: ['Python', 'TensorFlow', 'NLP', 'ML Inference', 'Documentation'],
    },
    {
      id: 'bca-degree',
      kind: 'education',
      role: 'Bachelor of Computer Applications (BCA)',
      organization: "St. Xavier's College (Autonomous)",
      location: 'Ahmedabad, Gujarat',
      period: '06/2022 — 04/2025',
      highlightBadge: 'First Class Honors · Sem VI SGPA 7.50',
      bullets: [
        'Graduated with First Class Honors; achieved Final Semester SGPA of 7.50/10 (75.13%, Grade O — Outstanding-Exemplary) and Overall CGPA of 6.36/10 across 6 semesters.',
        'Relevant Coursework: Python for Big Data & Machine Learning, Database Administration, Website Development (ASP.NET), Digital Commerce, and Information Security.',
      ],
      tags: ['Python & Big Data', 'Database Administration', 'ASP.NET', 'Information Security'],
    },
  ] satisfies TimelineEntry[],

  certifications: [
    {
      id: 'bcgx-cert',
      title: 'Generative AI and Data Analytics Job Simulation',
      issuer: 'BCG X (Forage)',
      date: '06/2025',
    },
    {
      id: 'teachnook-web-cert',
      title: 'Full-Stack Web Development Certification',
      issuer: 'Teachnook & IIT Roorkee (Cognizance ’24)',
      date: '09/2024',
      credentialId: 'TNCC1776',
    },
    {
      id: 'ibm-ai-cert',
      title: 'Artificial Intelligence Fundamentals',
      issuer: 'IBM SkillsBuild',
      date: '06/2024',
      credentialId: 'PLAN-E624C2604060',
    },
  ] satisfies CertificationItem[],

  skillSpecs: [
    {
      id: 'languages',
      category: 'Languages',
      subtitle: 'Core programming & markup',
      items: ['Python', 'Java', 'JavaScript', 'PHP', 'C#', 'SQL', 'HTML5', 'CSS3'],
    },
    {
      id: 'frameworks',
      category: 'Frameworks & Libraries',
      subtitle: 'Full-stack & ML runtimes',
      items: ['React.js', 'Node.js', 'Laravel', 'Flask', 'ASP.NET', 'Bootstrap', 'TensorFlow', 'Pandas'],
    },
    {
      id: 'systems',
      category: 'Databases & Systems',
      subtitle: 'Modeling, storage & CS fundamentals',
      items: [
        'MySQL',
        'SQLite',
        'Relational Database Modeling',
        'Entity-Relationship Diagrams (ERD)',
        'Data Flow Diagrams (DFD)',
        'CRUD Operations',
        'Data Structures & Algorithms',
        'Object-Oriented Programming (OOP)',
      ],
    },
    {
      id: 'tools',
      category: 'Cloud, Tooling & Practices',
      subtitle: 'Delivery, APIs & analytics workflows',
      items: [
        'Docker',
        'Git',
        'GitHub',
        'Postman',
        'VS Code',
        'REST APIs',
        'Natural Language Processing (NLP)',
        'Machine Learning',
        'Exploratory Data Analysis',
        'Data Extraction',
        'Agile SDLC',
      ],
    },
  ] satisfies SkillSpecGroup[],
} as const;
