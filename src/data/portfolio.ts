export interface SkillCategory {
  id: 'backend' | 'frontend' | 'database' | 'tooling'
  label: string
  description: string
  items: string[]
}

export interface ProjectItem {
  slug: string
  title: string
  tagline: string
  description: string
  category: 'Full Stack' | 'Frontend'
  status: 'Live Demo' | 'GitHub'
  tech: string[]
  github: string
  demo: string | null
  caseStudy: {
    overview: string
    architecture: string[]
    highlights: string[]
  }
}

export interface ExperienceItem {
  company: string
  role: string
  period: string
  duration: string
  location: string
  workMode: string
  type: string
  description: string
  responsibilities: string[]
  tech: string[]
}

export interface EducationItem {
  institution: string
  degree: string
  field: string
  period: string
}

export const personalInfo = {
  firstName: 'Venkata',
  middleAndLast: 'Satyanarayana Agravarapu',
  fullName: 'Venkata Satyanarayana Agravarapu',
  shortName: 'AVS',
  role: 'Software Development Engineer I (SDE I)',
  headline: 'Experienced Full-Stack Developer',
  experience: '4+ Years',
  tenureNote: 'Aug 2022 – Present',
  company: 'Zenwork, Inc',
  location: 'Hyderabad, Telangana, India',
  email: 'venkata.a15@gmail.com',
  githubHandle: '@nameissatya',
  github: 'https://github.com/nameissatya',
  linkedinHandle: 'venkata-satyanarayana-agravarapu',
  linkedin: 'https://www.linkedin.com/in/venkata-satyanarayana-agravarapu/',
  website: 'https://nameissatya.vercel.app',
  bio: 'Experienced Full-Stack Developer with 4+ years building scalable, secure, and modern web applications with C#, ASP.NET Core, React.js, Next.js, TypeScript, and SQL Server.',
  aboutParagraphs: [
    'I am an Experienced Full-Stack Developer with 4+ years of professional experience at Zenwork, Inc, designing and delivering end-to-end web applications.',
    'My core stack pairs backend engineering in C#, .NET Core, ASP.NET Core, ASP.NET MVC, and SQL Server with modern frontend interfaces built in React.js, Next.js, TypeScript, Redux.js, JavaScript, HTML5, and CSS3.',
    'Alongside feature delivery in Agile sprints using GitHub, I work with JMeter for application performance and load testing to ensure reliability under scale.',
  ],
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'backend',
    label: 'Backend & APIs',
    description: 'Server-side architecture, web APIs, and business logic',
    items: [
      'C#',
      'ASP.NET Core',
      'ASP.NET MVC',
      '.NET Core',
      'REST APIs',
      'C',
    ],
  },
  {
    id: 'frontend',
    label: 'Frontend & UI',
    description: 'Interactive, responsive, and accessible web applications',
    items: [
      'React.js',
      'Next.js',
      'TypeScript',
      'Redux.js',
      'JavaScript',
      'Tailwind CSS',
      'HTML5',
      'CSS3',
    ],
  },
  {
    id: 'database',
    label: 'Databases & Caching',
    description: 'Relational data modeling, querying, and caching',
    items: [
      'Microsoft SQL Server',
      'SQL Server Management Studio',
      'PostgreSQL',
      'Redis',
    ],
  },
  {
    id: 'tooling',
    label: 'Testing & Workflow',
    description: 'Performance validation, version control, and Agile delivery',
    items: [
      'JMeter',
      'Git',
      'GitHub',
      'Agile Application Development',
    ],
  },
]

export const experiences: ExperienceItem[] = [
  {
    company: 'Zenwork, Inc',
    role: 'Software Development Engineer I (SDE I)',
    period: 'Aug 2022 – Present',
    duration: '4+ Years',
    location: 'Hyderabad, Telangana, India',
    workMode: 'On-site',
    type: 'Full-time',
    description:
      'Developing and maintaining production full-stack web applications across .NET backend services, SQL Server data layers, and React/Next.js frontend experiences.',
    responsibilities: [
      'Develop and maintain full-stack web applications using C#, ASP.NET Core, ASP.NET MVC, .NET Core, React.js, Next.js, and Microsoft SQL Server.',
      'Build responsive, state-driven frontend interfaces with React.js, Redux.js, TypeScript, JavaScript, HTML5, and CSS3.',
      'Design and maintain backend application logic, REST APIs, and SQL Server queries using SQL Server Management Studio.',
      'Conduct application load and performance testing with JMeter to validate stability and responsiveness.',
      'Collaborate across Agile sprints using GitHub for version control, pull requests, and code reviews.',
    ],
    tech: [
      'C#',
      'ASP.NET Core',
      'ASP.NET MVC',
      '.NET Core',
      'React.js',
      'Next.js',
      'Redux.js',
      'JavaScript',
      'SQL Server',
      'JMeter',
      'GitHub',
    ],
  },
]

