export interface Experience {
  readonly id: string
  readonly company: string
  readonly role: string
  readonly period: string
  readonly description: string
  readonly achievements: readonly string[]
  readonly techStack: readonly string[]
}
