export interface Skill {
  readonly name: string
  readonly icon: string
  readonly proficiency: 'expert' | 'advanced' | 'intermediate'
}

export interface SkillGroup {
  readonly category: string
  readonly skills: readonly Skill[]
}
