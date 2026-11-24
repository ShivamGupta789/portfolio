import { gsap } from '@/lib/gsap'
import { EASE } from '@/lib/motion-tokens'
import type { TimelineContext } from '@/hooks/useChapterTimeline'
import { GAPS } from '../visuals/geometry'
import { drawInto } from './shared'

/** DOM order of the modules in ModularSystem. */
const [UI, API, DATA, GIT] = [0, 1, 2, 3] as const

/**
 * Scene 03, scrubbed and reversible:
 *  1. Assembly — the stack is built foundation first (data → API → interface); each
 *     pair of lanes draws once both layers it joins exist.
 *  2. A request — GET /projects travels down to FastAPI, the route runs, the query reaches
 *     MySQL and three rows light; the response travels back up as JSON and the cards
 *     render. Then the feature branch is committed to and merged into main.
 * With the sticky column (tablet+) the request plays while the builders are read;
 * otherwise both phases play while the diagram itself crosses the viewport.
 */
export function animateBuilders({ scope, isDesktop }: TimelineContext, sticky: boolean) {
  const q = gsap.utils.selector(scope)
  const [stage] = q('[data-b="stage"]') // never the sticky column itself
  const [diagram] = q('[data-b="diagram"]')
  if (!stage || !diagram) return

  const assembly = gsap.timeline({
    scrollTrigger: sticky
      ? { trigger: stage, start: 'top 85%', end: isDesktop ? 'top 20%' : 'top 5%', scrub: 1 }
      : { trigger: diagram, start: 'top 90%', end: 'center 55%', scrub: 1 },
  })
  assemble(assembly, q)

  const request = gsap.timeline({
    scrollTrigger: sticky
      ? { trigger: stage, start: isDesktop ? 'top 20%' : 'top 5%', end: 'bottom 125%', scrub: 1 }
      : { trigger: diagram, start: 'center 55%', end: 'bottom 25%', scrub: 1 },
  })
  runRequest(request, q)
}

type Q = (selector: string) => Element[]

function assemble(tl: gsap.core.Timeline, q: Q) {
  const modules = q('[data-b="module"]')
  const lanes = q('[data-b="lane"]') // upper-req, upper-res, lower-req, lower-res
  const heads = q('[data-b="lane-head"]')

  ;[DATA, API, UI].forEach((layer, step) => {
    const module = modules[layer]
    if (!module) return
    const at = step * 0.75
    // Each layer is lowered onto the one beneath it.
    tl.fromTo(module, { y: -36, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: EASE.inOutQuart }, at)
    drawInto(tl, module.querySelectorAll('[data-b="frame"]'), at, { duration: 0.7 })
    drawInto(tl, module.querySelectorAll('[data-b="detail"]'), at + 0.3, { duration: 0.45, stagger: 0.02 })
    // Once the layer below exists, the two can talk.
    const pair = layer === API ? [2, 3] : layer === UI ? [0, 1] : null
    if (pair) {
      drawInto(tl, pair.map((i) => lanes[i]).filter(Boolean), at + 0.55, { duration: 0.35 })
      tl.fromTo(pair.map((i) => heads[i]).filter(Boolean), { opacity: 0 }, { opacity: 1, duration: 0.15 }, at + 0.85)
    }
  })

  const git = modules[GIT]
  if (git) {
    tl.fromTo(git, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: EASE.linear }, 2.3)
    drawInto(tl, git.querySelectorAll('[data-b="rail"]'), 2.3, { duration: 0.8, stagger: 0.2 })
  }
}

function runRequest(tl: gsap.core.Timeline, q: Q) {
  const [reqLabel, resLabel, sqlLabel, rowsLabel] = q('[data-b="lane-label"]')
  const [toApi, toDb, fromDb, toUi] = q('[data-b="packet"]')
  const [route, handler] = q('[data-b="hl"]')
  const hop = (packet: Element | undefined, gap: readonly [number, number], down: boolean, at: number) => {
    if (!packet) return
    const span = gap[1] - gap[0]
    tl.fromTo(packet, { y: 0, opacity: 0 }, { opacity: 1, duration: 0.1 }, at)
      .to(packet, { y: down ? span : -span, duration: 0.6, ease: EASE.inOutQuart }, at + 0.05)
      .to(packet, { opacity: 0, duration: 0.1 }, at + 0.65)
  }
  const light = (el: Element | undefined, at: number) => el && tl.fromTo(el, { opacity: 0.3 }, { opacity: 1, duration: 0.3 }, at)

  // Before the request, labels rest dim and the page shows empty cards (fromTo start states).
  light(reqLabel, 0) // GET /projects
  hop(toApi, GAPS.upper, true, 0.1)
  if (route) tl.fromTo(route, { opacity: 0 }, { opacity: 1, duration: 0.2 }, 0.8).to(route, { opacity: 0, duration: 0.2 }, 1.2)
  if (handler) tl.fromTo(handler, { opacity: 0 }, { opacity: 1, duration: 0.2 }, 1.1).to(handler, { opacity: 0, duration: 0.2 }, 2.9)

  light(sqlLabel, 1.3) // SELECT … FROM projects
  hop(toDb, GAPS.lower, true, 1.4)
  tl.fromTo(q('[data-b="row-hl"]'), { opacity: 0 }, { opacity: 1, duration: 0.2, stagger: 0.15 }, 2.05).to(q('[data-b="row-hl"]'), { opacity: 0, duration: 0.3 }, 3.6)

  light(rowsLabel, 2.6) // 3 rows
  hop(fromDb, GAPS.lower, false, 2.7)
  light(resLabel, 3.3) // 200 OK · JSON
  hop(toUi, GAPS.upper, false, 3.4)
  tl.fromTo(q('[data-b="card-fill"]'), { opacity: 0, x: -6 }, { opacity: 1, x: 0, duration: 0.3, stagger: 0.15, ease: EASE.outExpo }, 4.05)

  // Ship it: commits on the feature branch, then the merge into main.
  tl.fromTo(q('[data-b="commit"]'), { opacity: 0, scale: 0, transformOrigin: '50% 50%' }, { opacity: 1, scale: 1, duration: 0.25, stagger: 0.2 }, 4.6)
  tl.fromTo(q('[data-b="merge"]'), { opacity: 0, scale: 0.4, transformOrigin: '50% 50%' }, { opacity: 1, scale: 1, duration: 0.35, ease: EASE.outExpo }, 5.3)
  tl.fromTo(q('[data-b="lanes"] .toolkit-pulse'), { opacity: 0 }, { opacity: 1, duration: 0.3 }, 5.6)
}
