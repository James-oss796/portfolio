export type ProjectStatus = 'In progress' | 'Design stage' | 'Deployed' | 'Needs review'

export type ProjectVisuals = {
  problem?: string
  architecture?: { nodes: { id: string; label: string; note?: string }[]; edges: { from: string; to: string; label?: string }[] }
  flow?: { nodes: { id: string; label: string; note?: string }[]; edges: { from: string; to: string; label?: string }[] }
  tables?: { name: string; fields: string[] }[]
  gallery?: { src: string; alt: string; caption: string; kind: 'Screenshot' | 'Illustration' }[]
  decisions?: { decision: string; why?: string; tradeOff?: string }[]
  outcome?: string
  nextSteps?: string[]
}

export type Project = {
  id: string
  name: string
  category: string
  status: ProjectStatus
  summary: string
  role: string
  stack: string[]
  focus: string
  facts: string[]
  decisions: string[]
  preview?: string
  live?: string
  repository?: string
  visuals?: ProjectVisuals
  featured: boolean
}

export type Profile = {
  name: string; shortName: string; role: string; focus: string; location: string; email: string; phone: string; phoneLink: string; github: string; githubName: string; linkedin: string; cv: string; portrait: string; availability: string; intro: string; about: string[]; emailSubject: string; emailBody: string; whatsappMessage: string; heroRoles?: string[]
}

export const profile: Profile = {
  name: 'James Brian Ndung’u',
  shortName: 'James Brian',
  role: 'Backend Software Engineer',
  focus: 'Java · Spring Boot · PostgreSQL',
  location: 'Nakuru, Kenya',
  email: 'jamesbriandungu@gmail.com',
  phone: '+254 794 523 302',
  phoneLink: 'tel:+254794523302',
  github: 'https://github.com/James-oss796',
  githubName: 'James-oss796',
  linkedin: 'https://linkedin.com/in/jamesbrian254',
  cv: '/James_swe_Resume.pdf',
  portrait: '/images/profile.jpeg',
  availability: 'Open to engineering opportunities and collaborations',
  intro: 'I build backend and full-stack applications with an interest in the systems beneath the interface: API contracts, business rules, relational data, and how software behaves when something goes wrong.',
  about: [
    'I am a Computer Science student at Egerton University, building practical experience through software projects and hands-on technical work. Backend engineering appeals to me because it brings together clear interfaces, careful data modelling, and the responsibility to make each operation behave predictably.',
    'My project work has taken me from Spring Boot services and PostgreSQL migrations to deployed applications that integrate external APIs or run on serverless platforms. I like tracing a request from its entry point through validation, application logic, and persistence; that view helps me debug with evidence and keep responsibilities understandable.',
    'My networking field experience at SkyLink Networks also taught me to diagnose problems methodically across connected systems. I am continuing to deepen my Java, Spring Boot, and database skills while looking for opportunities to contribute, learn from experienced engineers, and build software that is useful to people.',
  ],
  emailSubject: "Let's collaborate",
  emailBody: 'Hi James,\n\nI came across your portfolio and would like to discuss a collaboration or opportunity.\n\nBest regards,\n',
  whatsappMessage: 'Hi James, I saw your portfolio and would like to discuss a collaboration.',
  heroRoles: ['Backend Software Engineer', 'Java & Spring Boot Developer', 'REST API & Database Designer', 'Full-Stack Developer (React, Next.js)', 'Cloud & Serverless Builder'],
}

export const socialLinks = [
  { label: 'GitHub', href: profile.github, handle: profile.githubName },
  { label: 'LinkedIn', href: profile.linkedin, handle: 'linkedin.com/in/jamesbrian254' },
]

