import { motion, useReducedMotion } from 'framer-motion'
import { useState } from 'react'
import { personalInfo } from '../../data/personal'
import { fadeInLeft, fadeInRight } from '../../utils/animations'
import { SECTION_IDS } from '../../utils/constants'
import { Section } from '../layout/Section'

const HIGHLIGHTS = [
  { label: 'Years Experience', value: '3+' },
  { label: 'Projects Delivered', value: '15+' },
  { label: 'Focus', value: 'UX & Performance' },
] as const

export function About() {
  const shouldReduceMotion = useReducedMotion()
  const [hasImageError, setHasImageError] = useState(false)

  return (
    <Section id={SECTION_IDS.about} title="About">
      <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2">
        <motion.div
          variants={shouldReduceMotion ? undefined : fadeInLeft}
          initial={shouldReduceMotion ? false : 'hidden'}
          whileInView={shouldReduceMotion ? undefined : 'visible'}
          viewport={{ once: true, margin: '-80px' }}
        >
          {hasImageError ? (
            <div className="aspect-square w-full rounded-2xl border border-border bg-bg-card" />
          ) : (
            <img
              src={personalInfo.profileImage}
              alt={`${personalInfo.name} profile`}
              loading="lazy"
              onError={() => setHasImageError(true)}
              className="aspect-square w-full rounded-2xl border border-border object-cover"
            />
          )}
        </motion.div>

        <motion.div
          variants={shouldReduceMotion ? undefined : fadeInRight}
          initial={shouldReduceMotion ? false : 'hidden'}
          whileInView={shouldReduceMotion ? undefined : 'visible'}
          viewport={{ once: true, margin: '-80px' }}
          className="space-y-6"
        >
          <p className="leading-relaxed text-text-secondary">{personalInfo.bio}</p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {HIGHLIGHTS.map((item) => (
              <div key={item.label} className="rounded-xl border border-border bg-bg-card p-4">
                <p className="text-xl font-semibold text-accent">{item.value}</p>
                <p className="mt-1 text-sm text-text-muted">{item.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </Section>
  )
}
