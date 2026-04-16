import { useMemo, useState } from 'react'
import { projects } from '../../data/projects'
import { SECTION_IDS } from '../../utils/constants'
import { cn } from '../../utils/cn'
import { Section } from '../layout/Section'
import { ProjectGrid } from './ProjectGrid'
import { ProjectModal } from './ProjectModal'

function getCategories(
  items: readonly { readonly category: string }[],
): readonly string[] {
  const unique = new Set(items.map((p) => p.category))
  return ['All', ...Array.from(unique)]
}

export function Projects() {
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [activeCategory, setActiveCategory] = useState('All')

  const categories = useMemo(() => getCategories(projects), [])

  const filteredProjects = useMemo(
    () =>
      activeCategory === 'All'
        ? projects
        : projects.filter((p) => p.category === activeCategory),
    [activeCategory],
  )

  const selectedProject = useMemo(
    () => projects.find((p) => p.id === selectedId),
    [selectedId],
  )

  return (
    <Section id={SECTION_IDS.projects} title="Projects">
      {categories.length > 2 ? (
        <div className="mb-8 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={cn(
                'rounded-full border px-4 py-1.5 text-sm font-medium transition-colors',
                activeCategory === cat
                  ? 'border-accent bg-accent/10 text-accent'
                  : 'border-border text-text-secondary hover:border-border-hover hover:text-text-primary',
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      ) : null}

      <ProjectGrid key={activeCategory} projects={filteredProjects} onSelect={setSelectedId} />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedId(null)}
      />
    </Section>
  )
}
