import { gsap } from '@/lib/gsap'
import { DURATION, EASE } from '@/lib/motion-tokens'
import type { TimelineContext } from '@/hooks/useChapterTimeline'
import { drawIn, maskIn, riseIn } from './reveal'

/** Scene 02: statement, then each theme arrives on its own as it scrolls in. */
export function animatePerson({ scope, isDesktop }: TimelineContext) {
  const q = gsap.utils.selector(scope)
  const amp = isDesktop ? 1 : 0.5
  const [intro] = q('[data-p="person-intro"]')
  if (intro) {
    maskIn(q('[data-p="person-line"]'), intro)
    riseIn(q('[data-p="person-body"]'), intro, { delay: 0.4 })
  }

  q('[data-p="theme"]').forEach((theme) => {
    const t = gsap.utils.selector(theme)
    const start = 'top 80%'
    gsap.from(t('[data-p="theme-rule"]'), {
      scaleX: 0,
      duration: DURATION.cinematic,
      ease: EASE.inOutQuart,
      scrollTrigger: { trigger: theme, start },
    })
    riseIn(t('[data-p="theme-numeral"]'), theme, { x: isDesktop ? -24 : 0, y: 0, duration: DURATION.cinematic }, start)
    riseIn(t('[data-p="theme-text"]'), theme, { delay: 0.25 }, start)
    drawIn(t('[data-draw]'), theme, { delay: 0.3 }, start)

    // The outlined numeral floats on its own plane (yPercent — the reveal above owns x).
    gsap.fromTo(
      t('[data-p="theme-numeral"]'),
      { yPercent: 18 * amp },
      { yPercent: -18 * amp, ease: EASE.linear, scrollTrigger: { trigger: theme, start: 'top bottom', end: 'bottom top', scrub: 1 } },
    )
  })

  // The two statement lines slide gently against each other while the scene passes.
  if (intro) {
    q('[data-p="person-mask"]').forEach((mask, i) =>
      gsap.fromTo(
        mask,
        { xPercent: (i === 0 ? 3 : -3) * amp },
        {
          xPercent: (i === 0 ? -3 : 3) * amp,
          ease: EASE.linear,
          scrollTrigger: { trigger: intro, start: 'top bottom', end: 'bottom top', scrub: 1 },
        },
      ),
    )
  }
}
