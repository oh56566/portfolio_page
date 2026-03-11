import { motion } from 'framer-motion'
import {
  SiDocker,
  SiFigma,
  SiFramer,
  SiGit,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPython,
  SiReact,
  SiTailwindcss,
  SiTypescript,
} from 'react-icons/si'
import { HiMiniCodeBracketSquare } from 'react-icons/hi2'
import type { IconType } from 'react-icons/lib'
import type { Skill } from '../../types/skill'
import { scaleIn } from '../../utils/animations'

interface SkillCardProps {
  readonly skill: Skill
}

const iconMap: Record<string, IconType> = {
  SiReact,
  SiTypescript,
  SiNextdotjs,
  SiTailwindcss,
  SiFramer,
  SiNodedotjs,
  SiPython,
  SiPostgresql,
  SiGit,
  SiDocker,
  SiFigma,
}

function getProficiencyLabel(proficiency: Skill['proficiency']) {
  if (proficiency === 'expert') {
    return 'Expert'
  }
  if (proficiency === 'advanced') {
    return 'Advanced'
  }
  return 'Intermediate'
}

export function SkillCard({ skill }: SkillCardProps) {
  const Icon = iconMap[skill.icon] ?? HiMiniCodeBracketSquare

  return (
    <motion.div
      variants={scaleIn}
      className="flex items-center gap-3 rounded-xl border border-border bg-bg-card p-4 transition-colors hover:border-border-hover hover:bg-bg-card-hover"
    >
      <Icon className="shrink-0 text-2xl text-accent" aria-hidden="true" />
      <div className="min-w-0">
        <p className="truncate font-medium">{skill.name}</p>
        <p className="text-xs text-text-muted">{getProficiencyLabel(skill.proficiency)}</p>
      </div>
    </motion.div>
  )
}
