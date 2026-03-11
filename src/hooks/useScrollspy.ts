import { useEffect, useState } from 'react'
import { SECTION_IDS, type SectionId } from '../utils/constants'

export function useScrollspy(): SectionId {
  const [activeSection, setActiveSection] = useState<SectionId>(SECTION_IDS.hero)

  useEffect(() => {
    const sectionIds = Object.values(SECTION_IDS)
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id as SectionId)
          }
        }
      },
      { rootMargin: '-50% 0px -50% 0px' },
    )

    for (const id of sectionIds) {
      const element = document.getElementById(id)
      if (element) {
        observer.observe(element)
      }
    }

    return () => {
      observer.disconnect()
    }
  }, [])

  return activeSection
}
