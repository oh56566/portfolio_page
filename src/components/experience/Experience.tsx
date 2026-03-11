import { experiences } from '../../data/experience'
import { SECTION_IDS } from '../../utils/constants'
import { Section } from '../layout/Section'
import { TimelineItem } from './TimelineItem'

export function Experience() {
  return (
    <Section
      id={SECTION_IDS.experience}
      title="Experience"
      className="bg-bg-secondary/30"
    >
      <div className="relative overflow-x-clip">
        {/* Vertical timeline line */}
        <div className="absolute left-4 top-0 h-full w-px bg-border md:left-1/2 md:-translate-x-1/2" />

        {experiences.map((exp, index) => (
          <TimelineItem key={exp.id} experience={exp} index={index} />
        ))}
      </div>
    </Section>
  )
}
