import { gsap } from '@/lib/gsap'
import { EASE } from '@/lib/motion-tokens'
import type { TimelineContext } from '@/hooks/useChapterTimeline'
import { RAW_MOVES } from '../visuals/geometry'
import { drawInto, typeLine } from './shared'

/**
 * Scene 05, scrubbed and reversible — the script runs line by line and each line does
 * what it says: read_csv loads the rows, dropna() strikes the rows with NaN and the rest
 * close ranks, groupby().sum() folds them into three totals, to_numpy() makes the array,
 * one vectorised division rescales every element at once, and the chart reads the result.
 * With the sticky column (tablet+) it completes while the last tool is read; otherwise it plays while the
 * visual crosses the viewport.
 */
export function animateData({ scope }: TimelineContext, sticky: boolean) {
  const q = gsap.utils.selector(scope)
  const [stage] = q('[data-d="stage"]')
  const [field] = q('[data-d="field"]')
  if (!stage || !field) return

  const tl = gsap.timeline({
    scrollTrigger: sticky
      ? { trigger: stage, start: 'top 30%', end: 'bottom 130%', scrub: 1 }
      : { trigger: field, start: 'top 85%', end: 'bottom 45%', scrub: 1 },
  })

  const [readCsv, dropna, groupby, toNumpy, scale] = q('[data-code="script"]')
  const raw = q('[data-d="raw"]')
  const kept = raw.filter((_, i) => !RAW_MOVES[i]?.drop)
  const dropped = raw.filter((_, i) => RAW_MOVES[i]?.drop)

  // pd.read_csv — the rows load.
  let t = 0
  if (readCsv) t += typeLine(tl, readCsv, t)
  tl.fromTo(raw, { opacity: 0, x: -8 }, { opacity: 1, x: 0, duration: 0.25, stagger: 0.07, ease: EASE.outExpo }, t - 0.2)
  t += 0.6

  // df.dropna() — rows with a missing value are struck out; the rest close ranks.
  if (dropna) t += typeLine(tl, dropna, t)
  drawInto(tl, q('[data-d="strike"]'), t, { duration: 0.3 })
  tl.to(dropped, { opacity: 0, duration: 0.3 }, t + 0.35)
  raw.forEach((row, i) => {
    const move = RAW_MOVES[i]
    if (move && !move.drop) tl.to(row, { y: move.clean, duration: 0.45, ease: EASE.inOutQuart }, t + 0.55)
  })
  t += 1.1

  // groupby("region").sum() — rows of the same region fold into one total.
  if (groupby) t += typeLine(tl, groupby, t)
  raw.forEach((row, i) => {
    const move = RAW_MOVES[i]
    if (move && !move.drop) tl.to(row, { y: move.group, duration: 0.5, ease: EASE.inOutQuart }, t)
  })
  tl.to(kept, { opacity: 0, duration: 0.25 }, t + 0.35)
  tl.fromTo(q('[data-d="group"]'), { opacity: 0 }, { opacity: 1, duration: 0.3, stagger: 0.1 }, t + 0.4)
  t += 0.9

  // to_numpy() — the totals become an array…
  if (toNumpy) t += typeLine(tl, toNumpy, t)
  tl.fromTo(q('[data-d="cell"]'), { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.3, stagger: 0.1 }, t)
  tl.fromTo(q('[data-d="old"]'), { opacity: 0 }, { opacity: 1, duration: 0.2 }, t)
  tl.fromTo(q('[data-d="new"]'), { opacity: 0 }, { opacity: 0, duration: 0 }, 0)
  t += 0.5

  // …and one vectorised operation rescales every element at the same moment.
  if (scale) t += typeLine(tl, scale, t)
  tl.to(q('[data-d="old"]'), { opacity: 0, y: -8, duration: 0.3 }, t)
  tl.fromTo(q('[data-d="new"]'), { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.35 }, t + 0.15)
  tl.fromTo(q('[data-d="op"]'), { opacity: 0 }, { opacity: 1, duration: 0.3 }, t)
  t += 0.7

  // Analytics — the chart, then the insight.
  tl.fromTo(q('[data-d="bar"]'), { scaleY: 0, transformOrigin: '50% 100%' }, { scaleY: 1, duration: 0.5, stagger: 0.18, ease: EASE.outExpo }, t)
  tl.fromTo(q('[data-d="bar-label"]'), { opacity: 0 }, { opacity: 1, duration: 0.3, stagger: 0.06 }, t + 0.2)
  tl.fromTo(q('[data-d="insight"]'), { opacity: 0, x: -10 }, { opacity: 1, x: 0, duration: 0.4 }, t + 0.8)
}
