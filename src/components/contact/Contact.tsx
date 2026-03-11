import { motion, useReducedMotion } from 'framer-motion'
import { personalInfo } from '../../data/personal'
import { fadeInUp } from '../../utils/animations'
import { SECTION_IDS } from '../../utils/constants'
import { Section } from '../layout/Section'
import { SocialLinks } from './SocialLinks'

export function Contact() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <Section id={SECTION_IDS.contact} title="Contact">
      <div className="mx-auto max-w-2xl text-center">
        <motion.p
          variants={shouldReduceMotion ? undefined : fadeInUp}
          initial={shouldReduceMotion ? false : 'hidden'}
          whileInView={shouldReduceMotion ? undefined : 'visible'}
          viewport={{ once: true, margin: '-80px' }}
          className="mb-4 text-lg text-text-secondary"
        >
          Interested in working together? Feel free to reach out.
        </motion.p>

        <motion.a
          variants={shouldReduceMotion ? undefined : fadeInUp}
          initial={shouldReduceMotion ? false : 'hidden'}
          whileInView={shouldReduceMotion ? undefined : 'visible'}
          viewport={{ once: true, margin: '-80px' }}
          href={`mailto:${personalInfo.email}`}
          className="mb-10 inline-block text-2xl font-bold text-accent transition-opacity hover:opacity-80 md:text-3xl"
        >
          {personalInfo.email}
        </motion.a>

        <SocialLinks />
      </div>
    </Section>
  )
}
