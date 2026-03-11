import type { Experience } from '../types/experience'

export const experiences: readonly Experience[] = [
  {
    id: 'company-a',
    company: 'Tech Company A',
    role: 'Frontend Developer',
    period: '2024.01 - Present',
    description:
      'Led frontend development for the main product, improving performance and user experience.',
    achievements: [
      'Reduced page load time by 40% through code splitting and lazy loading',
      'Built a design system used across 5 product teams',
      'Mentored 3 junior developers',
    ],
    techStack: ['React', 'TypeScript', 'GraphQL'],
  },
  {
    id: 'company-b',
    company: 'Startup B',
    role: 'Full-Stack Developer',
    period: '2022.06 - 2023.12',
    description:
      'Built and maintained web applications from concept to production as part of a small team.',
    achievements: [
      'Developed the core product MVP in 3 months',
      'Implemented CI/CD pipeline reducing deployment time by 60%',
    ],
    techStack: ['Next.js', 'Node.js', 'PostgreSQL'],
  },
]
