import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { FiMenu, FiX } from 'react-icons/fi'
import { personalInfo } from '../../data/personal'
import { useScrollLock } from '../../hooks/useScrollLock'
import { useScrollspy } from '../../hooks/useScrollspy'
import { fadeInDown } from '../../utils/animations'
import { cn } from '../../utils/cn'
import { NAV_ITEMS, SECTION_IDS } from '../../utils/constants'

export function Header() {
  const activeSection = useScrollspy()
  const shouldReduceMotion = useReducedMotion()
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useScrollLock(isMobileMenuOpen)

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  const handleLinkClick = () => {
    setIsMobileMenuOpen(false)
  }

  return (
    <>
      <motion.header
        variants={shouldReduceMotion ? undefined : fadeInDown}
        initial={shouldReduceMotion ? false : 'hidden'}
        animate={shouldReduceMotion ? undefined : 'visible'}
        className={cn(
          'fixed top-0 z-50 w-full border-b border-transparent px-6 py-4 transition-colors',
          isScrolled && 'border-border bg-bg-primary/80 backdrop-blur-md',
        )}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <a
            href={`#${SECTION_IDS.hero}`}
            className="text-lg font-semibold tracking-wide transition-colors hover:text-accent"
          >
            {personalInfo.name}
          </a>

          <nav className="hidden items-center gap-8 md:flex" aria-label="Primary Navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = item.href === `#${activeSection}`
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'text-sm font-medium transition-colors hover:text-accent',
                    isActive ? 'text-accent' : 'text-text-secondary',
                  )}
                >
                  {item.label}
                </a>
              )
            })}
          </nav>

          <button
            type="button"
            className="rounded-md border border-border bg-bg-card p-2 text-text-primary transition-colors hover:border-border-hover md:hidden"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            aria-expanded={isMobileMenuOpen}
            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
          >
            {isMobileMenuOpen ? <FiX size={18} /> : <FiMenu size={18} />}
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {isMobileMenuOpen ? (
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: -16 }}
            animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, y: -16 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="fixed inset-0 z-40 bg-bg-primary/95 px-6 pt-28 backdrop-blur-md md:hidden"
          >
            <nav className="flex flex-col gap-5" aria-label="Mobile Navigation">
              <a
                href={`#${SECTION_IDS.hero}`}
                onClick={handleLinkClick}
                className={cn(
                  'text-2xl font-semibold transition-colors',
                  activeSection === SECTION_IDS.hero ? 'text-accent' : 'text-text-primary',
                )}
              >
                Home
              </a>
              {NAV_ITEMS.map((item) => {
                const isActive = item.href === `#${activeSection}`
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={handleLinkClick}
                    className={cn(
                      'text-2xl font-semibold transition-colors',
                      isActive ? 'text-accent' : 'text-text-primary',
                    )}
                  >
                    {item.label}
                  </a>
                )
              })}
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  )
}
