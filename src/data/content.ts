export type ProjectStatus = 'In progress' | 'Design stage' | 'Deployed'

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
  featured: boolean
}

export const profile = {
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
  emailSubject: 'Let’s collaborate',
  emailBody: 'Hi James,\n\nI came across your portfolio and would like to discuss a collaboration or opportunity.\n\nBest regards,\n',
  whatsappMessage: 'Hi James, I saw your portfolio and would like to discuss a collaboration.',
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
    decisions: ['Use public book services for discovery and reading content.', 'Use PostgreSQL data operations with a typed ORM.'], live: 'https://gwen-books.vercel.app/', repository: 'https://github.com/James-oss796/GwenBooks', featured: true,
  },
  {
    id: 'koditrack', name: 'KodiTrack', category: 'Full-stack application', status: 'Deployed',
    summary: 'A property management application covering tenant records, property units, and day-to-day management workflows.',
    role: 'Full-stack development', stack: ['React', 'TypeScript', 'Vite', 'Hono', 'Cloudflare Workers', 'Cloudflare D1'], focus: 'Serverless APIs and relational persistence',
    facts: ['Built a serverless backend using Hono and Cloudflare Workers.', 'Used Cloudflare D1 for relational data persistence.', 'The application is deployed at koditrack.koditrack.workers.dev.'],
    preview : "/images/projects/koditrack.png",
    decisions: ['Use Hono for API routes on Cloudflare Workers.', 'Use D1 for relational application data.'], live: 'https://koditrack.koditrack.workers.dev/', repository: 'https://github.com/James-oss796/Koditrack', featured: true,
  },
  {
    id: 'pesachain', name: 'PesaChain', category: 'System design', status: 'Design stage',
    summary: 'A designed microfinance loan management architecture combining PostgreSQL financial records with blockchain event verification.',
    role: 'Architecture and backend design', stack: ['Java', 'Spring Boot', 'PostgreSQL', 'Web3j', 'Solidity', 'Hardhat'], focus: 'Loan lifecycle modelling and event-recording flows',
    facts: ['Defined loan lifecycle workflows and relational data structures.', 'Specified backend integration using Java, Spring Boot, and Web3j.', 'Designed event-recording flows for loan approvals, disbursements, and repayments.'],
    preview : "/images/projects/pesachain.png",
    decisions: ['Keep financial records in PostgreSQL and use blockchain for event verification in the proposed architecture.'], repository: 'https://github.com/James-oss796/web3_PesaChain', featured: true,
  },
  {
    id: 'order-processing-system', name: 'Order Processing System', category: 'Backend application', status: 'In progress',
    summary: 'A Java and Spring Boot backend connected to PostgreSQL for product management operations.',
    role: 'Independent project', stack: ['Java', 'Spring Boot', 'PostgreSQL', 'Maven', 'Flyway'], focus: 'REST endpoints, persistence, and repeatable schema changes',
    facts: ['Implemented product retrieval endpoints backed by PostgreSQL.', 'Configured Maven dependencies and Flyway migrations for application builds and database schema changes.', 'Currently extending CRUD functionality and error handling.'],
    decisions: ['Keep database schema changes versioned with Flyway.', 'Build the product operations incrementally and describe the current scope accurately.'], featured: true,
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
