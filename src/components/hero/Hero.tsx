import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion'
import { useCallback, useRef, useState } from 'react'
import { personalInfo } from '../../data/personal'
import { fadeInUp, staggerContainer } from '../../utils/animations'
import { SECTION_IDS } from '../../utils/constants'
import { HeroCTA } from './HeroCTA'
import {
  HeroTitleAnimation,
  type HeroTitleAnimationHandle,
  type HeroTitleAnimationPhase,
} from './HeroTitleAnimation'

const SPRING_SLOW = { damping: 25, stiffness: 60, mass: 1 }
const SPRING_FAST = { damping: 20, stiffness: 150, mass: 0.5 }

export function Hero() {
  const shouldReduceMotion = useReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const titleAnimationRef = useRef<HeroTitleAnimationHandle>(null)
  const [titleAnimationPhase, setTitleAnimationPhase] =
    useState<HeroTitleAnimationPhase>('idle')

  // Raw mouse offset in pixels from section center
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  // Background orbs: slow spring for lazy parallax
  const smoothX = useSpring(mouseX, SPRING_SLOW)
  const smoothY = useSpring(mouseY, SPRING_SLOW)

  // Parallax offsets per orb (different direction & intensity)
  const orb1X = useTransform(smoothX, (v) => v * 0.25)
  const orb1Y = useTransform(smoothY, (v) => v * 0.2)
  const orb2X = useTransform(smoothX, (v) => v * -0.18)
  const orb2Y = useTransform(smoothY, (v) => v * -0.15)
  const orb3X = useTransform(smoothX, (v) => v * 0.12)
  const orb3Y = useTransform(smoothY, (v) => v * -0.1)

  // Cursor glow: positioned relative to section top-left
  const cursorLeft = useMotionValue(0)
  const cursorTop = useMotionValue(0)
  const smoothCursorLeft = useSpring(cursorLeft, SPRING_FAST)
  const smoothCursorTop = useSpring(cursorTop, SPRING_FAST)

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      if (shouldReduceMotion) return
      const rect = e.currentTarget.getBoundingClientRect()
      const centerX = rect.left + rect.width / 2
      const centerY = rect.top + rect.height / 2
      mouseX.set(e.clientX - centerX)
      mouseY.set(e.clientY - centerY)
      // Absolute position within section for the cursor glow
      cursorLeft.set(e.clientX - rect.left)
      cursorTop.set(e.clientY - rect.top)
    },
    [shouldReduceMotion, mouseX, mouseY, cursorLeft, cursorTop],
  )

  const handleTitleClick = useCallback(() => {
    if (shouldReduceMotion || titleAnimationPhase !== 'idle') return
    titleAnimationRef.current?.triggerAnimation()
  }, [shouldReduceMotion, titleAnimationPhase])

  const titleIsHidden =
    titleAnimationPhase === 'pixelate' || titleAnimationPhase === 'gol'
  const titleIsIdle = titleAnimationPhase === 'idle'

  return (
    <section
      ref={sectionRef}
      id={SECTION_IDS.hero}
      onMouseMove={handleMouseMove}
      className="relative flex min-h-screen scroll-mt-20 items-center justify-center overflow-x-clip px-6 pt-20"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 -bottom-40">
        {/* Cursor-follow glow: bright, fast, directly tracks mouse */}
        {!shouldReduceMotion ? (
          <motion.div
            style={{
              left: smoothCursorLeft,
              top: smoothCursorTop,
              x: '-50%',
              y: '-50%',
            }}
            className="absolute h-[28rem] w-[28rem] rounded-full bg-accent/40 blur-[120px] will-change-transform"
          />
        ) : null}

        {/* Background orbs: brighter, parallax drift */}
        <motion.div
          style={shouldReduceMotion ? undefined : { x: orb1X, y: orb1Y }}
          className="absolute top-20 left-[8%] will-change-transform"
        >
          <div className="animate-gradient-move h-80 w-80 rounded-full bg-accent/45 blur-3xl" />
        </motion.div>
        <motion.div
          style={shouldReduceMotion ? undefined : { x: orb2X, y: orb2Y }}
          className="absolute right-[12%] bottom-24 will-change-transform"
        >
          <div className="animate-gradient-move h-96 w-96 rounded-full bg-indigo-500/35 blur-3xl [animation-delay:-7s]" />
        </motion.div>
        <motion.div
          style={shouldReduceMotion ? undefined : { x: orb3X, y: orb3Y }}
          className="absolute top-1/3 right-1/3 will-change-transform"
        >
          <div className="animate-gradient-move h-72 w-72 rounded-full bg-violet-400/30 blur-3xl [animation-delay:-12s]" />
        </motion.div>
      </div>

      <motion.div
        variants={shouldReduceMotion ? undefined : staggerContainer}
        initial={shouldReduceMotion ? false : 'hidden'}
        animate={shouldReduceMotion ? undefined : 'visible'}
        className="relative z-10 mx-auto max-w-4xl text-center"
      >
        <motion.p variants={shouldReduceMotion ? undefined : fadeInUp} className="text-lg text-accent">
          Hello, I&apos;m
        </motion.p>
        <motion.h1
          ref={titleRef}
          onClick={handleTitleClick}
          variants={shouldReduceMotion ? undefined : fadeInUp}
          animate={
            titleIsHidden
              ? { opacity: 0, transition: { duration: 0.6 } }
              : shouldReduceMotion
                ? undefined
                : 'visible'
          }
          className={`mt-3 text-5xl font-bold tracking-tight md:text-7xl ${
            !shouldReduceMotion && titleIsIdle ? 'cursor-pointer select-none' : ''
          }`}
        >
          {personalInfo.name}
        </motion.h1>
        <motion.p
          variants={shouldReduceMotion ? undefined : fadeInUp}
          className="mt-4 text-xl text-text-secondary md:text-2xl"
        >
          {personalInfo.title}
        </motion.p>
        <motion.p
          variants={shouldReduceMotion ? undefined : fadeInUp}
          className="mx-auto mt-5 max-w-2xl text-base text-text-muted md:text-lg"
        >
          {personalInfo.tagline}
        </motion.p>
        <motion.div variants={shouldReduceMotion ? undefined : fadeInUp}>
          <HeroCTA />
        </motion.div>
      </motion.div>
      <HeroTitleAnimation
        ref={titleAnimationRef}
        text={personalInfo.name}
        targetRef={titleRef}
        disabled={Boolean(shouldReduceMotion)}
        onPhaseChange={setTitleAnimationPhase}
      />
    </section>
  )
}
