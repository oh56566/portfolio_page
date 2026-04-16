import { FaEnvelope, FaGithub, FaLinkedin } from 'react-icons/fa6'
import { FiExternalLink } from 'react-icons/fi'
import type { IconType } from 'react-icons/lib'

const socialIconMap: Record<string, IconType> = {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
}

export function getSocialIcon(iconName: string): IconType {
  return socialIconMap[iconName] ?? FiExternalLink
}
