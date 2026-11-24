import { createElement, useRef } from 'react'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { cn } from '@/lib/cn'
import { gsap, SplitText, useGSAP } from '@/lib/gsap'
import { DURATION, EASE, STAGGER } from '@/lib/motion-tokens'

interface SplitRevealProps {
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span'
  id?: string
  className?: string
  children: string
  /** Split granularity. Lines read most "cinematic"; chars suit short titles. */
  by?: 'lines' | 'words' | 'chars'
}

/**
 * GSAP SplitText reveal, triggered once on scroll-in.
 * autoSplit re-splits after font load/resize so line breaks stay correct.
 * Screen readers get the original text (SplitText sets aria-label).
 */
export function SplitReveal({ as = 'h2', id, className, children, by = 'lines' }: SplitRevealProps) {
  const ref = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()

  useGSAP(
    () => {
      const el = ref.current
      if (!el || reduced) return
      const split = SplitText.create(el, {
        type: by === 'chars' ? 'words,chars' : by === 'words' ? 'words' : 'lines',
        mask: by === 'chars' ? 'words' : by,
        autoSplit: true,
        onSplit: (self) =>
          gsap.from(by === 'chars' ? self.chars : by === 'words' ? self.words : self.lines, {
            yPercent: 110,
            duration: DURATION.slow,
            ease: EASE.outExpo,
            stagger: by === 'chars' ? STAGGER.tight : STAGGER.base,
            scrollTrigger: { trigger: el, start: 'top 85%', once: true },
          }),
      })
      return () => split.revert()
    },
    { scope: ref, dependencies: [reduced, by, children], revertOnUpdate: true },
  )

  // oxlint-disable-next-line react/refs -- the ref object is passed through, never read during render
  return createElement(as, { ref, id, className: cn(className) }, children)
}
