import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const personalInfo = {
  name: 'Venkata Satyanarayana',
  lastName: 'Agravarapu',
  fullName: 'Venkata Satyanarayana Agravarapu',
  shortName: 'AVS',
  role: 'Full Stack Developer',
  stack: '.NET + React',
  experience: '3.6 Years',
  location: 'Hyderabad, India',
  email: 'venkata.a15@gmail.com',
  github: 'https://github.com/nameissatya',
  linkedin: 'https://www.linkedin.com/in/venkata-satyanarayana-agravarapu/',
  bio: 'Crafting scalable web applications with .NET Core and React. Passionate about clean architecture, performance optimization, and building products that matter.',
  bio2: 'Currently at a product-based company, I bridge the gap between robust backend systems and intuitive user interfaces — delivering end-to-end solutions that scale.',
}

export const skills = {
  frontend: [
    { name: 'React', level: 90, icon: '⚛️' },
    { name: 'TypeScript', level: 85, icon: '🔷' },
    { name: 'Next.js', level: 82, icon: '▲' },
    { name: 'Tailwind CSS', level: 88, icon: '🎨' },
    { name: 'JavaScript', level: 90, icon: '💛' },
    { name: 'HTML/CSS', level: 95, icon: '🌐' },
  ],
  backend: [
    { name: '.NET Core', level: 88, icon: '🔵' },
    { name: 'C#', level: 87, icon: '💜' },
    { name: 'Java', level: 75, icon: '☕' },
    { name: 'REST APIs', level: 92, icon: '🔌' },
    { name: 'C', level: 70, icon: '⚙️' },
  ],
  database: [
    { name: 'SQL Server', level: 85, icon: '🗄️' },
    { name: 'PostgreSQL', level: 80, icon: '🐘' },
    { name: 'Redis', level: 75, icon: '🔴' },
  ],
  tools: [
    { name: 'Git', level: 90, icon: '🌿' },
    { name: 'JMeter', level: 78, icon: '📊' },
    { name: 'REST APIs', level: 92, icon: '🔗' },
  ],
}

export const techStack = [
  { name: 'React', color: '#61DAFB', category: 'Frontend' },
  { name: 'Next.js', color: '#ffffff', category: 'Frontend' },
  { name: 'TypeScript', color: '#3178C6', category: 'Frontend' },
  { name: 'Tailwind', color: '#38BDF8', category: 'Frontend' },
  { name: 'JavaScript', color: '#F7DF1E', category: 'Frontend' },
  { name: '.NET Core', color: '#512BD4', category: 'Backend' },
  { name: 'C#', color: '#9B4F96', category: 'Backend' },
  { name: 'Java', color: '#F89820', category: 'Backend' },
  { name: 'SQL Server', color: '#CC2927', category: 'Database' },
  { name: 'PostgreSQL', color: '#336791', category: 'Database' },
  { name: 'Redis', color: '#DC382D', category: 'Database' },
  { name: 'Git', color: '#F05032', category: 'Tools' },
  { name: 'JMeter', color: '#D22128', category: 'Tools' },
  { name: 'REST APIs', color: '#39d353', category: 'Tools' },
]

export const projects = [
  {
    title: 'Enterprise ERP Platform',
    description: 'Full-stack ERP solution with .NET Core microservices backend and React frontend. Handles inventory, HR, and financial modules with real-time dashboards.',
    tech: ['.NET Core', 'React', 'SQL Server', 'Redis', 'TypeScript'],
    type: 'Full Stack',
    status: 'Production',
    highlights: ['Microservices architecture', 'Real-time dashboards', '99.9% uptime SLA'],
    github: '#',
    demo: '#',
  },
  {
    title: 'Performance Monitoring Suite',
    description: 'JMeter-based load testing framework integrated with CI/CD pipeline. Automated performance regression detection with custom reporting dashboards.',
    tech: ['JMeter', 'Java', 'PostgreSQL', 'Next.js', 'REST APIs'],
    type: 'DevOps / Fullstack',
    status: 'Production',
    highlights: ['CI/CD integration', 'Auto regression detection', 'Custom analytics'],
    github: '#',
    demo: '#',
  },
  {
    title: 'E-Commerce API Gateway',
    description: 'High-performance .NET Core API gateway serving 50k+ daily requests. Redis caching layer, JWT authentication, and comprehensive Swagger documentation.',
    tech: ['.NET Core', 'C#', 'Redis', 'SQL Server', 'JWT'],
    type: 'Backend',
    status: 'Production',
    highlights: ['50k+ daily requests', 'Redis caching', 'JWT auth'],
    github: '#',
    demo: '#',
  },
  {
    title: 'React Component Library',
    description: 'Reusable component system built with React, TypeScript, and Tailwind CSS. Storybook documentation with accessibility-first design principles.',
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Storybook'],
    type: 'Frontend',
    status: 'Open Source',
    highlights: ['50+ components', 'WCAG 2.1 compliant', 'Full TypeScript'],
    github: '#',
    demo: '#',
  },
]

export const experience = [
  {
    company: 'Zenwork, Inc',
    role: 'Full Stack Developer',
    period: '2022 – Present',
    duration: '3.6 Years',
    location: 'Hyderabad, India',
    type: 'Full-time',
    description: 'Building and maintaining enterprise-grade web applications using .NET Core and React. Key contributor to architectural decisions and performance optimizations.',
    achievements: [
      'Architected microservices-based backend reducing system latency by 40%',
      'Led migration from legacy .NET Framework to .NET Core 7',
      'Implemented Redis caching strategy improving API response times by 60%',
      'Built React-based admin dashboard serving 500+ internal users daily',
      'Established JMeter performance testing pipeline integrated with CI/CD',
      'Mentored 2 junior developers on best practices and code reviews',
    ],
    tech: ['.NET Core', 'React', 'TypeScript', 'SQL Server', 'Redis', 'Git'],
  },
]
