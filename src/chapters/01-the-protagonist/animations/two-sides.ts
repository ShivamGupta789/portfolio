import { watchChromeTone } from '@/lib/chrome-tone'
import { gsap } from '@/lib/gsap'
import { EASE } from '@/lib/motion-tokens'
import type { TimelineContext } from '@/hooks/useChapterTimeline'
import { maskIn, riseIn } from './reveal'

/** Timeline position (0–1) after which the ivory has flooded the frame → chrome goes light. */
const FLOODED_AT = 0.9

/**
 * Scene 04 (sticky mode, ≥768px): a letterboxed split frame inside a CSS-sticky
 * stage — no GSAP pin. Scroll brings the halves together, joins them on a
 * champagne seam with the bridge line, then floods the frame with ivory into Scene 05.
 */
export function animateTwoSidesSticky({ scope, isDesktop }: TimelineContext) {
  const q = gsap.utils.selector(scope)
  const one = (key: string) => q(`[data-t="${key}"]`)
  const [track] = one('track')
  if (!track) return

  maskIn(one('statement-line'), scope, {}, 'top 75%')

  // Letterbox: keep the chrome bands (top bar; rail on desktop) outside the frame.
  const frameInset = () => {
    const gutter = parseFloat(getComputedStyle(scope).paddingLeft) || 24
    const top = (document.querySelector('header')?.getBoundingClientRect().height ?? 72) + 8
    const right = isDesktop ? gutter + 64 : gutter
    return `inset(${top}px ${right}px ${gutter}px ${gutter}px)`
  }
  const travel = () => window.innerWidth * (isDesktop ? 0.09 : 0.05)

  const tl = gsap.timeline({
    defaults: { ease: EASE.linear },
    scrollTrigger: { trigger: track, start: 'top top', end: 'bottom bottom', scrub: 0.8, invalidateOnRefresh: true },
  })

  tl.fromTo(one('frame'), { clipPath: frameInset }, { clipPath: frameInset, duration: 7.2 }, 0)

  // 0 → 4: the two worlds approach.
  tl.fromTo(one('developer'), { x: () => -travel() }, { x: 0, duration: 4, ease: EASE.inOutQuart }, 0)
  tl.fromTo(one('writer'), { x: travel }, { x: 0, duration: 4, ease: EASE.inOutQuart }, 0)
  // One tween per element (not `stagger`): inside a timeline, a staggered from() only applies
  // its start state to items whose delay has begun, so later items would show early.
  const sequence = (els: Element[], vars: gsap.TweenVars, at: number, gap: number) =>
    els.forEach((el, i) => tl.from(el, vars, at + i * gap))
  const draw = (els: Element[], vars: gsap.TweenVars, at: number, gap: number) =>
    els.forEach((el, i) =>
      tl.fromTo(el, { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, ...vars }, at + i * gap),
    )

  sequence(one('developer-item'), { opacity: 0, y: 26, duration: 1.1, ease: EASE.outExpo }, 0.6, 0.35)
  sequence(one('writer-item'), { opacity: 0, y: 26, duration: 1.1, ease: EASE.outExpo }, 1.2, 0.35)
  draw(one('structure'), { duration: 3 }, 0.3, 0.4)
  draw(one('ink-stroke'), { duration: 3.2, ease: EASE.inOutQuart }, 0.9, 0)

  // 4 → 5.6: they meet. One seam, one line.
  tl.fromTo(one('seam'), { scaleY: 0 }, { scaleY: 1, duration: 1.2, ease: EASE.inOutQuart }, 4)
  sequence(one('bridge-part'), { opacity: 0, y: 18, duration: 0.9, ease: EASE.outExpo }, 4.5, 0.22)

  // 5.6 → 7.2: hold — let the combined composition breathe.
  // 7.2 → 10: everything settles; the ivory floods the frame and the letterbox opens.
  tl.to(
    [one('developer-content'), one('writer-content'), one('structure-field'), one('ink-field'), one('seam'), one('bridge')],
    { opacity: 0, duration: 1, ease: EASE.inOutQuart },
    7.2,
  )
  tl.to(one('writer-bg'), { scaleX: 2.02, duration: 2.2, ease: EASE.inOutQuart }, 7.6)
  tl.to(one('frame'), { clipPath: 'inset(0px 0px 0px 0px)', duration: 2.2, ease: EASE.inOutQuart }, 7.6)
  tl.to({}, { duration: 0.2 }, 9.8)

  // Chrome goes light once the ivory fills the frame; Scene 05's <Surface> takes over below.
  const trigger = tl.scrollTrigger
  const releaseChrome = trigger
    ? watchChromeTone({ trigger: track, start: () => trigger.start + FLOODED_AT * (trigger.end - trigger.start) })
    : undefined

  return () => releaseChrome?.()
}

/** Scene 04 (stacked mode: mobile or reduced motion off-device): simple reveals in normal flow. */
export function animateTwoSidesStacked({ scope }: TimelineContext) {
  const q = gsap.utils.selector(scope)
  maskIn(q('[data-t="statement-line"]'), scope, {}, 'top 75%')
  q('[data-t="panel"]').forEach((panel) => {
    const p = gsap.utils.selector(panel)
    riseIn(p('[data-t$="-item"]'), panel, {}, 'top 70%')
  })
  const [bridge] = q('[data-t="bridge"]')
  if (bridge) riseIn(q('[data-t="bridge-part"]'), bridge, { stagger: 0.2 })
}
