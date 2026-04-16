export interface ProjectLink {
  readonly label: string
  readonly url: string
  readonly type: 'github' | 'demo' | 'other'
}

export interface Project {
  readonly id: string
  readonly title: string
  readonly description: string
  readonly longDescription: string
  readonly thumbnail: string
  readonly images: readonly string[]
  readonly techStack: readonly string[]
  readonly category: string
  readonly links: readonly ProjectLink[]
  readonly featured: boolean
  readonly completedAt: string
  readonly imageAspect?: 'portrait' | 'landscape'
}
