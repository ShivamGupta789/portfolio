import { gsap } from '@/lib/gsap'
import { DURATION, EASE } from '@/lib/motion-tokens'
import { maskIn, riseIn } from '@/lib/scroll-reveal'
import type { TimelineContext } from '@/hooks/useChapterTimeline'
import { drawInto } from './shared'

/** Scene 06: the four motifs converge and connect; the workflow and closing statement follow, slowly. */
export function animateConnection({ scope }: TimelineContext) {
  const q = gsap.utils.selector(scope)
  const [composition] = q('[data-c="composition"]')
  const [workflow] = q('[data-c="workflow"]')
  const [close] = q('[data-c="close"]')

  if (composition) {
    const tl = gsap.timeline({ scrollTrigger: { trigger: composition, start: 'top 85%', end: 'center 50%', scrub: 1 } })
    q('[data-c="motif"]').forEach((motif) => {
      const { fx = '0', fy = '0' } = (motif as HTMLElement).dataset
      tl.fromTo(motif, { x: Number(fx), y: Number(fy), opacity: 0.12 }, { x: 0, y: 0, opacity: 1, duration: 1, ease: EASE.outExpo }, 0)
    })
    drawInto(tl, q('[data-c="link"]'), 0.6, { duration: 0.7, stagger: 0.12 })
    tl.fromTo(q('[data-c="centre"]'), { scale: 0.4, opacity: 0, transformOrigin: '50% 50%' }, { scale: 1, opacity: 1, duration: 0.8, ease: EASE.outExpo }, 1)
      .fromTo(q('[data-c="composition"] .toolkit-pulse'), { opacity: 0 }, { opacity: 1, duration: 0.3 }, 1.6)
  }

  if (workflow) {
    gsap.from(q('[data-c="flow-rule"]'), {
      scaleX: 0,
      duration: DURATION.cinematic * 1.4,
      ease: EASE.inOutQuart,
      scrollTrigger: { trigger: workflow, start: 'top 85%' },
    })
    // One tween per step (each with its own explicit delay) so every step's start state applies at once.
    q('[data-c="step"]').forEach((step, i) => riseIn(step, workflow, { delay: 0.2 + i * 0.16, y: 16 }, 'top 85%'))
  }

  if (close) {
    maskIn(q('[data-c="statement"]'), close, { duration: DURATION.cinematic * 1.4, stagger: 0.4 }, 'top 80%')
    riseIn(q('[data-c="next"]'), close, { delay: 1.2, duration: DURATION.cinematic }, 'top 80%')
  }
}
