import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useCallback, useEffect, useRef, useState } from 'react'
import { FiChevronLeft, FiChevronRight, FiExternalLink, FiGithub, FiX } from 'react-icons/fi'
import { useScrollLock } from '../../hooks/useScrollLock'
import type { Project } from '../../types/project'
import { cn } from '../../utils/cn'
import { ProjectTechBadge } from './ProjectTechBadge'

interface ProjectModalProps {
  readonly project: Project | undefined
  readonly onClose: () => void
}

const FOCUSABLE_SELECTOR = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const shouldReduceMotion = useReducedMotion()
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const modalRef = useRef<HTMLDivElement>(null)

  useScrollLock(!!project)

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
        return
      }
      if (e.key === 'Tab' && modalRef.current) {
        const focusable = modalRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
        if (focusable.length === 0) return
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    },
    [onClose],
  )

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [handleKeyDown])

  useEffect(() => {
    if (project) {
      const previouslyFocused = document.activeElement as HTMLElement | null
      modalRef.current?.focus()
      return () => {
        previouslyFocused?.focus()
      }
    }
  }, [project])

  const prevProjectIdRef = useRef(project?.id)
  if (prevProjectIdRef.current !== project?.id) {
    prevProjectIdRef.current = project?.id
    setCurrentImageIndex(0)
  }

  const handlePrev = () => {
    if (!project) return
    setCurrentImageIndex((prev) =>
      prev === 0 ? project.images.length - 1 : prev - 1,
    )
  }

  const handleNext = () => {
    if (!project) return
    setCurrentImageIndex((prev) =>
      prev === project.images.length - 1 ? 0 : prev + 1,
    )
  }

  return (
    <AnimatePresence>
      {project ? (
        <>
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={shouldReduceMotion ? undefined : { opacity: 1 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm"
          />

          <motion.div
            ref={modalRef}
            role="dialog"
            aria-modal="true"
            aria-label={project.title}
            tabIndex={-1}
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.95, y: 20 }}
            animate={shouldReduceMotion ? undefined : { opacity: 1, scale: 1, y: 0 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="fixed inset-4 z-50 mx-auto my-auto flex max-h-[90vh] max-w-4xl flex-col overflow-hidden rounded-2xl border border-border bg-bg-secondary outline-none"
          >
            <div className="flex items-center justify-between border-b border-border px-6 py-4">
              <h2 className="text-xl font-bold">{project.title}</h2>
              <button
                type="button"
                onClick={onClose}
                className="rounded-full border border-border bg-bg-card p-2 text-text-secondary transition-colors hover:border-border-hover hover:text-text-primary"
                aria-label="Close modal"
              >
                <FiX size={18} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 md:p-8">
              <div
                className={cn(
                  'relative mb-6 overflow-hidden rounded-xl border border-border',
                  project.imageAspect === 'portrait'
                    ? 'flex items-center justify-center bg-bg-secondary'
                    : 'aspect-video',
                )}
              >
                <img
                  src={project.images[currentImageIndex]}
                  alt={`${project.title} screenshot ${currentImageIndex + 1}`}
                  className={cn(
                    project.imageAspect === 'portrait'
                      ? 'max-h-[65vh] w-auto object-contain'
                      : 'aspect-video w-full object-cover',
                  )}
                />
                {project.images.length > 1 ? (
                  <>
                    <button
                      type="button"
                      onClick={handlePrev}
                      className="absolute top-1/2 left-3 -translate-y-1/2 rounded-full bg-bg-primary/80 p-2 text-text-primary backdrop-blur-sm transition-colors hover:bg-bg-primary"
                      aria-label="Previous image"
                    >
                      <FiChevronLeft size={20} />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full bg-bg-primary/80 p-2 text-text-primary backdrop-blur-sm transition-colors hover:bg-bg-primary"
                      aria-label="Next image"
                    >
                      <FiChevronRight size={20} />
                    </button>
                    <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
                      {project.images.map((_, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setCurrentImageIndex(idx)}
                          className={`h-2 w-2 rounded-full transition-colors ${
                            idx === currentImageIndex ? 'bg-accent' : 'bg-text-muted/50'
                          }`}
                          aria-label={`Go to image ${idx + 1}`}
                        />
                      ))}
                    </div>
                  </>
                ) : null}
              </div>

              <div className="mb-4 flex items-center gap-3 text-sm text-text-muted">
                <span>{project.category}</span>
                <span>·</span>
                <span>{project.completedAt}</span>
              </div>

              <p className="mb-6 leading-relaxed text-text-secondary">
                {project.longDescription}
              </p>

              <div className="mb-6">
                <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-text-muted">
                  Tech Stack
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <ProjectTechBadge key={tech} name={tech} />
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                {project.links.map((link) => {
                  const isGithub = link.type === 'github'
                  const Icon = isGithub ? FiGithub : FiExternalLink
                  return (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 rounded-lg border border-border bg-bg-card px-5 py-2.5 text-sm font-medium text-text-primary transition-colors hover:border-accent hover:text-accent"
                    >
                      <Icon size={16} />
                      {link.label}
                    </a>
                  )
                })}
              </div>
            </div>
          </motion.div>
        </>
      ) : null}
    </AnimatePresence>
  )
}
