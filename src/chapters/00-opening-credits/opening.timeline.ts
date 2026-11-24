import { gsap, SplitText } from '@/lib/gsap'
import { EASE } from '@/lib/motion-tokens'

/**
 * Scroll-scrubbed master timeline for the Opening Credits (Scenes 02 → 06).
 * Timeline units are abstract; the pin length maps them onto scroll distance.
 *
 * Ownership rule: this timeline animates only the OUTER scene wrappers and
 * split text. The load entrance (opening.intro.ts) animates inner `*-core`
 * elements and the pointer hook animates `*-follow` elements — never the same node.
 */

export const OPENING_LABELS = ['interaction', 'identity', 'revelation', 'invitation', 'end'] as const
export type OpeningLabel = (typeof OPENING_LABELS)[number]

interface BuildOptions {
  scope: HTMLElement
  isDesktop: boolean
}

export function buildOpeningTimeline({ scope, isDesktop }: BuildOptions) {
  const q = gsap.utils.selector(scope)
  const one = (key: string) => q(`[data-o="${key}"]`)

  const nameSplit = SplitText.create(one('name'), { type: 'chars', aria: 'none' })
  // No mask here: masked words are overflow-clipped inline-blocks, which sit on their bottom
  // edge — that would lift the smaller Manrope "CLEAN CODE" off the serif baseline.
  const statementSplit = SplitText.create(one('statement'), { type: 'words', aria: 'none' })
  const taglineSplit = SplitText.create(one('tagline-text'), { type: 'words', mask: 'words', aria: 'none' })

  const tl = gsap.timeline({
    defaults: { ease: EASE.cinematic },
    scrollTrigger: {
      trigger: one('stage'),
      start: 'top top',
      end: () => `+=${window.innerHeight * (isDesktop ? 5 : 4)}`,
      pin: true,
      scrub: 0.5,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      // This pin is rebuilt on breakpoint/motion changes, making it the NEWEST trigger. Without a
      // higher priority, triggers further down the page would be measured before its spacer exists.
      refreshPriority: 1,
    },
  })

  // ── Scene 02 → 03: the spark recedes, the hint leaves ─────────────────────
  tl.addLabel('interaction', 0)
  tl.to(one('hint'), { autoAlpha: 0, y: -16, duration: 0.4 }, 0)
  // The SG constellation dissolves as the name arrives.
  tl.to(one('constellation'), { autoAlpha: 0, duration: 0.5, ease: EASE.linear }, 0)
  tl.to(one('point'), { scale: 0.35, y: () => -window.innerHeight * 0.34, duration: 1, ease: EASE.inOutQuart }, 0)

  // ── Scene 03: identity ────────────────────────────────────────────────────
  tl.fromTo(one('presenting'), { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.5 }, 0.35)
  const spread = isDesktop ? 34 : 14
  tl.fromTo(
    nameSplit.chars,
    {
      autoAlpha: 0,
      x: (i: number, _el: Element, all: Element[]) => (i - (all.length - 1) / 2) * spread,
      // Controlled motion blur: a short, one-off blur on desktop only.
      filter: isDesktop ? 'blur(10px)' : 'blur(0px)',
    },
    {
      autoAlpha: 1,
      x: 0,
      filter: 'blur(0px)',
      duration: 1.1,
      ease: EASE.outExpo,
      stagger: { each: 0.025, from: 'center' },
    },
    0.45,
  )
  tl.fromTo(one('rule'), { scaleX: 0 }, { scaleX: 1, duration: 0.7, ease: EASE.inOutQuart }, 1.1)
  tl.from(statementSplit.words, { autoAlpha: 0, y: 14, duration: 0.7, stagger: 0.06, ease: EASE.outExpo }, 1.25)
  tl.addLabel('identity', 2.2)

  // ── Scene 04: revelation — the spark becomes the light ────────────────────
  const R = 2.9
  tl.to(one('identity'), { autoAlpha: 0, y: -36, duration: 0.55, ease: EASE.inOutQuart }, R)
  tl.to(one('point'), { autoAlpha: 0, duration: 0.3 }, R + 0.1)
  tl.fromTo(one('iris'), { scale: 0 }, { scale: isDesktop ? 3.2 : 4.2, duration: 1.3, ease: EASE.cinematic }, R + 0.15)
  tl.fromTo(
    one('leak'),
    { xPercent: -70, autoAlpha: 0 },
    { xPercent: 70, autoAlpha: 1, duration: 1.3, ease: EASE.inOutQuart },
    R + 0.2,
  )
  tl.to(one('leak'), { autoAlpha: 0, duration: 0.5 }, R + 1.2)
  tl.fromTo(one('paper'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4 }, R + 1.05)
  // Words arrive only once the paper is light — readability is never compromised.
  tl.from(
    taglineSplit.words,
    { yPercent: 110, autoAlpha: 0, duration: 0.6, stagger: 0.14, ease: EASE.outExpo },
    R + 1.25,
  )
  tl.addLabel('revelation', R + 2.5)

  // ── Scene 05: invitation ──────────────────────────────────────────────────
  const I = R + 3.2
  tl.to(one('tagline'), { autoAlpha: 0, y: -32, duration: 0.5, ease: EASE.inOutQuart }, I)
  tl.from(q('[data-o="theme"]'), { yPercent: 105, duration: 0.6, stagger: 0.4, ease: EASE.outExpo }, I + 0.35)
  tl.fromTo(one('roles'), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.5 }, I + 1.6)
  tl.fromTo(one('begin'), { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.4 }, I + 2.0)
  tl.addLabel('invitation', I + 2.5)

  // ── Scene 06: house lights down → Chapter 01's colour grade ───────────────
  const D = I + 3.2
  tl.to(one('invitation'), { autoAlpha: 0, y: -24, duration: 0.5, ease: EASE.inOutQuart }, D)
  tl.fromTo(one('dusk'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.8, ease: EASE.linear }, D + 0.15)
  tl.addLabel('end', D + 1)

  return {
    timeline: tl,
    revert: () => {
      nameSplit.revert()
      statementSplit.revert()
      taglineSplit.revert()
    },
  }
}
