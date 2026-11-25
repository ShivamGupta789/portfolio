import { useId, useLayoutEffect, useRef, useState } from 'react'
import { linePath, type LineShape } from '../visuals/line-paths'

interface JourneyLineProps {
  shape: LineShape
  /** Fade the stroke from champagne into the darker gold used on ivory (for the scene that develops). */
  toIvory?: boolean
}

/**
 * One scene's segment of the gold line (decorative). It fills the scene's full height in
 * the left gutter, aligned to the story column. Its path is rebuilt in pixels whenever
 * the rail resizes; GSAP draws it once on entry (data-j="line", pathLength="1").
 * At rest (reduced motion, or after drawing) it is simply a complete line. Butt caps:
 * a round cap would show as a dot at the start before any of the line is drawn.
 */
export function JourneyLine({ shape, toIvory }: JourneyLineProps) {
  const ref = useRef<SVGSVGElement>(null)
  const [size, setSize] = useState({ w: 0, h: 0 })
  const gradientId = `journey-fade-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

  useLayoutEffect(() => {
    const svg = ref.current
    if (!svg) return
    const measure = () => {
      const { width, height } = svg.getBoundingClientRect()
      setSize((s) => (Math.abs(s.w - width) < 0.5 && Math.abs(s.h - height) < 0.5 ? s : { w: width, h: height }))
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(svg)
    return () => observer.disconnect()
  }, [])

  const { w, h } = size
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 px-safe">
      <div className="relative mx-auto h-full max-w-story">
        <svg ref={ref} className="absolute inset-y-0 left-0 h-full w-6 overflow-visible md:w-14 lg:w-24" viewBox={`0 0 ${Math.max(w, 1)} ${Math.max(h, 1)}`} fill="none">
          {toIvory && (
            <defs>
              <linearGradient id={gradientId} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2={Math.max(h, 1)}>
                <stop offset="0.35" stopColor="var(--color-gold-400)" />
                <stop offset="0.75" stopColor="var(--color-gold-500)" />
              </linearGradient>
            </defs>
          )}
          <path
            data-j="line"
            d={linePath(shape, w, h) || 'M 0 0'}
            pathLength={1}
            stroke={toIvory ? `url(#${gradientId})` : 'var(--color-gold-400)'}
            strokeWidth="1.25"
            strokeLinecap="butt"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  )
}
