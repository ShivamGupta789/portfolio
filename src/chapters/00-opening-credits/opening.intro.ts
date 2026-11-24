import { gsap } from '@/lib/gsap'
import { EASE } from '@/lib/motion-tokens'

/**
 * Scene 01 → 02 load entrance: the void settles, then a point of light ignites.
 * Time-based (not scroll). Animates only inner `*-core` nodes so it never
 * fights the scroll timeline. Shorter on repeat visits.
 */
export function playOpeningIntro(scope: HTMLElement, { firstVisit }: { firstVisit: boolean }) {
  const q = gsap.utils.selector(scope)
  const pace = firstVisit ? 1 : 0.45

  return gsap
    .timeline({ delay: firstVisit ? 0.5 : 0.15 })
    .fromTo(q('[data-o="blackout"]'), { autoAlpha: 1 }, { autoAlpha: 0, duration: 1.4 * pace, ease: EASE.linear })
    .fromTo(
      q('[data-o="point-core"]'),
      { scale: 0, autoAlpha: 0 },
      { scale: 1, autoAlpha: 1, duration: 1.4 * pace, ease: EASE.outExpo },
      0.6 * pace,
    )
    .fromTo(
      q('[data-o="halo-core"]'),
      { scale: 0.2, autoAlpha: 0 },
      { scale: 1, autoAlpha: 1, duration: 2.2 * pace, ease: EASE.cinematic },
      '<',
    )
    .fromTo(
      q('[data-o="hint-core"]'),
      { autoAlpha: 0, y: 8 },
      { autoAlpha: 1, y: 0, duration: 0.9, ease: EASE.outExpo },
      `<+=${0.9 * pace}`,
    )
}
