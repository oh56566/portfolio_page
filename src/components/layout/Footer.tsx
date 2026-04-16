import { personalInfo } from '../../data/personal'
import { getSocialIcon } from '../../utils/socialIcons'

export function Footer() {
  return (
    <footer className="border-t border-border bg-bg-secondary px-6 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-5">
        <div className="flex items-center gap-4">
          {personalInfo.socialLinks.map((link) => {
            const Icon = getSocialIcon(link.icon)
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
        <p className="text-sm text-text-muted">© {new Date().getFullYear()} {personalInfo.name}. All rights reserved.</p>
      </div>
    </footer>
  )
}
