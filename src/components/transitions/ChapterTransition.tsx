import { useRef, type ReactNode } from 'react'
import { useChapterTimeline } from '@/hooks/useChapterTimeline'
import type { TransitionVariant } from '@/types/chapter'
import { transitionFactories } from './variants'

interface ChapterTransitionProps {
  variant: TransitionVariant
  children: ReactNode
}

/**
 * Strategy component: paints the chapter's canvas and plays the configured
 * entrance as the chapter scrolls in. Falls back to a hard cut with reduced motion.
 */
export function ChapterTransition({ variant, children }: ChapterTransitionProps) {
  const sceneRef = useRef<HTMLDivElement>(null)
  const curtainRef = useRef<HTMLDivElement>(null)

  useChapterTimeline(
    sceneRef,
    ({ scope, isDesktop, reduced }) => {
      const trigger = scope.parentElement
      if (reduced || !trigger) return
      transitionFactories[variant]({ trigger, scene: scope, curtain: curtainRef.current, isDesktop })
    },
    [variant],
  )

  return (
    <div ref={sceneRef} className="relative bg-canvas" data-transition={variant}>
      {children}
      {/*
        Hidden by default so content is never covered if the animation doesn't run.
        Inline `transform` (not Tailwind's scale-y-0, which uses the separate CSS
        `scale` property and would stack with GSAP's transform).
      */}
      {variant === 'curtain' && (
        <div
          ref={curtainRef}
          aria-hidden
          className="pointer-events-none absolute inset-0 z-(--z-transition) origin-top bg-obsidian-950"
          style={{ transform: 'scaleY(0)' }}
        />
      )}
    </div>
  )
}