export const projects: Project[] = [
  
  {
    id: 'gwenbooks', name: 'GwenBooks', category: 'Full-stack application', status: 'Deployed',
    summary: 'A deployed book discovery and reading platform that brings public catalogues and reading content into one experience.',
    role: 'Full-stack development', stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Neon', 'Drizzle ORM', 'Vercel'], focus: 'External API integration and persistent application data',
    facts: ['Integrated Open Library and Project Gutenberg APIs for book discovery and reading content.', 'Implemented PostgreSQL data operations using Neon and Drizzle ORM, including user account and authentication functionality.', 'The project is deployed at gwen-books.vercel.app.'],
    preview : "/images/projects/gwen-books.png",
    visuals: {
      architecture: { nodes: [{ id: 'app', label: 'Next.js application' }, { id: 'open-library', label: 'Open Library API' }, { id: 'gutenberg', label: 'Project Gutenberg API' }, { id: 'db', label: 'PostgreSQL on Neon', note: 'Drizzle ORM · authentication' }], edges: [{ from: 'app', to: 'open-library' }, { from: 'app', to: 'gutenberg' }, { from: 'app', to: 'db' }] },
      gallery: [{ src: '/shots/gwenbooks-1.png', alt: 'GwenBooks deployed landing page', caption: 'Captured from the deployed GwenBooks site.', kind: 'Screenshot' }, { src: '/images/projects/gwen-books.png', alt: 'Illustrative GwenBooks landing-page concept', caption: 'Portfolio illustration; not a live product screenshot.', kind: 'Illustration' }],
    },
    decisions: ['Use public book services for discovery and reading content.', 'Use PostgreSQL data operations with a typed ORM.'], live: 'https://gwen-books.vercel.app/', repository: 'https://github.com/James-oss796/GwenBooks', featured: true,
  },
  {
    id: 'koditrack', name: 'KodiTrack', category: 'Full-stack application', status: 'Deployed',
    summary: 'A property management application covering tenant records, property units, and day-to-day management workflows.',
    role: 'Full-stack development', stack: ['React', 'TypeScript', 'Vite', 'Hono', 'Cloudflare Workers', 'Cloudflare D1'], focus: 'Serverless APIs and relational persistence',
    facts: ['Built a serverless backend using Hono and Cloudflare Workers.', 'Used Cloudflare D1 for relational data persistence.', 'The application is deployed at koditrack.koditrack.workers.dev.'],
    preview : "/images/projects/koditrack.png",
    visuals: {
      architecture: { nodes: [{ id: 'web', label: 'React / Vite' }, { id: 'worker', label: 'Hono on Cloudflare Workers', note: 'Tenant-scoped requests' }, { id: 'd1', label: 'Cloudflare D1' }], edges: [{ from: 'web', to: 'worker' }, { from: 'worker', to: 'd1' }] },
      gallery: [{ src: '/shots/koditrack-1.png', alt: 'KodiTrack deployed landing page', caption: 'Captured from the deployed KodiTrack site.', kind: 'Screenshot' }, { src: '/images/projects/koditrack.png', alt: 'Illustrative KodiTrack dashboard concept', caption: 'Portfolio illustration with sample dashboard data; not a product screenshot.', kind: 'Illustration' }],
    },
    decisions: ['Use Hono for API routes on Cloudflare Workers.', 'Use D1 for relational application data.'], live: 'https://koditrack.koditrack.workers.dev/', repository: 'https://github.com/James-oss796/Koditrack', featured: true,
  },
  {
    id: 'pesachain', name: 'PesaChain', category: 'System design', status: 'Design stage',
    summary: 'A designed microfinance loan management architecture combining PostgreSQL financial records with blockchain event verification.',
    role: 'Architecture and backend design', stack: ['Java', 'Spring Boot', 'PostgreSQL', 'Web3j', 'Solidity', 'Hardhat'], focus: 'Loan lifecycle modelling and event-recording flows',
    facts: ['Defined loan lifecycle workflows and relational data structures.', 'Specified backend integration using Java, Spring Boot, and Web3j.', 'Designed event-recording flows for loan approvals, disbursements, and repayments.'],
    preview : "/images/projects/pesachain.png",
    visuals: {
      architecture: { nodes: [{ id: 'service', label: 'Spring Boot' }, { id: 'records', label: 'PostgreSQL records' }, { id: 'web3j', label: 'Web3j' }, { id: 'events', label: 'Smart-contract events' }], edges: [{ from: 'service', to: 'records' }, { from: 'service', to: 'web3j' }, { from: 'web3j', to: 'events' }] },
      flow: { nodes: [{ id: 'approval', label: 'Loan approval' }, { id: 'disbursement', label: 'Disbursement' }, { id: 'repayment', label: 'Repayment' }], edges: [{ from: 'approval', to: 'disbursement' }, { from: 'disbursement', to: 'repayment' }] },
      gallery: [{ src: '/images/projects/pesachain.png', alt: 'PesaChain conceptual loan workflow', caption: 'Design-stage concept artwork; no live product is represented.', kind: 'Illustration' }],
    },
    decisions: ['Keep financial records in PostgreSQL and use blockchain for event verification in the proposed architecture.'], repository: 'https://github.com/James-oss796/web3_PesaChain', featured: true,
  },
  {
    id: 'order-processing-system', name: 'Order Processing System', category: 'Backend application', status: 'In progress',
    summary: 'A Java and Spring Boot backend connected to PostgreSQL for product management operations.',
    role: 'Independent project', stack: ['Java', 'Spring Boot', 'PostgreSQL', 'Maven', 'Flyway'], focus: 'REST endpoints, persistence, and repeatable schema changes',
    facts: ['Implemented product retrieval endpoints backed by PostgreSQL.', 'Configured Maven dependencies and Flyway migrations for application builds and database schema changes.', 'Currently extending CRUD functionality and error handling.'],
    decisions: ['Keep database schema changes versioned with Flyway.', 'Build the product operations incrementally and describe the current scope accurately.'], featured: true,
    visuals: {
      architecture: { nodes: [{ id: 'request', label: 'Request' }, { id: 'controller', label: 'Controller' }, { id: 'service', label: 'Service' }, { id: 'repository', label: 'Repository' }, { id: 'postgres', label: 'PostgreSQL' }, { id: 'flyway', label: 'Flyway migrations' }], edges: [{ from: 'request', to: 'controller' }, { from: 'controller', to: 'service' }, { from: 'service', to: 'repository' }, { from: 'repository', to: 'postgres' }, { from: 'flyway', to: 'postgres', label: 'version schema' }] },
    },
  },
  {
    id: 'taskflow-api', name: 'TaskFlow API', category: 'Backend API', status: 'Needs review',
    summary: 'Spring Boot API using PostgreSQL, with tests, Docker, GitHub Actions CI, BCrypt, and stateless JWT authentication.',
    role: 'Project details to confirm', stack: ['Java', 'Spring Boot', 'PostgreSQL', 'Docker', 'GitHub Actions', 'JWT', 'BCrypt'], focus: 'API security and delivery workflow',
    facts: ['The supplied project notes describe a Spring Boot API backed by PostgreSQL.', 'The notes mention automated tests, Docker, and GitHub Actions CI.', 'Authentication is described as BCrypt password hashing with stateless JWT.'],
    decisions: [], featured: false,
    visuals: { architecture: { nodes: [{ id: 'api', label: 'Spring Boot API' }, { id: 'db', label: 'PostgreSQL' }, { id: 'ci', label: 'Tests · Docker · GitHub Actions' }, { id: 'auth', label: 'BCrypt · stateless JWT' }], edges: [{ from: 'api', to: 'db' }, { from: 'ci', to: 'api' }, { from: 'auth', to: 'api' }] } },
    // TODO: Confirm this project and add its verified repository URL before publishing a source link.
  },
  {
    id: 'afyaflow', name: 'AfyaFlow', category: 'Hospital management system', status: 'In progress',
    summary: 'A hospital management system with appointment and queue workflows, role-specific dashboards, and live appointment status updates.',
    role: 'Started as a group project; now extended independently', stack: ['React', 'Java', 'Spring Boot', 'PostgreSQL', 'JWT', 'WebSocket', 'gRPC'], focus: 'Role-based workflows and service boundaries',
    facts: ['The system uses JWT-based role-based access control for doctor, admin, and patient dashboards.', 'Appointment booking and queue management support the primary workflows.', 'WebSocket carries live appointment status updates.', 'A separate gRPC service handles records.'],
    decisions: ['Use a separate gRPC records service.', 'Use WebSocket for live appointment status updates.'], featured: false,
    visuals: {
      architecture: { nodes: [{ id: 'react', label: 'React dashboards' }, { id: 'api', label: 'Spring Boot API', note: 'JWT + RBAC' }, { id: 'db', label: 'PostgreSQL' }, { id: 'ws', label: 'WebSocket', note: 'Appointment status' }, { id: 'grpc', label: 'gRPC records service' }], edges: [{ from: 'react', to: 'api' }, { from: 'api', to: 'db' }, { from: 'api', to: 'ws' }, { from: 'api', to: 'grpc' }] },
      flow: { nodes: [{ id: 'book', label: 'Appointment booking' }, { id: 'queue', label: 'Queue management' }, { id: 'status', label: 'Live status update' }], edges: [{ from: 'book', to: 'queue' }, { from: 'queue', to: 'status' }] },
    },
    // TODO: Confirm and add the repository URL when available; no URL was supplied.
  }
]

