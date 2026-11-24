import { gsap } from '@/lib/gsap'
import { DURATION, EASE, STAGGER } from '@/lib/motion-tokens'

type Targets = gsap.TweenTarget

/**
 * Chapter-local reveal helpers. Content is visible in CSS by default; these only
 * set hidden start states when an animation actually runs (never under reduced motion).
 * Opacity only — never visibility:hidden — so not-yet-revealed text stays in the
 * accessibility tree and screen readers can always reach every sentence.
 * Each plays once when its trigger enters — text never sits half-revealed.
 */

/** Fade + rise. */
export function riseIn(targets: Targets, trigger: Element, vars: gsap.TweenVars = {}, start = 'top 82%') {
  return gsap.from(targets, {
    opacity: 0,
    y: 24,
    duration: DURATION.slow,
    ease: EASE.outExpo,
    stagger: STAGGER.base,
    ...vars,
    scrollTrigger: { trigger, start },
  })
}

/** Line rising from behind a clipping mask (targets must sit inside overflow-hidden wrappers). */
export function maskIn(targets: Targets, trigger: Element, vars: gsap.TweenVars = {}, start = 'top 80%') {
  return gsap.from(targets, {
    yPercent: 110,
    duration: DURATION.slow * 1.25,
    ease: EASE.outExpo,
    stagger: STAGGER.loose,
    ...vars,
    scrollTrigger: { trigger, start },
  })
}

/** Draws SVG strokes that declare pathLength="1". */
export function drawIn(targets: Targets, trigger: Element, vars: gsap.TweenVars = {}, start = 'top 80%') {
  return gsap.fromTo(
    targets,
    { strokeDasharray: 1, strokeDashoffset: 1 },
    {
      strokeDashoffset: 0,
      duration: DURATION.cinematic,
      ease: EASE.inOutQuart,
      stagger: STAGGER.loose,
      ...vars,
      scrollTrigger: { trigger, start },
    },
  )
}
