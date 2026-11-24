import { useRef, type ReactNode } from 'react'
import { useChapterTimeline } from '@/hooks/useChapterTimeline'
import { gsap } from '@/lib/gsap'
import { EASE } from '@/lib/motion-tokens'

interface ParallaxProps {
  children: ReactNode
  className?: string
  /** -1…1. Positive drifts up faster than the page, negative lags behind. */
  speed?: number
}

/** Scroll-scrubbed depth layer. Halved on mobile, disabled with reduced motion. */
export function Parallax({ children, className, speed = 0.3 }: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null)

  useChapterTimeline(
    ref,
    ({ scope, isDesktop, reduced }) => {
      if (reduced) return
      const amount = speed * (isDesktop ? 40 : 20)
      gsap.fromTo(
        scope,
        { yPercent: amount },
        {
          yPercent: -amount,
          ease: EASE.linear,
          scrollTrigger: { trigger: scope, start: 'top bottom', end: 'bottom top', scrub: true },
        },
      )
    },
    [speed],
  )

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}
