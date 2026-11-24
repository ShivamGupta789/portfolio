import type { Dispatch, SetStateAction } from 'react'
import { gsap, ScrollTrigger } from '@/lib/gsap'
import { DURATION, EASE } from '@/lib/motion-tokens'
import { drawIn, riseIn, wipeIn } from '@/lib/scroll-reveal'

export type SetCurrent = Dispatch<SetStateAction<string | null>>

/** Scene header (SceneHeader): label → heading → copy, once. */
export function revealHeader(scope: HTMLElement) {
  const items = scope.querySelectorAll('[data-h="item"]')
  const header = items[0]?.parentElement
  if (header) riseIn(items, header, { stagger: 0.16, duration: DURATION.cinematic }, 'top 80%')
}

/**
 * Tool entries (ToolEntry): rule draws, name wipes up, details rise, glyph strokes draw —
 * once each. While an entry crosses the middle of the viewport it becomes the scene's
 * "current" spotlight (so the visual illuminates as the visitor explores).
 * Returns a cleanup that clears the current spotlight when the animation is reverted
 * (e.g. switching to reduced motion), so nothing stays lit from a dead trigger.
 */
export function revealEntries(scope: HTMLElement, onCurrent: SetCurrent) {
  scope.querySelectorAll<HTMLElement>('[data-tool]').forEach((entry) => {
    const t = gsap.utils.selector(entry)
    const start = 'top 85%'
    const id = entry.dataset.tool ?? ''

    gsap.from(t('[data-t="rule"]'), {
      scaleX: 0,
      duration: DURATION.cinematic,
      ease: EASE.inOutQuart,
      scrollTrigger: { trigger: entry, start },
    })
    wipeIn(t('[data-t="name"]'), entry, {}, start)
    riseIn(t('[data-t="detail"]'), entry, { delay: 0.2 }, start)
    const strokes = t('[data-draw]')
    if (strokes.length) drawIn(strokes, entry, { delay: 0.35, stagger: 0.08 }, start)

    ScrollTrigger.create({
      trigger: entry,
      start: 'top 62%',
      end: 'bottom 38%',
      onToggle: (self) => onCurrent((c) => (self.isActive ? id : c === id ? null : c)),
    })
  })
  return () => onCurrent(null)
}

/** Draw a set of pathLength="1" strokes as part of a (usually scrubbed) timeline. Empty sets are skipped. */
export function drawInto(tl: gsap.core.Timeline, targets: gsap.TweenTarget, position: gsap.Position, vars: gsap.TweenVars = {}) {
  if (!gsap.utils.toArray(targets).length) return tl
  return tl.fromTo(
    targets,
    { strokeDasharray: 1, strokeDashoffset: 1 },
    { strokeDashoffset: 0, ease: EASE.linear, duration: 1, ...vars },
    position,
  )
}

/**
 * Types a line of diagram code in, character by character (clip-path with steps easing).
 * Returns the time it takes, so callers can chain lines.
 */
export function typeLine(tl: gsap.core.Timeline, el: Element, position: number, cps = 32) {
  const chars = Number(el.getAttribute('data-chars')) || 12
  const duration = chars / cps
  tl.fromTo(
    el,
    { clipPath: 'inset(-50% 100% -50% 0%)' },
    { clipPath: 'inset(-50% 0% -50% 0%)', duration, ease: `steps(${chars})` },
    position,
  )
  return duration
}

/** Types several lines one after another from `at`; returns the time the last one finishes. */
export function typeLines(tl: gsap.core.Timeline, lines: Element[], at: number, cps = 32, gap = 0.06) {
  let t = at
  for (const el of lines) t += typeLine(tl, el, t, cps) + gap
  return t
}
