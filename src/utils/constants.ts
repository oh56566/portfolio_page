export const SECTION_IDS = {
  hero: 'hero',
  about: 'about',
  skills: 'skills',
  projects: 'projects',
  experience: 'experience',
  contact: 'contact',
} as const

export type SectionId = (typeof SECTION_IDS)[keyof typeof SECTION_IDS]

export const NAV_ITEMS = [
  { label: 'About', href: `#${SECTION_IDS.about}` },
  { label: 'Skills', href: `#${SECTION_IDS.skills}` },
  { label: 'Projects', href: `#${SECTION_IDS.projects}` },
  { label: 'Experience', href: `#${SECTION_IDS.experience}` },
  { label: 'Contact', href: `#${SECTION_IDS.contact}` },
] as const
