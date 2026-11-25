import { gsap } from '@/lib/gsap'
import { DURATION, EASE, STAGGER } from '@/lib/motion-tokens'
import { maskIn, riseIn } from '@/lib/scroll-reveal'

/*
 * Chapter 04 choreography. Every helper plays once when its trigger enters (no scrub,
 * no pin) and only sets start states when it actually runs — callers skip all of this
 * under reduced motion, leaving the finished composition that CSS renders by default.
 * Text only ever fades (opacity) or rises from a mask, so it stays in the a11y tree.
 * Each helper ignores empty target sets, so GSAP never warns about missing targets.
 */

const q = (scope: Element, selector: string) => Array.from(scope.querySelectorAll(selector))

/** The scene's segment of the gold line (pathLength="1"), drawn top to bottom. */
export function drawLine(scope: Element, start = 'top 78%') {
  const paths = q(scope, '[data-j="line"]')
  if (!paths.length) return
  gsap.fromTo(
    paths,
    { strokeDasharray: 1, strokeDashoffset: 1 },
    { strokeDashoffset: 0, duration: DURATION.cinematic * 1.8, ease: EASE.inOutQuart, scrollTrigger: { trigger: scope, start } },
  )
}

/** Scene label + h3 headline (mask). */
export function headerIn(scope: Element, start = 'top 78%') {
  const header = scope.querySelector('header')
  if (!header) return
  const label = q(header, '[data-j="label"]')
  const headline = q(header, '[data-j="headline"]')
  if (label.length) riseIn(label, header, { y: 12 }, start)
  if (headline.length) maskIn(headline, header, { delay: 0.15 }, start)
}

/**
 * Timeline entries: each entry's hairline draws across (transform only), then its text
 * rises. One trigger per entry, so lists reveal as they arrive.
 */
export function entriesIn(scope: Element, start = 'top 86%') {
  q(scope, '[data-j="entry"]').forEach((entry) => {
    const tl = gsap.timeline({ scrollTrigger: { trigger: entry, start } })
    const rule = q(entry, '[data-j="rule"]')
    const text = q(entry, '[data-j="text"]')
    if (rule.length) tl.from(rule, { scaleX: 0, duration: DURATION.cinematic, ease: EASE.inOutQuart }, 0)
    if (text.length) tl.from(text, { opacity: 0, y: 16, duration: DURATION.slow, ease: EASE.outExpo, stagger: STAGGER.base }, 0.25)
  })
}

/** A large figure rising from its mask (the CGPA, the problem count). */
export function figureIn(scope: Element, start = 'top 84%') {
  q(scope, '[data-j="figure"]').forEach((figure) => {
    const text = q(figure, '[data-j="figure-text"]')
    if (text.length) maskIn(text, figure, { duration: DURATION.cinematic * 1.2 }, start)
  })
}
