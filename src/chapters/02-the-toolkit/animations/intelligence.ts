import { gsap } from '@/lib/gsap'
import { EASE } from '@/lib/motion-tokens'
import type { TimelineContext } from '@/hooks/useChapterTimeline'
import { drawInto, typeLine } from './shared'

/**
 * Scene 04, ML panel (scrubbed): the data appears, the boundary turns until it separates
 * the classes while the loss falls, then a new point is predicted.
 * The RAG demonstration has its own sequence (animations/rag.ts).
 */
export function animateIntelligence({ scope }: TimelineContext) {
  const [ml] = scope.querySelectorAll('[data-ml]')
  if (ml) animateMl(ml)
}

const scrub = (trigger: Element) => ({ trigger, start: 'top 80%', end: 'bottom 55%', scrub: 1 })

function animateMl(svg: Element) {
  const q = gsap.utils.selector(svg)
  const tl = gsap.timeline({ scrollTrigger: scrub(svg) })
  const [fit] = q('[data-code="ml"]')
  if (fit) typeLine(tl, fit, 0)

  // Points sorted left → right so the data "loads" across the plot.
  const samples = q('[data-n="sample"]').sort((a, b) => Number(a.getAttribute('cx')) - Number(b.getAttribute('cx')))
  tl.fromTo(samples, { opacity: 0, scale: 0.3, transformOrigin: '50% 50%' }, { opacity: 1, scale: 1, duration: 0.3, stagger: 0.025, ease: EASE.outExpo }, 0.3)

  // Training: the boundary overshoots and settles; the loss falls at the same time.
  const boundary = q('[data-n="boundary"]')
  tl.fromTo(boundary, { opacity: 0 }, { opacity: 1, duration: 0.2 }, 1)
    .fromTo(boundary, { rotation: -42, transformOrigin: '50% 50%' }, { rotation: 14, duration: 0.6, ease: EASE.inOutQuart }, 1)
    .to(boundary, { rotation: -5, duration: 0.45, ease: EASE.inOutQuart }, 1.6)
    .to(boundary, { rotation: 0, duration: 0.4, ease: EASE.inOutQuart }, 2.05)
  drawInto(tl, q('[data-n="loss"]'), 1, { duration: 1.45, ease: 'power2.out' })

  tl.fromTo(q('[data-n="predict"]'), { opacity: 0, scale: 0.5, transformOrigin: '20px 50%' }, { opacity: 1, scale: 1, duration: 0.35, ease: EASE.outExpo }, 2.6)
}
