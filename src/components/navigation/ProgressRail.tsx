import { useRef } from 'react'
import { useScroll } from '@/hooks/useScroll'
import { useStory } from '@/hooks/useStory'
import { cn } from '@/lib/cn'
import { ScrollTrigger, useGSAP } from '@/lib/gsap'

/**
 * Film-timeline progress. Scroll progress is written straight to a CSS
 * variable (no React re-render per frame); only the active marker uses state.
 * Mobile: hairline across the top. Desktop: vertical rail with chapter markers.
 */
export function ProgressRail() {
  const ref = useRef<HTMLDivElement>(null)
  const { chapters, activeIndex } = useStory()
  const { scrollTo } = useScroll()

  useGSAP(
    () => {
      const el = ref.current
      if (!el) return
      ScrollTrigger.create({
        start: 0,
        end: 'max',
        onUpdate: (self) => el.style.setProperty('--progress', self.progress.toFixed(4)),
      })
    },
    { scope: ref },
  )

  return (
    // Hidden during the opening (no navigation clutter in the void); the Index menu stays available.
    <div
      ref={ref}
      className={cn(
        'chrome-rail text-fg transition-[color,opacity,visibility] duration-(--duration-slow)',
        activeIndex === 0 && 'invisible opacity-0',
      )}
    >
      {/* Mobile hairline */}
      <div aria-hidden className="fixed inset-x-0 top-0 z-(--z-nav) h-0.5 lg:hidden">
        <div className="h-full origin-left bg-accent" style={{ transform: 'scaleX(var(--progress, 0))' }} />
      </div>

      {/* Desktop rail */}
      <nav
        aria-label="Chapter progress"
        className="fixed top-1/2 right-(--spacing-gutter) z-(--z-nav) hidden -translate-y-1/2 lg:flex"
      >
        <div aria-hidden className="absolute top-0 right-[5px] bottom-0 w-px bg-line">
          <div className="h-full origin-top bg-accent" style={{ transform: 'scaleY(var(--progress, 0))' }} />
        </div>
        <ol className="relative flex flex-col gap-5">
          {chapters.map((chapter, i) => {
            const isActive = i === activeIndex
            return (
              <li key={chapter.id}>
                <button
                  type="button"
                  onClick={() => scrollTo(`#${CSS.escape(chapter.id)}`)}
                  aria-label={`Chapter ${chapter.number}: ${chapter.title}`}
                  aria-current={isActive ? 'step' : undefined}
                  className="group flex w-full items-center justify-end gap-3"
                >
                  <span
                    className={cn(
                      'font-label text-caption font-medium transition-opacity duration-(--duration-base)',
                      isActive ? 'text-accent opacity-100' : 'text-fg-muted opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100',
                    )}
                  >
                    {chapter.number}
                  </span>
                  <span
                    className={cn(
                      'block size-[11px] rounded-full border transition-colors duration-(--duration-base)',
                      isActive ? 'border-accent bg-accent' : 'border-fg-muted bg-canvas group-hover:border-fg',
                    )}
                  />
                </button>
              </li>
            )
          })}
        </ol>
      </nav>
    </div>
  )
}
