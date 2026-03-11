import { motion, useReducedMotion } from 'framer-motion'
import { FaEnvelope, FaGithub, FaLinkedin } from 'react-icons/fa6'
import { FiExternalLink } from 'react-icons/fi'
import type { IconType } from 'react-icons/lib'
import { personalInfo } from '../../data/personal'
import { fadeInUp, staggerContainer } from '../../utils/animations'

const iconMap: Record<string, IconType> = {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
}

export function SocialLinks() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.div
      variants={shouldReduceMotion ? undefined : staggerContainer}
      initial={shouldReduceMotion ? false : 'hidden'}
      whileInView={shouldReduceMotion ? undefined : 'visible'}
      viewport={{ once: true, margin: '-60px' }}
      className="flex flex-wrap justify-center gap-4"
    >
      {personalInfo.socialLinks.map((link) => {
        const Icon = iconMap[link.icon] ?? FiExternalLink
        return (
          <motion.a
            key={link.platform}
            variants={shouldReduceMotion ? undefined : fadeInUp}
            href={link.url}
            target={link.url.startsWith('http') ? '_blank' : undefined}
            rel={link.url.startsWith('http') ? 'noreferrer' : undefined}
            className="flex items-center gap-3 rounded-xl border border-border bg-bg-card px-6 py-4 transition-colors hover:border-accent hover:text-accent"
          >
            <Icon size={20} />
            <span className="text-sm font-medium">{link.platform}</span>
          </motion.a>
        )
      })}
    </motion.div>
  )
}
