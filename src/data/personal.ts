import type { PersonalInfo } from '../types/personal'

export const personalInfo: PersonalInfo = {
  name: 'My Name Here',
  title: 'Full-Stack Developer',
  tagline: 'Building modern web experiences with clean code',
  bio: 'I am a passionate developer who loves building products that make a difference. With experience in React, TypeScript, and modern web technologies, I create performant and accessible applications.',
  email: 'hello@example.com',
  profileImage: '/projects/profile.svg',
  resumeUrl: '#',
  socialLinks: [
    { platform: 'GitHub', url: 'https://github.com', icon: 'FaGithub' },
    { platform: 'LinkedIn', url: 'https://linkedin.com', icon: 'FaLinkedin' },
    { platform: 'Email', url: 'mailto:hello@example.com', icon: 'FaEnvelope' },
  ],
}
