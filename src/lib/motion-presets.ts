import type { Transition, Variants } from 'motion/react'
import { BEZIER, DURATION, STAGGER } from './motion-tokens'

export const transitions = {
  fast: { duration: DURATION.fast, ease: BEZIER.outExpo },
  base: { duration: DURATION.base, ease: BEZIER.outExpo },
  slow: { duration: DURATION.slow, ease: BEZIER.cinematic },
} as const satisfies Record<string, Transition>

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: transitions.slow },
}

export const fade: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: transitions.base },
  exit: { opacity: 0, transition: transitions.fast },
}

export const staggerContainer = (stagger: number = STAGGER.base, delayChildren = 0): Variants => ({
  hidden: {},
  visible: { transition: { staggerChildren: stagger, delayChildren } },
  exit: { transition: { staggerChildren: stagger / 2, staggerDirection: -1 } },
})

export const overlay: Variants = {
  hidden: { clipPath: 'inset(0 0 100% 0)' },
  visible: { clipPath: 'inset(0 0 0% 0)', transition: { duration: DURATION.slow, ease: BEZIER.inOutQuart } },
  exit: { clipPath: 'inset(100% 0 0% 0)', transition: { duration: DURATION.slow, ease: BEZIER.inOutQuart } },
}

export const lineRise: Variants = {
  hidden: { y: '110%' },
  visible: { y: '0%', transition: transitions.slow },
  exit: { y: '-110%', transition: transitions.base },
}
