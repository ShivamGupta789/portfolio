import { gsap } from '@/lib/gsap'
import { DURATION, EASE, STAGGER } from '@/lib/motion-tokens'
import type { TimelineContext } from '@/hooks/useChapterTimeline'

/** Scene 01: the character reveal. */
export function animateIntroduction({ scope, isDesktop }: TimelineContext) {
  const q = gsap.utils.selector(scope)

  // Played once as the scene arrives: eyebrow → question → name (masked) → statement.
  // One tween per line (not `stagger`) so every line's hidden start state applies immediately.
  const tl = gsap.timeline({ scrollTrigger: { trigger: scope, start: 'top 65%' }, defaults: { ease: EASE.outExpo } })
  tl.from(q('[data-p="label"]'), { opacity: 0, y: 12, duration: DURATION.slow }, 0)
    .from(q('[data-p="eyebrow"]'), { opacity: 0, letterSpacing: '0.8em', duration: DURATION.cinematic }, 0.15)
    .from(q('[data-p="question"]'), { opacity: 0, y: 28, duration: DURATION.cinematic }, 0.65)
    .from(q('[data-p="rule"]'), { scaleX: 0, duration: DURATION.cinematic, ease: EASE.inOutQuart }, 1.7)
  q('[data-p="name-line"]').forEach((line, i) =>
    tl.from(line, { yPercent: 115, duration: DURATION.cinematic }, 1.2 + i * STAGGER.loose * 1.5),
  )
  q('[data-p="clause"]').forEach((clause, i) => tl.from(clause, { opacity: 0, y: 18, duration: DURATION.slow }, 1.9 + i * 0.28))

  // The portrait emerges from the dark as it scrolls in (desktop: beside the text; mobile: below it).
  const [portrait] = q('[data-p="portrait"]')
  if (portrait) {
    gsap.fromTo(
      portrait,
      { opacity: 0, yPercent: isDesktop ? 6 : 4 },
      {
        opacity: 1,
        yPercent: 0,
        ease: EASE.linear,
        scrollTrigger: { trigger: portrait, start: 'top 95%', end: 'top 35%', scrub: 1 },
      },
    )
  }
  gsap.to(q('[data-p="motes"]'), {
    yPercent: -18,
    ease: EASE.linear,
    scrollTrigger: { trigger: scope, start: 'top bottom', end: 'bottom top', scrub: 1 },
  })

  // Exit: depth as the scene leaves. Copy lifts away fast; the portrait lifts slowly
  // and leans in from its base (bottom-anchored so its feathered edge never meets
  // the scene's clip); the two name lines part sideways.
  const amp = isDesktop ? 1 : 0.5
  const exit = { trigger: scope, start: 'top top', end: 'bottom top', scrub: 1 }
  gsap.to(q('[data-p="intro-copy"]'), { yPercent: -14 * amp, opacity: 0.35, ease: EASE.linear, scrollTrigger: exit })
  gsap.to(q('[data-p="portrait-drift"]'), {
    yPercent: -5 * amp,
    scale: 1.04,
    transformOrigin: '50% 100%',
    ease: EASE.linear,
    scrollTrigger: exit,
  })
  q('[data-p="name-mask"]').forEach((mask, i) =>
    gsap.to(mask, { xPercent: (i === 0 ? -4 : 4) * amp, ease: EASE.linear, scrollTrigger: exit }),
  )
}
