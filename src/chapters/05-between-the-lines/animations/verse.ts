import { gsap } from '@/lib/gsap'
import { DURATION, EASE, STAGGER } from '@/lib/motion-tokens'
import { maskIn, riseIn } from '@/lib/scroll-reveal'

/*
 * Chapter 05 choreography. Everything plays once on entry (no scrub, no pin), and only
 * sets start states when it runs — callers skip it all under reduced motion, leaving the
 * finished page. Text only fades or rises from a mask, so it stays in the a11y tree.
 * Helpers ignore empty target sets (no GSAP "target not found" warnings).
 */

const q = (scope: Element, selector: string) => Array.from(scope.querySelectorAll(selector))

/** Ink strokes (pathLength="1") write themselves in. */
export function inkIn(scope: Element, trigger: Element = scope, vars: { delay?: number; duration?: number; start?: string } = {}) {
  const ink = q(scope, '[data-v="ink"]')
  if (!ink.length) return
  gsap.fromTo(
    ink,
    { strokeDasharray: 1, strokeDashoffset: 1 },
    {
      strokeDashoffset: 0,
      duration: vars.duration ?? DURATION.cinematic * 1.3,
      ease: EASE.inOutQuart,
      delay: vars.delay ?? 0,
      stagger: 0.2,
      scrollTrigger: { trigger, start: vars.start ?? 'top 82%' },
    },
  )
}

/** Each stanza arrives line by line as it scrolls in — slowly, like being read aloud. */
export function stanzasIn(scope: Element) {
  q(scope, '[data-v="stanza"]').forEach((stanza) => {
    const lines = q(stanza, '[data-v="line"]')
    if (!lines.length) return
    gsap.from(lines, {
      opacity: 0,
      y: 12,
      duration: DURATION.cinematic,
      ease: EASE.outExpo,
      stagger: STAGGER.loose,
      scrollTrigger: { trigger: stanza, start: 'top 86%' },
    })
  })
}

/** A title rising from its mask, then its other reveal targets. */
export function titleIn(scope: Element, start = 'top 82%') {
  const title = q(scope, '[data-v="title"]')
  const reveal = q(scope, '[data-v="reveal"]')
  const trigger = title[0]?.parentElement ?? scope
  if (title.length) maskIn(title, trigger, { duration: DURATION.cinematic * 1.25 }, start)
  if (reveal.length) riseIn(reveal, trigger, { delay: 0.35, stagger: 0.16, duration: DURATION.cinematic }, start)
}

/* ---------- Scroll-linked (scrubbed) motion — transforms only, never text opacity ---------- */

/**
 * The reading thread: a hairline in the margin that writes itself down the poem as it
 * is read, with a small pen-dot at its tip. Scrubbed to the article's scroll.
 */
export function readingThread(article: Element) {
  const line = article.querySelector('[data-v="thread"]')
  const pen = article.querySelector('[data-v="pen"]')
  if (!line || !pen) return
  const scrollTrigger = { trigger: article, start: 'top 55%', end: 'bottom 55%', scrub: 0.6, invalidateOnRefresh: true }
  gsap.fromTo(line, { scaleY: 0 }, { scaleY: 1, ease: EASE.linear, scrollTrigger })
  gsap.fromTo(pen, { y: 0 }, { y: () => (line as HTMLElement).offsetHeight, ease: EASE.linear, scrollTrigger })
}

/** Stanzas float a little as they pass — the page breathes under the reader. */
export function stanzaDrift(scope: Element) {
  q(scope, '[data-v="stanza"]').forEach((stanza) => {
    gsap.fromTo(stanza, { y: 18 }, { y: -18, ease: EASE.linear, scrollTrigger: { trigger: stanza, start: 'top bottom', end: 'bottom top', scrub: 0.8 } })
  })
}

/** Light and particles sit at a different depth from the verse (gentle parallax). */
export function depthDrift(scope: Element) {
  q(scope, '[data-v="depth"]').forEach((layer) => {
    const section = layer.parentElement ?? layer
    gsap.fromTo(layer, { yPercent: -6 }, { yPercent: 6, ease: EASE.linear, scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: true } })
  })
}
