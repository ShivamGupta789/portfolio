import { gsap } from '@/lib/gsap'
import { DURATION, EASE, STAGGER } from '@/lib/motion-tokens'
import { riseIn } from '@/lib/scroll-reveal'

/*
 * Chapter 06 choreography. Each beat plays once on entry (no scrub, no pin); callers skip
 * everything under reduced motion, leaving the finished composition — the final frame
 * already open and lit. Text only fades / rises, so it stays in the a11y tree.
 * Helpers ignore empty target sets.
 */

const q = (scope: Element, selector: string) => Array.from(scope.querySelectorAll(selector))

/** Scene 01: the six frames expose in sequence, then the past settles back. */
export function reflectionIn(scope: Element) {
  const frames = q(scope, '[data-n="frame"]')
  if (!frames.length) return
  const label = q(scope, '[data-n="label"]')
  const tl = gsap.timeline({ scrollTrigger: { trigger: frames[0]!.parentElement ?? scope, start: 'top 80%' } })
  if (label.length) tl.from(label, { opacity: 0, y: 10, duration: DURATION.slow, ease: EASE.outExpo }, 0)
  tl.from(frames, { opacity: 0, y: 16, duration: DURATION.slow, ease: EASE.outExpo, stagger: STAGGER.loose }, 0.15)
  // Each frame flares briefly as it exposes, then recedes to its resting light.
  tl.fromTo(q(scope, '[data-n="flare"]'), { opacity: 0 }, { keyframes: [{ opacity: 1, duration: 0.25 }, { opacity: 0, duration: 0.9 }], ease: EASE.linear, stagger: STAGGER.loose }, 0.3)
}

/** Scene 02: the monogram draws itself, then the identity line arrives word by word. */
export function presentIn(scope: Element) {
  const strokes = q(scope, '[data-n="mono"]')
  const words = q(scope, '[data-n="word"]')
  const trigger = scope.querySelector('[data-n="present"]') ?? scope
  const tl = gsap.timeline({ scrollTrigger: { trigger, start: 'top 75%' } })
  if (strokes.length) tl.fromTo(strokes, { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: DURATION.cinematic * 1.6, ease: EASE.inOutQuart, stagger: 0.15 }, 0)
  const fill = q(scope, '[data-n="mono-fill"]')
  if (fill.length) tl.from(fill, { opacity: 0, duration: DURATION.cinematic, ease: EASE.linear }, 1.2)
  if (words.length) tl.from(words, { opacity: 0, y: 14, duration: DURATION.slow * 1.2, ease: EASE.outExpo, stagger: 0.16 }, 1.4)
}

/** Scene 03: the invitation line, then the links. */
export function invitationIn(scope: Element) {
  const block = scope.querySelector('[data-n="invitation"]')
  if (!block) return
  riseIn(q(block, '[data-n="invite"]'), block, { duration: DURATION.cinematic }, 'top 80%')
  riseIn(q(block, '[data-n="link"]'), block, { delay: 0.45, stagger: 0.1 }, 'top 80%')
}

/**
 * Scene 04: an empty frame; light leaks in from its edges, the top edge parts like a door
 * left ajar, and the last lines appear inside the light. The light drifts gently with scroll.
 */
export function finalFrameIn(scope: Element) {
  const frame = scope.querySelector('[data-n="final-frame"]')
  if (!frame) return
  const tl = gsap.timeline({ scrollTrigger: { trigger: frame, start: 'top 72%' } })
  tl.from(q(frame, '[data-n="edge"]'), { scaleX: 0, scaleY: 0, duration: DURATION.cinematic, ease: EASE.inOutQuart, stagger: 0.08 }, 0)
    .from(q(frame, '[data-n="light"]'), { opacity: 0, duration: DURATION.cinematic * 2.2, ease: 'power1.inOut' }, 0.6)
  // The top edge is two halves with a gap at rest; they draw in closed, then part.
  const doors = q(frame, '[data-n="door"]')
  if (doors.length)
    tl.fromTo(doors, { scaleX: 0 }, { scaleX: 1.25, duration: DURATION.cinematic, ease: EASE.inOutQuart }, 0).to(doors, { scaleX: 1, duration: DURATION.cinematic * 1.4, ease: EASE.inOutQuart }, 1.5)
  tl.from(q(frame, '[data-n="final-line"]'), { opacity: 0, y: 14, duration: DURATION.cinematic, ease: EASE.outExpo }, 2.6)
    .from(q(frame, '[data-n="final-after"]'), { opacity: 0, duration: DURATION.cinematic, ease: EASE.linear }, 3.4)
  const replay = q(scope, '[data-n="replay"]')
  if (replay.length) tl.from(replay, { opacity: 0, duration: DURATION.slow, ease: EASE.linear }, 3.9)
  const glow = q(frame, '[data-n="light"]')
  if (glow.length) gsap.fromTo(glow, { yPercent: 6 }, { yPercent: -6, ease: EASE.linear, scrollTrigger: { trigger: frame, start: 'top bottom', end: 'bottom top', scrub: true } })
}
