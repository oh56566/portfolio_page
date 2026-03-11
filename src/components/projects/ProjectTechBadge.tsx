interface ProjectTechBadgeProps {
  readonly name: string
}

export function ProjectTechBadge({ name }: ProjectTechBadgeProps) {
  return (
    <span className="rounded-full border border-border bg-bg-primary px-3 py-1 text-xs text-text-secondary">
      {name}
    </span>
  )
}
