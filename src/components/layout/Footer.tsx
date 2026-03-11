import { FaEnvelope, FaGithub, FaLinkedin } from 'react-icons/fa6'
import { FiExternalLink } from 'react-icons/fi'
import type { IconType } from 'react-icons/lib'
import { personalInfo } from '../../data/personal'

const iconMap: Record<string, IconType> = {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
}

export function Footer() {
  return (
    <footer className="border-t border-border bg-bg-secondary px-6 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-5">
        <div className="flex items-center gap-4">
          {personalInfo.socialLinks.map((link) => {
            const Icon = iconMap[link.icon] ?? FiExternalLink
            return (
              <a
                key={link.platform}
                href={link.url}
                target={link.url.startsWith('http') ? '_blank' : undefined}
                rel={link.url.startsWith('http') ? 'noreferrer' : undefined}
                className="rounded-full border border-border bg-bg-card p-2.5 text-text-secondary transition-colors hover:border-border-hover hover:text-accent"
                aria-label={link.platform}
              >
                <Icon size={16} />
              </a>
            )
          })}
        </div>
        <p className="text-sm text-text-muted">© 2025 {personalInfo.name}. All rights reserved.</p>
      </div>
    </footer>
  )
}
