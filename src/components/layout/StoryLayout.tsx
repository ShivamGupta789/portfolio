import { Suspense, useEffect } from 'react'
import { Navigation } from '@/components/navigation/Navigation'
import { ProgressRail } from '@/components/navigation/ProgressRail'
import { SkipIntro } from '@/components/navigation/SkipIntro'
import { SkipToContent } from '@/components/navigation/SkipToContent'
import { ChapterTransition } from '@/components/transitions/ChapterTransition'
import { useScroll } from '@/hooks/useScroll'
import { useStory } from '@/hooks/useStory'
import { ScrollTrigger } from '@/lib/gsap'
import { Chapter } from './Chapter'
import { FilmOverlay } from './FilmOverlay'
import { Stage } from './Stage'

/** Resolves once no lazy chapter is still showing its Suspense fallback (capped at 4s). */
function chaptersSettled(timeout = 4000) {
  return new Promise<void>((resolve) => {
    const started = performance.now()
    const check = () => {
      if (!document.querySelector('[data-chapter-pending]') || performance.now() - started > timeout) resolve()
      else requestAnimationFrame(check)
    }
    check()
  })
}

/** Global chrome + the ordered chapter stack, driven entirely by the registry. */
export function StoryLayout() {
  const { chapters, markReady } = useStory()
  const { scrollTo, getLenis } = useScroll()

  // Honour a deep link (#the-toolkit) once fonts have settled AND every lazy chapter has
  // replaced its placeholder (a real chapter is far taller than its one-screen fallback,
  // so scrolling earlier would land in the wrong place). Then enable URL syncing.
  useEffect(() => {
    let cancelled = false
    const id = decodeURIComponent(window.location.hash.slice(1))
    Promise.all([document.fonts.ready, chaptersSettled()]).then(() => {
      if (cancelled) return
      if (id && chapters.some((c) => c.id === id)) {
        ScrollTrigger.refresh()
        // Lenis caches the scroll limit; re-measure so the jump isn't clamped to the pre-load height.
        getLenis()?.resize()
        scrollTo(`#${CSS.escape(id)}`, { immediate: true })
      }
      markReady()
    })
    return () => {
      cancelled = true
    }
  }, [chapters, markReady, scrollTo, getLenis])

  return (
    <>
      <SkipToContent />
      <Navigation />
      <ProgressRail />
      <SkipIntro />

      <main id="story" tabIndex={-1} className="outline-none">
        {chapters.map(({ component: Scene, ...meta }) => (
          <Chapter key={meta.id} chapter={meta}>
            <ChapterTransition variant={meta.transition}>
              {/* Same-height fallback so lazy chapters don't shift layout. */}
              <Suspense fallback={<Stage aria-hidden data-chapter-pending="" />}>
                <Scene chapter={meta} />
              </Suspense>
            </ChapterTransition>
          </Chapter>
        ))}
      </main>

      <FilmOverlay />
    </>
  )
}
