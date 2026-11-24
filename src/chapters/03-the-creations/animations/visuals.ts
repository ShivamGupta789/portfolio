import { gsap } from '@/lib/gsap'
import { DURATION, EASE } from '@/lib/motion-tokens'
import { riseIn } from '@/lib/scroll-reveal'
import { drawInto } from './shared'

/** Scene 03: the real frames resolve from blur (a nod to denoising), then the pipeline reads in. */
export function animateFrames(scope: HTMLElement) {
  const q = gsap.utils.selector(scope)
  const frames = q('[data-p="frame-img"]')
  const [first] = q('[data-p="frame"]')
  if (first)
    gsap.fromTo(
      frames,
      { filter: 'blur(18px) grayscale(1)', opacity: 0.35, scale: 1.06 },
      { filter: 'blur(0px) grayscale(0)', opacity: 1, scale: 1, duration: 1.6, stagger: 0.22, ease: EASE.outExpo, clearProps: 'filter', scrollTrigger: { trigger: first, start: 'top 80%' } },
    )
  const steps = q('[data-p="stage-step"]')
  if (steps[0]) riseIn(steps, steps[0], { stagger: 0.15 }, 'top 90%')
}

/**
 * Scene 04 (scrubbed, reversible): the line is drawn stop by stop — each segment reaches a
 * station, the station appears with its load rising above it — so the diagram is never
 * caught half-formed. It completes as the visual settles into view; then flow pulses start.
 */
export function animateMetro(scope: HTMLElement, sticky: boolean) {
  const q = gsap.utils.selector(scope)
  const [stage] = q('[data-p="stage"]')
  const [svg] = q('[data-p="visual"] svg')
  if (!stage || !svg) return
  const tl = gsap.timeline({
    scrollTrigger: sticky
      ? { trigger: stage, start: 'top 85%', end: 'top 20%', scrub: 0.6 }
      : { trigger: svg, start: 'top 90%', end: 'center 45%', scrub: 0.6 },
  })
  const segments = q('[data-m="segment"]')
  q('[data-m="stop"]').forEach((stop, i) => {
    const at = i * 0.5
    const segment = segments[i - 1]
    if (segment) {
      // Fully transparent until its draw begins, so no sliver of an undrawn hop shows.
      tl.fromTo(segment, { opacity: 0 }, { opacity: 1, duration: 0.01, ease: EASE.linear }, at - 0.35)
      drawInto(tl, segment, at - 0.35, { duration: 0.35 })
    }
    tl.fromTo(stop, { opacity: 0 }, { opacity: 1, duration: 0.12, ease: EASE.linear }, at)
    tl.fromTo(stop.querySelector('[data-m="station"]'), { scale: 0.3, transformOrigin: '50% 50%' }, { scale: 1, duration: 0.25, ease: EASE.outExpo }, at)
    tl.fromTo(stop.querySelector('[data-m="load"]'), { scaleY: 0, transformOrigin: '50% 100%' }, { scaleY: 1, duration: 0.35, ease: EASE.outExpo }, at + 0.08)
  })
  tl.fromTo(q('.creations-pulse'), { opacity: 0 }, { opacity: 1, duration: 0.2 }, q('[data-m="stop"]').length * 0.5)
}

/** Scene 05 (one run, as it arrives): URL → tokens → vector → three votes → majority verdict. */
export function animateUrl(scope: HTMLElement) {
  const q = gsap.utils.selector(scope)
  const [url] = q('[data-u="url"]')
  if (!url) return
  const tl = gsap.timeline({ scrollTrigger: { trigger: url, start: 'top 80%' }, defaults: { ease: EASE.outExpo } })
  tl.fromTo(url, { clipPath: 'inset(-20% 100% -20% 0%)' }, { clipPath: 'inset(-20% 0% -20% 0%)', duration: 1.2, ease: 'steps(40)', clearProps: 'clipPath' }, 0)
    .fromTo(q('[data-u="token"]'), { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.4, stagger: 0.07 }, 1.2)
    .fromTo(q('[data-u="weight"]'), { scaleY: 0 }, { scaleY: 1, duration: 0.6, stagger: 0.05, ease: EASE.inOutQuart }, 1.9)
    .fromTo(q('[data-u="model"]'), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.15 }, 2.5)
    .fromTo(q('[data-u="vote"]'), { opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1, duration: 0.4, stagger: 0.25 }, 3)
    .fromTo(q('[data-u="verdict"]'), { opacity: 0, scale: 1.08 }, { opacity: 1, scale: 1, duration: DURATION.slow }, 3.9)
}
