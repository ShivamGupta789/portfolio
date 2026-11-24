import { gsap } from '@/lib/gsap'
import { DURATION, EASE } from '@/lib/motion-tokens'
import { riseIn } from '@/lib/scroll-reveal'
import { drawInto } from './shared'

/**
 * Scene 04's RAG demonstration, told in four stages. Each stage plays once as it arrives
 * (readability over spectacle — text never sits half-scrubbed); only the fine rail that
 * joins the stages follows the scroll. Start states are opacity / transform only, so all
 * text stays in the accessibility tree; reduced motion skips this entirely.
 */
export function animateRag(scope: HTMLElement) {
  const [demo] = scope.querySelectorAll<HTMLElement>('[data-r="demo"]')
  if (!demo) return
  const q = gsap.utils.selector(demo)

  // The concept and the question.
  const [question] = q('[data-r="question"]')
  riseIn(q('[data-r="intro"]'), demo, { stagger: 0.15 }, 'top 80%')
  if (question) riseIn(question, question, { duration: DURATION.cinematic, delay: 0.2 }, 'top 85%')

  // The rail fills as the story advances.
  const [stages] = q('[data-r="stages"]')
  if (stages)
    gsap.fromTo(q('[data-r="rail"]'), { scaleY: 0 }, { scaleY: 1, ease: EASE.linear, scrollTrigger: { trigger: stages, start: 'top 70%', end: 'bottom 70%', scrub: 1 } })

  q('[data-r="stage"]').forEach((stage, i) => {
    const s = gsap.utils.selector(stage)
    const tl = gsap.timeline({ scrollTrigger: { trigger: stage, start: 'top 72%' }, defaults: { ease: EASE.outExpo } })
    tl.fromTo(s('[data-r="marker"]'), { scale: 0.4, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.6 }, 0)
      .fromTo(s('[data-r="stage-head"]'), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: DURATION.slow }, 0.1)
    ;[retrieve, contextualize, generate, ground][i]?.(tl, s)
  })
}

type Q = (selector: string) => Element[]

/** 01 — the query lands in vector space; the nearest chunks are retrieved in rank order. */
function retrieve(tl: gsap.core.Timeline, s: Q) {
  const points = s('[data-v="point"]')
  tl.fromTo(
    points,
    {
      x: (_: number, el: Element) => Number(el.getAttribute('data-dx') ?? 0),
      y: (_: number, el: Element) => Number(el.getAttribute('data-dy') ?? 0),
      opacity: 0,
    },
    { x: 0, y: 0, opacity: 1, duration: 1.2, stagger: { each: 0.012, from: 'center' }, ease: EASE.inOutQuart },
    0.2,
  )
  tl.fromTo(s('[data-v="query"]'), { scale: 0, opacity: 0, transformOrigin: '50% 50%' }, { scale: 1, opacity: 1, duration: 0.6 }, 1.1)
  drawInto(tl, s('[data-v="cutoff"]'), 1.4, { duration: 0.7, ease: EASE.inOutQuart })
  drawInto(tl, s('[data-v="link"]'), 1.6, { duration: 0.4, stagger: 0.18 })
  drawInto(tl, s('[data-v="link-weak"]'), 2.2, { duration: 0.4 })
  tl.fromTo(s('[data-v="result"]'), { opacity: 0 }, { opacity: 1, duration: 0.3, stagger: 0.18 }, 1.8)

  // Ranked results arrive best first; similarity bars fill to their score.
  tl.fromTo([...s('[data-r="chunk"]'), ...s('[data-r="chunk-excluded"]')], { opacity: 0, x: -16 }, { opacity: 1, x: 0, duration: 0.7, stagger: 0.18 }, 1.6)
  tl.fromTo(s('[data-r="bar"]'), { scaleX: 0 }, { scaleX: 1, duration: 0.8, stagger: 0.18, ease: EASE.inOutQuart }, 1.8)
  tl.fromTo(s('[data-r="excluded-tag"]'), { opacity: 0 }, { opacity: 1, duration: 0.5 }, 2.7)
}

/** 02 — the instruction is set, the selected chunks move into the context, the question follows. */
function contextualize(tl: gsap.core.Timeline, s: Q) {
  const [system, context, user] = s('[data-r="prompt-part"]')
  if (system) tl.fromTo(system, { opacity: 0 }, { opacity: 1, duration: 0.6 }, 0.4)
  if (context) tl.fromTo(context.firstElementChild, { opacity: 0 }, { opacity: 1, duration: 0.4 }, 0.8)
  tl.fromTo(s('[data-r="context-line"]'), { opacity: 0, x: -40 }, { opacity: 1, x: 0, duration: 0.8, stagger: 0.22 }, 0.9)
  if (user) tl.fromTo(user, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.6 }, 1.7)
}

/** 03 — the prompt passes into the model; the answer is written, its citations attached. */
function generate(tl: gsap.core.Timeline, s: Q) {
  drawInto(tl, s('[data-g="in"]'), 0.3, { duration: 0.4 })
  drawInto(tl, s('[data-g="ring"]'), 0.5, { duration: 0.8, stagger: 0.15, ease: EASE.inOutQuart })
  drawInto(tl, s('[data-g="spoke"]'), 0.9, { duration: 0.5, stagger: 0.03 })
  tl.fromTo(s('[data-g="node"]'), { opacity: 0 }, { opacity: 1, duration: 0.3, stagger: 0.04 }, 1)
  tl.fromTo(s('[data-g="centre"]'), { scale: 0, transformOrigin: '50% 50%' }, { scale: 1, duration: 0.5 }, 1.3)
  drawInto(tl, s('[data-g="out"]'), 1.5, { duration: 0.4 })

  tl.fromTo(s('[data-r="answer"]'), { opacity: 0 }, { opacity: 1, duration: 0.4 }, 1.6)
  s('[data-r="answer-paragraph"]').forEach((p, i) => {
    const at = 1.8 + i * 0.55
    tl.fromTo(p, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.7 }, at)
    tl.fromTo(p.querySelectorAll('[data-r="cite"]'), { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.4 }, at + 0.4)
  })
}

/** 04 — each claim is joined to the document it came from. */
function ground(tl: gsap.core.Timeline, s: Q) {
  s('[data-r="source"]').forEach((row, i) => {
    const at = 0.4 + i * 0.3
    tl.fromTo(row, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.6 }, at)
    tl.fromTo(row.querySelectorAll('[data-r="connector"]'), { scaleX: 0 }, { scaleX: 1, duration: 0.6, ease: EASE.inOutQuart }, at + 0.25)
  })
}

