import { gsap } from './gsap'
import { DURATION, EASE, STAGGER } from './motion-tokens'

type Targets = gsap.TweenTarget

/**
 * Shared one-time scroll reveals for chapter scenes.
 *
 * Content is visible in CSS by default; these only set hidden start states when an
 * animation actually runs (callers skip them under reduced motion). Opacity only —
 * never visibility:hidden — so not-yet-revealed text stays in the accessibility tree.
 * Each plays once when its trigger enters, so text never sits half-revealed.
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

/**
 * Wipes a block in from the bottom edge with clip-path (for elements that can't sit in
 * an overflow mask — e.g. ones containing focusable controls whose focus ring would be
 * clipped). clip-path is cleared on completion so nothing stays clipped.
 */
export function wipeIn(targets: Targets, trigger: Element, vars: gsap.TweenVars = {}, start = 'top 82%') {
  return gsap.from(targets, {
    clipPath: 'inset(0% 0% 100% 0%)',
    yPercent: 35,
    duration: DURATION.slow * 1.25,
    ease: EASE.outExpo,
    stagger: STAGGER.loose,
    clearProps: 'clipPath',
    ...vars,
    scrollTrigger: { trigger, start },
  })
}
