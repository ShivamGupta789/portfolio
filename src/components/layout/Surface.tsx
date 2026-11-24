import { useRef, type HTMLAttributes } from 'react'
import { watchChromeTone } from '@/lib/chrome-tone'
import { useGSAP } from '@/lib/gsap'

interface SurfaceProps extends HTMLAttributes<HTMLDivElement> {
  /** 'light' switches the fixed top bar / progress rail to a dark-on-light palette while this sits under them. */
  tone: 'light' | 'dark'
}

/**
 * Declares the tone of a region of the page for the fixed chrome.
 * Purely declarative — set the region's own colours (e.g. data-chapter-theme) as usual.
 */
export function Surface({ tone, children, ...props }: SurfaceProps) {
  const ref = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      if (tone !== 'light' || !ref.current) return
      return watchChromeTone({ trigger: ref.current })
    },
    { scope: ref, dependencies: [tone] },
  )

  return (
    <div ref={ref} data-surface={tone} {...props}>
      {children}
    </div>
  )
}
