import { motion, useReducedMotion } from 'framer-motion'
import { skillGroups } from '../../data/skills'
import { staggerContainer } from '../../utils/animations'
import { SECTION_IDS } from '../../utils/constants'
import { Section } from '../layout/Section'
import { SkillCard } from './SkillCard'

export function Skills() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <Section id={SECTION_IDS.skills} title="Skills" className="bg-bg-secondary/30">
      <div className="space-y-10">
        {skillGroups.map((group) => (
          <div key={group.category}>
            <h3 className="mb-4 text-lg font-semibold text-text-secondary">{group.category}</h3>
            <motion.div
              variants={shouldReduceMotion ? undefined : staggerContainer}
              initial={shouldReduceMotion ? false : 'hidden'}
              whileInView={shouldReduceMotion ? undefined : 'visible'}
              viewport={{ once: true, margin: '-60px' }}
              className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4"
            >
              {group.skills.map((skill) => (
                <SkillCard key={skill.name} skill={skill} />
              ))}
            </motion.div>
          </div>
        ))}
      </div>
    </Section>
  )
}
