import { gsap } from '@/lib/gsap'
import { EASE } from '@/lib/motion-tokens'
import { DISPATCH, NODES } from '../visuals/agent-layout'
import { drawInto } from './shared'

/**
 * Scene 02 (scrubbed, reversible): the architecture assembles — planner, supervisor, the
 * agents around the shared state — then a task travels it: planner → supervisor → each
 * agent in turn, returning to the supervisor between them, as the LangGraph router does.
 */
export function animateAgentForge(scope: HTMLElement, sticky: boolean) {
  const q = gsap.utils.selector(scope)
  const [stage] = q('[data-p="stage"]')
  const [svg] = q('[data-p="visual"] svg')
  if (!stage || !svg) return

  const tl = gsap.timeline({
    scrollTrigger: sticky
      ? { trigger: stage, start: 'top 75%', end: 'bottom 85%', scrub: 1 }
      : { trigger: svg, start: 'top 85%', end: 'bottom 35%', scrub: 1 },
  })

  const node = (id: string) => q(`[data-node="${id}"]`)
  const pop = (id: string, at: number) =>
    tl.fromTo(node(id), { opacity: 0, scale: 0.6, transformOrigin: '50% 50%' }, { opacity: 1, scale: 1, duration: 0.4, ease: EASE.outExpo }, at)

  pop('planner', 0)
  pop('orchestration', 0.3)
  drawInto(tl, q('[data-a="state"]'), 0.4, { duration: 0.8 })
  DISPATCH.forEach((id, i) => pop(id, 0.6 + i * 0.15))
  pop('roadmaps', 1.4)
  drawInto(tl, q('[data-a="edge"]'), 0.5, { duration: 0.6, stagger: 0.08 })

  // The task travels the dispatch path.
  const [token] = q('[data-a="token"]')
  const origin = NODES.planner!
  const hub = NODES.orchestration!
  if (token) {
    const at = (id: string) => ({ x: NODES[id]!.x - origin.x, y: NODES[id]!.y - origin.y })
    let t = 2
    tl.fromTo(token, { x: 0, y: 0, opacity: 0 }, { opacity: 1, duration: 0.15 }, t)
    tl.to(token, { x: hub.x - origin.x, y: hub.y - origin.y, duration: 0.4, ease: EASE.inOutQuart }, t + 0.1)
    t += 0.5
    for (const id of DISPATCH) {
      tl.to(token, { ...at(id), duration: 0.35, ease: EASE.inOutQuart }, t)
      tl.to(token, { x: hub.x - origin.x, y: hub.y - origin.y, duration: 0.35, ease: EASE.inOutQuart }, t + 0.45)
      t += 0.8
    }
    tl.to(token, { opacity: 0, duration: 0.2 }, t)
  }
}
