import { gsap } from '@/lib/gsap'
import { DURATION, EASE } from '@/lib/motion-tokens'
import { drawIn, riseIn } from '@/lib/scroll-reveal'
import type { TimelineContext } from '@/hooks/useChapterTimeline'
import { drawInto } from './shared'

/** Scene 01: the title arrives; instruments emerge from the dark; scrolling connects them. */
export function animateOpening({ scope, isDesktop }: TimelineContext) {
  const q = gsap.utils.selector(scope)
  const [titleBlock] = q('[data-o="title-block"]')
  const [field] = q('[data-o="field"]')
  const [intro] = q('[data-o="intro-block"]')

  // Title card — one tween per element at explicit offsets (no staggered from() in timelines).
  if (titleBlock) {
    const tl = gsap.timeline({ scrollTrigger: { trigger: titleBlock, start: 'top 80%' }, defaults: { ease: EASE.outExpo } })
    tl.from(q('[data-o="label"]'), { opacity: 0, y: 12, duration: DURATION.slow }, 0)
      .from(q('[data-o="title"]'), { yPercent: 110, duration: DURATION.cinematic * 1.2 }, 0.2)
      .from(q('[data-o="title-rule"]'), { scaleX: 0, duration: DURATION.cinematic, ease: EASE.inOutQuart }, 0.7)
      .from(q('[data-o="epigraph"]'), { opacity: 0, y: 24, duration: DURATION.cinematic }, 1)
  }

  if (field) {
    // Instruments emerge one by one…
    drawIn(q('[data-o="shape"]'), field, { stagger: 0.28, duration: DURATION.cinematic * 1.3 }, 'top 78%')
    gsap.from(q('[data-o="dot"]'), {
      opacity: 0,
      duration: DURATION.slow,
      stagger: 0.28,
      delay: 0.8,
      scrollTrigger: { trigger: field, start: 'top 78%' },
    })

    // …then fine lines connect them through the hub as the visitor scrolls.
    const connect = gsap.timeline({ scrollTrigger: { trigger: field, start: 'top 55%', end: 'bottom 55%', scrub: 1 } })
    drawInto(connect, q('[data-o="link"]'), 0, { stagger: 0.25 })
    connect
      .fromTo(q('[data-o="hub"]'), { scale: 0, opacity: 0, transformOrigin: '50% 50%' }, { scale: 1, opacity: 1, ease: EASE.outExpo, duration: 0.8 }, 0.9)
      .fromTo(q('[data-o="glow"]'), { opacity: 0, scale: 0.4, transformOrigin: '50% 50%' }, { opacity: 1, scale: 1, ease: EASE.linear, duration: 1.6 }, 0.4)

    // The field drifts on its own plane.
    gsap.fromTo(
      field,
      { yPercent: isDesktop ? 8 : 4 },
      { yPercent: isDesktop ? -8 : -4, ease: EASE.linear, scrollTrigger: { trigger: scope, start: 'top bottom', end: 'bottom top', scrub: 1 } },
    )
  }

  if (intro) {
    riseIn(q('[data-o="intro"]'), intro, { stagger: 0.18, duration: DURATION.cinematic }, 'top 80%')
    gsap.from(q('[data-o="count-rule"]'), {
      scaleX: 0,
      duration: DURATION.cinematic,
      ease: EASE.inOutQuart,
      delay: 0.5,
      scrollTrigger: { trigger: intro, start: 'top 80%' },
    })
  }

  gsap.to(q('[data-o="motes"]'), {
    yPercent: -16,
    ease: EASE.linear,
    scrollTrigger: { trigger: scope, start: 'top bottom', end: 'bottom top', scrub: 1 },
  })
}