export const projects: ProjectItem[] = [
  {
    slug: 'royaldryfruits',
    title: 'RoyalDryFruits',
    tagline: 'Clean Architecture .NET E-Commerce Platform & Admin Portal',
    description:
      'Full-stack e-commerce platform pairing a layered .NET Clean Architecture backend with a React storefront and dedicated admin management portal.',
    category: 'Full Stack',
    status: 'GitHub',
    tech: ['C#', '.NET', 'React', 'React Router', 'Tailwind CSS', 'JWT'],
    github: 'https://github.com/nameissatya/RoyalDryFruits',
    demo: null,
    caseStudy: {
      overview:
        'A multi-app commerce system structured around Clean Architecture on the backend and separate customer and admin React applications on the frontend.',
      architecture: [
        'Backend separated into API, Application, Domain, and Infrastructure projects under RoyalDryFruits.slnx.',
        'Two independent React 19 + Vite + Tailwind CSS frontends: customer storefront (royaldryfruits-app) and admin-portal.',
        'JWT-authenticated API integration with dedicated documentation covering project setup and architecture.',
      ],
      highlights: [
        'Clean Architecture separation of concerns across 4 .NET projects',
        'Dedicated customer storefront and admin management portal',
        'Structured repository documentation and containerization support',
      ],
    },
  },
  {
    slug: 'lender-management',
    title: 'LendLedger',
    tagline: 'Modular Lending & Ledger Management Application',
    description:
      'Next.js and TypeScript financial ledger application organized with feature-based modules, service layers, and Zod-validated forms.',
    category: 'Frontend',
    status: 'GitHub',
    tech: ['Next.js', 'React', 'TypeScript', 'React Hook Form', 'Zod', 'Tailwind CSS'],
    github: 'https://github.com/nameissatya/lender-management',
    demo: null,
    caseStudy: {
      overview:
        'A structured Next.js application designed around clean separation of UI components, domain features, state store, and validation schemas.',
      architecture: [
        'Modular src/ layout split across features/, services/, store/, contexts/, hooks/, and types/.',
        'Strict schema validation using Zod paired with React Hook Form via @hookform/resolvers.',
        'Built on Next.js App Router with Tailwind CSS v4 styling.',
      ],
      highlights: [
        'Feature-modular codebase with dedicated service and store layers',
        'Type-safe form workflows backed by Zod schema validation',
        'Clean TypeScript architecture built for maintainability',
      ],
    },
  },
  {
    slug: 'code-kathalu',
    title: 'Code Kathalu',
    tagline: 'Interactive Developer Storytelling & Code Learning App',
    description:
      'Interactive web app presenting programming concepts through structured layouts, syntax-highlighted code blocks, and smooth UI transitions.',
    category: 'Frontend',
    status: 'Live Demo',
    tech: ['React', 'JavaScript', 'Vite', 'Tailwind CSS', 'Framer Motion', 'React Router'],
    github: 'https://github.com/nameissatya/code-kathalu',
    demo: 'https://code-kathalu.vercel.app',
    caseStudy: {
      overview:
        'A live interactive learning platform designed to make technical concepts approachable through guided UI flows and readable code examples.',
      architecture: [
        'React 19 + Vite SPA with multi-page routing via React Router v7.',
        'Rich syntax highlighting powered by react-syntax-highlighter.',
        'Smooth section and view transitions with Framer Motion and Tailwind CSS v4.',
      ],
      highlights: [
        'Live production deployment on Vercel',
        'Custom syntax-highlighted code walkthroughs',
        'Responsive layout with dedicated routes and data-driven content',
      ],
    },
  },
]

export const education: EducationItem[] = [
  {
    institution: 'KGRL College (PG Courses)',
    degree: 'Bachelor of Science (B.Sc.)',
    field: 'Computer Science',
    period: 'Jul 2018 – Aug 2021',
  },
]

export const githubProfileStats = {
  username: 'nameissatya',
  profileUrl: 'https://github.com/nameissatya',
  fallbackPublicRepos: 6,
  featuredRepositories: [
    {
      name: 'RoyalDryFruits',
      language: 'C# / React',
      summary: 'Clean Architecture .NET backend + storefront & admin React apps',
      url: 'https://github.com/nameissatya/RoyalDryFruits',
    },
    {
      name: 'lender-management',
      language: 'TypeScript',
      summary: 'Next.js ledger system with Zod + React Hook Form validation',
      url: 'https://github.com/nameissatya/lender-management',
    },
    {
      name: 'code-kathalu',
      language: 'JavaScript',
      summary: 'Interactive developer storytelling & code learning platform',
      url: 'https://github.com/nameissatya/code-kathalu',
    },
  ],
}
