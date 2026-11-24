import { m, type Variants } from 'motion/react'
import type { ReactNode } from 'react'
import { transitions } from '@/lib/motion-presets'

interface RevealProps {
  children: ReactNode
  className?: string
  /** Seconds. */
  delay?: number
  /** Distance travelled upward, px. */
  distance?: number
  once?: boolean
}

/**
 * Motion-driven fade/rise when the element enters the viewport.
 * Use for state-like reveals; scroll-SCRUBBED effects belong to GSAP.
 */
export function Reveal({ children, className, delay = 0, distance = 24, once = true }: RevealProps) {
  const variants: Variants = {
    hidden: { opacity: 0, y: distance },
    visible: { opacity: 1, y: 0, transition: { ...transitions.slow, delay } },
  }
  return (
    <m.div
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: '0px 0px -10% 0px' }}
    >
      {children}
    </m.div>
  )
}
