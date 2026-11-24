import type { RefObject } from 'react'
import { gsap, useGSAP } from '@/lib/gsap'
import { MEDIA } from '@/lib/motion-tokens'
import { useReducedMotion } from './useReducedMotion'

export interface TimelineContext {
  scope: HTMLElement
  isDesktop: boolean
  reduced: boolean
}

export type TimelineFactory = (ctx: TimelineContext) => void | (() => void)

/**
 * Standard way to build scroll choreography for a chapter or primitive.
 * - Scoped + auto-reverted on unmount (useGSAP).
 * - Re-built when crossing the desktop/mobile breakpoint (gsap.matchMedia).
 * - Re-built when reduced motion toggles; factories should render final states when `reduced`.
 */
export function useChapterTimeline(
  scope: RefObject<HTMLElement | null>,
  factory: TimelineFactory,
  dependencies: unknown[] = [],
) {
  const reduced = useReducedMotion()

  useGSAP(
    () => {
      const el = scope.current
      if (!el) return
      const mm = gsap.matchMedia()
      mm.add({ isDesktop: MEDIA.desktop, isMobile: MEDIA.mobile }, (context) => {
        return factory({ scope: el, isDesktop: Boolean(context.conditions?.isDesktop), reduced })
      })
      return () => mm.revert()
    },
    { scope, dependencies: [reduced, ...dependencies], revertOnUpdate: true },
  )
}