export const technologyGroups = [
  { title: 'Languages', items: ['Java', 'Python', 'TypeScript', 'JavaScript', 'SQL'] },
  { title: 'Backend', items: ['Spring Boot', 'REST APIs', 'Hono'] },
  { title: 'Data', items: ['PostgreSQL', 'MySQL', 'Neon', 'Cloudflare D1', 'Drizzle ORM', 'Flyway'] },
  { title: 'Tools & platforms', items: ['Maven', 'Docker', 'Git', 'GitHub', 'Vercel', 'Cloudflare Workers'] },
]

export const technologyIconSlugs: Record<string, string> = {
  Java: 'openjdk', 'Spring Boot': 'springboot', PostgreSQL: 'postgresql', Maven: 'apachemaven', Flyway: 'flyway',
  TypeScript: 'typescript', 'Next.js': 'nextdotjs', Vercel: 'vercel', React: 'react', Vite: 'vite', Hono: 'hono',
  'Cloudflare Workers': 'cloudflareworkers', 'Cloudflare D1': 'cloudflare', Python: 'python', JavaScript: 'javascript',
  MySQL: 'mysql', 'Drizzle ORM': 'drizzle', Git: 'git', GitHub: 'github', Docker: 'docker', Solidity: 'solidity',
  Web3j: 'ethereum', Hardhat: 'hardhat', 'REST APIs': 'fastapi', SQL: 'postgresql', Neon: 'neon',
}

