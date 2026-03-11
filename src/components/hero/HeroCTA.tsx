import { personalInfo } from '../../data/personal'
import { SECTION_IDS } from '../../utils/constants'

export function HeroCTA() {
  const hasResume = personalInfo.resumeUrl && personalInfo.resumeUrl !== '#'

  return (
    <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
      <a
        href={`#${SECTION_IDS.projects}`}
        className="rounded-lg bg-linear-to-r from-accent to-accent-light px-6 py-3 text-sm font-semibold text-white transition-transform hover:scale-[1.02]"
      >
        View Projects
      </a>
      <a
        href={`#${SECTION_IDS.contact}`}
        className="rounded-lg border border-border bg-transparent px-6 py-3 text-sm font-semibold text-text-primary transition-colors hover:border-border-hover"
      >
        Contact Me
      </a>
      {hasResume ? (
        <a
          href={personalInfo.resumeUrl}
          target="_blank"
          rel="noreferrer"
          className="rounded-lg border border-border px-6 py-3 text-sm font-semibold text-text-secondary transition-colors hover:border-border-hover hover:text-text-primary"
        >
          Resume
        </a>
      ) : null}
    </div>
  )
}
