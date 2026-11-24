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

/** Global chrome + the ordered chapter stack, driven entirely by the registry. */
export function StoryLayout() {
  const { chapters, markReady } = useStory()
  const { scrollTo } = useScroll()

  // Honour a deep link (#the-toolkit) once fonts have settled, then enable URL syncing.
  useEffect(() => {
    let cancelled = false
    const id = decodeURIComponent(window.location.hash.slice(1))
    document.fonts.ready.then(() => {
      if (cancelled) return
      if (id && chapters.some((c) => c.id === id)) {
        ScrollTrigger.refresh()
        scrollTo(`#${CSS.escape(id)}`, { immediate: true })
      }
      markReady()
    })
    return () => {
      cancelled = true
    }
  }, [chapters, markReady, scrollTo])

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
              <Suspense fallback={<Stage aria-hidden />}>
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