export const skills = [
  { name: 'Java & object-oriented programming', group: 'Backend', description: 'Application logic and Java backend development.' },
  { name: 'Spring Boot & REST APIs', group: 'Backend', description: 'RESTful endpoints, request validation, and service logic.' },
  { name: 'Relational databases', group: 'Data', description: 'PostgreSQL, MySQL, relational design, and data integrity.' },
  { name: 'Migrations & build tooling', group: 'Data', description: 'Flyway schema migrations and Maven builds.' },
  { name: 'Serverless development', group: 'Platforms', description: 'Hono, Cloudflare Workers, and Cloudflare D1.' },
  { name: 'Networking & diagnostics', group: 'Foundations', description: 'TCP/IP, router and switch configuration, and network diagnostics.' },
]

export const experience = [
  { role: 'Independent Software Developer', organisation: 'Self-employed · Nakuru, Kenya', period: 'September 2025 — Present', points: ['Develop backend features using Java and Spring Boot, applying object-oriented principles and structured business logic.', 'Design REST APIs and implement request validation for application workflows.', 'Model relational data with PostgreSQL, manage schema changes with Flyway, and debug API and database issues.'] },
  { role: 'IT Field Technician Intern — Network installation', organisation: 'SkyLink Networks Limited · Nakuru, Kenya', period: 'May 2026 — August 2026', points: ['Installed and configured wireless access points, routers, switches, and network cabling.', 'Diagnosed connectivity issues, verified wireless signal performance, and documented installation and repair work.'] },
]

export const education = {
  degree: 'Bachelor of Science in Computer Science',
  institution: 'Egerton University · Njoro, Kenya',
  completion: 'Expected November 2027',
  coursework: 'Data Structures and Algorithms, Object-Oriented Programming (Java), Database Management Systems, Software Engineering, Computer Networks, Operating Systems, Cloud and Distributed Systems, Systems Analysis and Design.',
}

