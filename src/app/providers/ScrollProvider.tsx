import Lenis from 'lenis'
import { useCallback, useEffect, useMemo, useRef, type ReactNode } from 'react'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { gsap, ScrollTrigger } from '@/lib/gsap'
import { DURATION, MEDIA } from '@/lib/motion-tokens'
import { ScrollContext, type ScrollTarget, type ScrollToOptions } from './scroll-context'

/**
 * Smooth scrolling (Lenis) on desktop pointers only; native scrolling on touch
 * devices and whenever reduced motion is requested. Lenis is driven by GSAP's
 * ticker so ScrollTrigger and Lenis share one animation frame.
 */
export function ScrollProvider({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion()
  const finePointer = useMediaQuery(MEDIA.finePointer)
  const smooth = finePointer && !reduced

  const lenisRef = useRef<Lenis | null>(null)

  useEffect(() => {
    if (!smooth) return

    // lerp 0.075: a longer, softer glide per wheel step (0.1 felt abrupt); touch stays native.
    const instance = new Lenis({ autoRaf: false, lerp: 0.075, smoothWheel: true })
    instance.on('scroll', ScrollTrigger.update)
    const tick = (time: number) => instance.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    lenisRef.current = instance

    return () => {
      gsap.ticker.remove(tick)
      gsap.ticker.lagSmoothing(500, 33)
      instance.destroy()
      lenisRef.current = null
    }
  }, [smooth])

  // Deterministic refreshes: the URL hash (kept in sync by StoryProvider) decides where a
  // reload lands, instead of the browser restoring a mid-animation scroll offset.
  useEffect(() => {
    const previous = window.history.scrollRestoration
    window.history.scrollRestoration = 'manual'
    return () => {
      window.history.scrollRestoration = previous
    }
  }, [])

  // Positions go stale when lazy chapters or web fonts change the page height.
  useEffect(() => {
    let timer: number | undefined
    const refresh = () => {
      window.clearTimeout(timer)
      timer = window.setTimeout(() => ScrollTrigger.refresh(), 150)
    }
    const observer = new ResizeObserver(refresh)
    observer.observe(document.body)
    document.fonts.ready.then(refresh)
    return () => {
      observer.disconnect()
      window.clearTimeout(timer)
    }
  }, [])

  const scrollTo = useCallback(
    (target: ScrollTarget, { immediate = false, offset = 0 }: ScrollToOptions = {}) => {
      const instant = immediate || reduced
      const current = lenisRef.current
      if (current) {
        current.scrollTo(target, { immediate: instant, offset, duration: DURATION.cinematic, force: true })
        return
      }
      let top: number
      if (typeof target === 'number') {
        top = target
      } else {
        const el = typeof target === 'string' ? document.querySelector<HTMLElement>(target) : target
        if (!el) return
        top = el.getBoundingClientRect().top + window.scrollY
      }
      window.scrollTo({ top: top + offset, behavior: instant ? 'auto' : 'smooth' })
    },
    [reduced],
  )

  const lock = useCallback(() => {
    lenisRef.current?.stop()
    document.documentElement.style.overflow = 'hidden'
  }, [])

  const unlock = useCallback(() => {
    document.documentElement.style.overflow = ''
    lenisRef.current?.start()
  }, [])

  const getLenis = useCallback(() => lenisRef.current, [])

  const value = useMemo(() => ({ getLenis, scrollTo, lock, unlock }), [getLenis, scrollTo, lock, unlock])

  return <ScrollContext.Provider value={value}>{children}</ScrollContext.Provider>
}
