import { motion, useReducedMotion } from 'framer-motion'
import type { Project } from '../../types/project'
import { staggerContainer } from '../../utils/animations'
import { ProjectCard } from './ProjectCard'

interface ProjectGridProps {
  readonly projects: readonly Project[]
  readonly onSelect: (id: string) => void
}

export function ProjectGrid({ projects, onSelect }: ProjectGridProps) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.div
      variants={shouldReduceMotion ? undefined : staggerContainer}
      initial={shouldReduceMotion ? false : 'hidden'}
      whileInView={shouldReduceMotion ? undefined : 'visible'}
      viewport={{ once: true, margin: '-60px' }}
      className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
    >
      {projects.map((project) => (
        <ProjectCard key={project.id} project={project} onSelect={onSelect} />
      ))}
    </motion.div>
  )
}
