import { gsap } from '@/lib/gsap'
import { EASE } from '@/lib/motion-tokens'
import type { TransitionVariant } from '@/types/chapter'

export interface TransitionElements {
  /** The chapter <section> — used as the ScrollTrigger trigger. */
  trigger: HTMLElement
  /** The painted scene layer (carries the chapter's canvas colour). */
  scene: HTMLElement
  /** Overlay panel, only rendered for 'curtain'. */
  curtain: HTMLElement | null
  isDesktop: boolean
}

type TransitionFactory = (els: TransitionElements) => void

/**
 * Scroll-scrubbed chapter entrances. Each is reversible (scrub) and only
 * animates transform / opacity / clip-path. Add a new cinematic transition
 * by adding a key here and to TransitionVariant.
 */
export const transitionFactories: Record<TransitionVariant, TransitionFactory> = {
  cut: () => {},

  'fade-through': ({ trigger, scene, isDesktop }) => {
    gsap.fromTo(
      scene,
      { opacity: 0.1, y: isDesktop ? 80 : 40 },
      {
        opacity: 1,
        y: 0,
        ease: EASE.linear,
        scrollTrigger: { trigger, start: 'top bottom', end: 'top 30%', scrub: true },
      },
    )
  },

  wipe: ({ trigger, scene }) => {
    gsap.fromTo(
      scene,
      { clipPath: 'inset(100% 0% 0% 0%)' },
      {
        clipPath: 'inset(0% 0% 0% 0%)',
        ease: EASE.linear,
        scrollTrigger: { trigger, start: 'top bottom', end: 'top 20%', scrub: true },
      },
    )
  },

  curtain: ({ trigger, curtain }) => {
    if (!curtain) return
    gsap.fromTo(
      curtain,
      { scaleY: 1 },
      {
        scaleY: 0,
        ease: EASE.linear,
        scrollTrigger: { trigger, start: 'top 75%', end: 'top 10%', scrub: true },
      },
    )
  },
}
