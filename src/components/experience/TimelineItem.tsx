import { motion, useReducedMotion } from 'framer-motion'
import type { Experience } from '../../types/experience'
import { fadeInLeft, fadeInRight } from '../../utils/animations'
import { ProjectTechBadge } from '../projects/ProjectTechBadge'

interface TimelineItemProps {
  readonly experience: Experience
  readonly index: number
}

export function TimelineItem({ experience, index }: TimelineItemProps) {
  const shouldReduceMotion = useReducedMotion()
  const isEven = index % 2 === 0

  return (
    <div className="relative pb-12 last:pb-0">
      {/* Dot on the line */}
      <div className="absolute left-4 top-1 z-10 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-accent bg-bg-primary md:left-1/2" />

      {/* Content card */}
      <motion.div
        variants={
          shouldReduceMotion ? undefined : isEven ? fadeInLeft : fadeInRight
        }
        initial={shouldReduceMotion ? false : 'hidden'}
        whileInView={shouldReduceMotion ? undefined : 'visible'}
        viewport={{ once: true, margin: '-80px' }}
        className={`ml-10 md:ml-0 md:w-[calc(50%-2rem)] ${isEven ? 'md:mr-auto' : 'md:ml-auto'}`}
      >
        <div className="rounded-2xl border border-border bg-bg-card p-5 transition-colors hover:border-border-hover">
          <p className="mb-1 text-sm font-medium text-accent">
            {experience.period}
          </p>
          <h3 className="text-lg font-semibold">{experience.role}</h3>
          <p className="mb-3 text-sm text-text-muted">{experience.company}</p>
          <p className="mb-3 text-sm leading-relaxed text-text-secondary">
            {experience.description}
          </p>

          {experience.achievements.length > 0 ? (
            <ul className="mb-3 space-y-1.5">
              {experience.achievements.map((achievement) => (
                <li
                  key={achievement}
                  className="flex gap-2 text-sm text-text-secondary"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  {achievement}
                </li>
              ))}
            </ul>
          ) : null}

          <div className="flex flex-wrap gap-2">
            {experience.techStack.map((tech) => (
              <ProjectTechBadge key={tech} name={tech} />
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  )
}
