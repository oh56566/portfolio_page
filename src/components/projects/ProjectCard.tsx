import { motion } from 'framer-motion'
import { FiExternalLink, FiGithub, FiSearch } from 'react-icons/fi'
import type { Project } from '../../types/project'
import { fadeInUp } from '../../utils/animations'
import { cn } from '../../utils/cn'
import { ProjectTechBadge } from './ProjectTechBadge'

interface ProjectCardProps {
  readonly project: Project
  readonly onSelect: (id: string) => void
}

export function ProjectCard({ project, onSelect }: ProjectCardProps) {
  const githubLink = project.links.find((l) => l.type === 'github')
  const demoLink = project.links.find((l) => l.type === 'demo')

  return (
    <motion.article
      variants={fadeInUp}
      whileHover={{ y: -5 }}
      className={cn(
        'group cursor-pointer overflow-hidden rounded-2xl border border-border bg-bg-card transition-colors hover:border-border-hover',
        project.featured && 'md:col-span-2',
      )}
      onClick={() => onSelect(project.id)}
    >
      <div className="group/image relative aspect-video overflow-hidden">
        <img
          src={project.thumbnail}
          alt={project.title}
          loading="lazy"
          className={cn(
            'h-full w-full transition-transform duration-500 group-hover/image:scale-105',
            project.imageAspect === 'portrait'
              ? 'object-contain bg-bg-secondary'
              : 'object-cover',
          )}
        />

        <div className="absolute inset-0 flex items-center justify-center gap-3 bg-bg-primary/80 opacity-0 backdrop-blur-sm transition-opacity group-hover/image:opacity-100">
          {githubLink ? (
            <a
              href={githubLink.url}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="rounded-full border border-border bg-bg-card p-3 text-text-primary transition-colors hover:border-accent hover:text-accent"
              aria-label="View source code"
            >
              <FiGithub size={18} />
            </a>
          ) : null}
          {demoLink ? (
            <a
              href={demoLink.url}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="rounded-full border border-border bg-bg-card p-3 text-text-primary transition-colors hover:border-accent hover:text-accent"
              aria-label="View live demo"
            >
              <FiExternalLink size={18} />
            </a>
          ) : null}
          <button
            type="button"
            className="rounded-full border border-border bg-bg-card p-3 text-text-primary transition-colors hover:border-accent hover:text-accent"
            aria-label="View project details"
          >
            <FiSearch size={18} />
          </button>
        </div>
      </div>

      <div className="p-5">
        <div className="mb-2 flex items-center justify-between">
          <h3 className="text-lg font-semibold">{project.title}</h3>
          <span className="text-xs text-text-muted">{project.completedAt}</span>
        </div>
        <p className="mb-3 line-clamp-2 text-sm text-text-secondary">{project.description}</p>
        <div className="flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <ProjectTechBadge key={tech} name={tech} />
          ))}
        </div>
      </div>
    </motion.article>
  )
}
