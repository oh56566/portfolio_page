export interface SocialLink {
  readonly platform: string
  readonly url: string
  readonly icon: string
}

export interface PersonalInfo {
  readonly name: string
  readonly title: string
  readonly tagline: string
  readonly bio: string
  readonly email: string
  readonly profileImage: string
  readonly resumeUrl: string
  readonly socialLinks: readonly SocialLink[]
}
