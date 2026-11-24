import { gsap } from '@/lib/gsap'
import { DURATION, EASE } from '@/lib/motion-tokens'
import type { TimelineContext } from '@/hooks/useChapterTimeline'
import { maskIn, riseIn } from './reveal'

/** Scene 05: slowed down — every sentence arrives on its own. */
export function animatePhilosophy({ scope, isDesktop }: TimelineContext) {
  const q = gsap.utils.selector(scope)
  const slow = { duration: DURATION.cinematic * 1.3, ease: EASE.cinematic }

  maskIn(q('[data-ph="statement"]'), scope, { duration: DURATION.cinematic * 1.4 }, 'top 70%')
  q('[data-ph="sentence"]').forEach((sentence) => riseIn(sentence, sentence, { ...slow, y: 20 }, 'top 85%'))

  const [close] = q('[data-ph="close"]')
  if (close) {
    gsap.from(q('[data-ph="close-rule"]'), {
      scaleX: 0,
      duration: DURATION.cinematic,
      ease: EASE.inOutQuart,
      scrollTrigger: { trigger: close, start: 'top 85%' },
    })
    riseIn(q('[data-ph="close-item"]'), close, { ...slow, stagger: 0.35, delay: 0.3 }, 'top 85%')
  }

  // Two slow planes: the statement settles while the sentences drift up past it.
  const amp = isDesktop ? 1 : 0.5
  const pass = { trigger: scope, start: 'top bottom', end: 'bottom top', scrub: 1.2 }
  gsap.fromTo(q('[data-ph="statement-drift"]'), { yPercent: 14 * amp }, { yPercent: -10 * amp, ease: EASE.linear, scrollTrigger: pass })
  gsap.fromTo(q('[data-ph="sentences"]'), { y: 60 * amp }, { y: -60 * amp, ease: EASE.linear, scrollTrigger: pass })
}