export const journal = [
  { id: 'follow-the-request', date: 'Engineering note', category: 'Backend', title: 'Follow the request before changing the code', intro: 'When an API behaves unexpectedly, tracing the request through validation, business logic, and persistence gives a clearer starting point than guessing at a fix.', body: 'My backend work has made me pay closer attention to the full path a request takes. A controller may accept the input, but the service rules and database constraints determine what the operation really means. Looking at those boundaries in sequence makes it easier to locate where expectations and behaviour diverge.', technologies: ['Java', 'Spring Boot', 'PostgreSQL'], projectId: 'order-processing-system' },
  { id: 'schema-as-history', date: 'Engineering note', category: 'Databases', title: 'A database schema has a history', intro: 'Versioned migrations make structural changes easier to understand and repeat.', body: 'Using Flyway in the Order Processing System has reinforced the value of describing schema changes explicitly. A migration records how the database evolves, which makes the relationship between application code and its data model easier to follow.', technologies: ['PostgreSQL', 'Flyway', 'Maven'], projectId: 'order-processing-system' },
  { id: 'systems-have-boundaries', date: 'Engineering note', category: 'Systems', title: 'Systems become easier to reason about at their boundaries', intro: 'APIs, database schemas, and network links are places where assumptions become visible.', body: 'My software and networking experience both point to the same habit: identify where one part of a system hands work to another. Clear boundaries give you a place to validate input, inspect failures, and explain what the next component can rely on.', technologies: ['REST APIs', 'TCP/IP', 'Relational design'] },
]

export const inspiration = [
  'Make the next state of the system easier to understand than the last.',
  'A useful API makes its promises clear and its failures legible.',
  'Debugging starts with evidence: follow the data, then test the assumption.',
  'Good schema changes tell a story that another engineer can retrace.',
]

export const guide = [
  { number: '01', title: 'Selected work', description: 'Applications and system design, with project status made clear.', href: '/projects' },
  { number: '02', title: 'Engineering toolkit', description: 'Languages, backend frameworks, databases, and tools.', href: '/skills' },
  { number: '03', title: 'Experience', description: 'Software development, networking, and computer science studies.', href: '/experience' },
  { number: '04', title: 'Interactive lab', description: 'Explore API requests and backend concepts in the browser.', href: '/playground' },
]

export const services = [
  { id: 'rest-apis', title: 'REST API development', description: 'Build clearly structured endpoints with request validation and Java business logic.', stack: ['Java', 'Spring Boot', 'PostgreSQL'], icon: 'api' },
  { id: 'data-design', title: 'Database design and migrations', description: 'Model relational data and keep schema changes versioned and repeatable.', stack: ['PostgreSQL', 'Flyway', 'MySQL'], icon: 'database' },
  { id: 'web-apps', title: 'Full-stack web applications', description: 'Connect usable web interfaces to application workflows and persistent data.', stack: ['React', 'Next.js', 'TypeScript'], icon: 'web' },
  { id: 'serverless', title: 'Serverless applications', description: 'Build lightweight API routes and data features on edge platforms.', stack: ['Hono', 'Cloudflare Workers', 'Cloudflare D1'], icon: 'cloud' },
] as const

export const workProcess = [
  { title: 'Discuss', description: 'Share the problem, goals, and context.' },
  { title: 'Scope', description: 'Agree on a practical first version and boundaries.' },
  { title: 'Build', description: 'Implement, review, and refine the agreed work.' },
  { title: 'Hand over', description: 'Walk through the result and its next steps.' },
] as const

export const faq = [
  { question: 'How do we get started?', answer: 'Send me a short description of the problem, the outcome you have in mind, and any relevant deadlines. We can discuss the scope by email or WhatsApp.' },
  { question: 'What technologies do you work with?', answer: 'My main backend focus is Java, Spring Boot, REST APIs, PostgreSQL, and Flyway. I also build with React, Next.js, TypeScript, Hono, and Cloudflare Workers.' },
  { question: 'What opportunities are you open to?', answer: 'I am open to backend engineering roles, internships, freelance projects, and technical collaborations. I am based in Nakuru, Kenya (EAT).' },
  { question: 'Where can I review your code?', answer: 'Visit my public GitHub profile to browse available repositories. Project-specific repository links appear on case-study pages when verified.' },
] as const
