import type { SkillGroup } from '../types/skill'

export const skillGroups: readonly SkillGroup[] = [
  {
    category: 'Frontend',
    skills: [
      { name: 'React', icon: 'SiReact', proficiency: 'expert' },
      { name: 'TypeScript', icon: 'SiTypescript', proficiency: 'expert' },
      { name: 'Next.js', icon: 'SiNextdotjs', proficiency: 'advanced' },
      { name: 'Tailwind CSS', icon: 'SiTailwindcss', proficiency: 'expert' },
      { name: 'Framer Motion', icon: 'SiFramer', proficiency: 'advanced' },
    ],
  },
  {
    category: 'Backend',
    skills: [
      { name: 'Node.js', icon: 'SiNodedotjs', proficiency: 'advanced' },
      { name: 'Python', icon: 'SiPython', proficiency: 'intermediate' },
      { name: 'PostgreSQL', icon: 'SiPostgresql', proficiency: 'advanced' },
    ],
  },
  {
    category: 'Tools',
    skills: [
      { name: 'Git', icon: 'SiGit', proficiency: 'expert' },
      { name: 'Docker', icon: 'SiDocker', proficiency: 'intermediate' },
      { name: 'Figma', icon: 'SiFigma', proficiency: 'intermediate' },
    ],
  },
]
