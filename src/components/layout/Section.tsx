import { motion, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'
import { fadeInUp } from '../../utils/animations'
import { cn } from '../../utils/cn'

interface SectionProps {
  readonly id: string
  readonly title?: string
  readonly children: ReactNode
  readonly className?: string
}

export function Section({ id, title, children, className }: SectionProps) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section id={id} className={cn('scroll-mt-24 px-6 py-20', className)}>
      <div className="mx-auto max-w-6xl">
        {title ? (
          <motion.div
            variants={shouldReduceMotion ? undefined : fadeInUp}
            initial={shouldReduceMotion ? false : 'hidden'}
            whileInView={shouldReduceMotion ? undefined : 'visible'}
            viewport={{ once: true, margin: '-100px' }}
            className="mb-12"
          >
            <h2 className="text-3xl font-bold md:text-4xl">
              <span className="mr-3 text-accent">//</span>
              {title}
            </h2>
          </motion.div>
        ) : null}
        {children}
      </div>
    </section>
  )
}
