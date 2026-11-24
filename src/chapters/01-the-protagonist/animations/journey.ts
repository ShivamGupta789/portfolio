import { gsap } from '@/lib/gsap'
import { DURATION, EASE } from '@/lib/motion-tokens'
import type { TimelineContext } from '@/hooks/useChapterTimeline'
import { maskIn, riseIn } from './reveal'

/** Scene 03: the champagne line draws with scroll; milestones light up as it reaches them. */
export function animateJourney({ scope, isDesktop }: TimelineContext) {
  const q = gsap.utils.selector(scope)
  const [timeline] = q('[data-j="timeline"]')
  const [closing] = q('[data-j="closing"]')

  maskIn(q('[data-j="word"]'), scope, { stagger: 0.18 }, 'top 75%')

  if (timeline) {
    gsap.from(q('[data-j="line"]'), {
      scaleY: 0,
      ease: EASE.linear,
      scrollTrigger: { trigger: timeline, start: 'top 70%', end: 'bottom 55%', scrub: 0.8 },
    })
  }

  q('[data-j="milestone"]').forEach((milestone) => {
    const m = gsap.utils.selector(milestone)
    // Node fills as the drawn line arrives (reversible with scroll).
    gsap.fromTo(
      m('[data-j="node"]'),
      { backgroundColor: 'rgb(0 0 0 / 0)', scale: 0.6 },
      {
        backgroundColor: 'var(--color-accent)',
        scale: 1,
        duration: DURATION.slow,
        ease: EASE.outExpo,
        scrollTrigger: { trigger: milestone, start: 'top 60%', toggleActions: 'play none none reverse' },
      },
    )
    riseIn(m('[data-j="milestone-item"]'), milestone, { x: isDesktop ? (milestone.dataset.side === 'left' ? -20 : 20) : 0, y: isDesktop ? 0 : 20 }, 'top 75%')
  })

  if (closing) riseIn(q('[data-j="closing-line"]'), closing, { stagger: 0.3, duration: DURATION.cinematic })

  // Architectural backdrop drifts slower than the page.
  gsap.fromTo(
    q('[data-j="arch"]'),
    { yPercent: isDesktop ? -12 : -6 },
    { yPercent: isDesktop ? 12 : 6, ease: EASE.linear, scrollTrigger: { trigger: scope, start: 'top bottom', end: 'bottom top', scrub: 1 } },
  )
}
