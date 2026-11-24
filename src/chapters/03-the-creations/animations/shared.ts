import { gsap } from '@/lib/gsap'
import { DURATION, EASE } from '@/lib/motion-tokens'
import { maskIn, riseIn } from '@/lib/scroll-reveal'

/**
 * Shared reveals for every project scene. Text plays once as it arrives (never scrubbed,
 * so it never sits half-revealed); start states are opacity / transform only, so all text
 * stays in the accessibility tree. Callers skip these under reduced motion.
 */
export function revealProject(scope: HTMLElement) {
  const q = gsap.utils.selector(scope)
  const [header] = q('[data-p="header"]')
  if (header) {
    maskIn(q('[data-p="title"]'), header, { duration: DURATION.cinematic * 1.2 }, 'top 80%')
    riseIn(header.querySelectorAll('[data-p="reveal"]'), header, { stagger: 0.18, delay: 0.2 }, 'top 80%')
  }
  q('[data-p="stage"] [data-p="reveal"]').forEach((el) => riseIn(el, el, {}, 'top 88%'))
  q('[data-p="component"]').forEach((el) => riseIn(el, el, { y: 16 }, 'top 92%'))

  // Light projects open like an aperture as they arrive (decorative; content is untouched).
  const [light] = q('[data-p="light"]')
  if (light)
    gsap.fromTo(
      light,
      { clipPath: 'inset(7% 5% 0% 5%)' },
      { clipPath: 'inset(0% 0% 0% 0%)', ease: EASE.linear, scrollTrigger: { trigger: light, start: 'top bottom', end: 'top 25%', scrub: 1 } },
    )
}

/** Draw pathLength="1" strokes as part of a timeline. Empty sets are skipped. */
export function drawInto(tl: gsap.core.Timeline, targets: gsap.TweenTarget, position: gsap.Position, vars: gsap.TweenVars = {}) {
  if (!gsap.utils.toArray(targets).length) return tl
  return tl.fromTo(targets, { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, ease: EASE.linear, duration: 1, ...vars }, position)
}
