import { useCallback } from 'react'
import { focusChapter } from '@/components/layout/chapter-ids'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { useScroll } from '@/hooks/useScroll'
import { useStory } from '@/hooks/useStory'
import type { ChapterProps } from '@/types/chapter'
import './protagonist.css'
import { IntroductionScene } from './scenes/IntroductionScene'
import { JourneyScene } from './scenes/JourneyScene'
import { PersonScene } from './scenes/PersonScene'
import { PhilosophyScene } from './scenes/PhilosophyScene'
import { TwoSidesScene } from './scenes/TwoSidesScene'

/** Scene 04's sticky stage is for tablet and up; phones use normal document flow. */
const STICKY_QUERY = '(min-width: 768px)'

/**
 * Chapter 01 — The Protagonist.
 * Curiosity → Discovery → Contrast → Reflection → Anticipation, in five scenes.
 * Normal document flow throughout; only Scene 04 uses a CSS-sticky stage (no GSAP pin).
 */
export default function TheProtagonist({ chapter }: ChapterProps) {
  const reduced = useReducedMotion()
  const tabletUp = useMediaQuery(STICKY_QUERY)
  const { chapters } = useStory()
  const { scrollTo } = useScroll()
  const next = chapters[chapters.findIndex((c) => c.id === chapter.id) + 1]

  const goNext = useCallback(() => {
    if (!next) return
    scrollTo(`#${CSS.escape(next.id)}`)
    focusChapter(next.id)
  }, [next, scrollTo])

  return (
    <>
      <IntroductionScene chapter={chapter} atmosphere={!reduced} />
      <PersonScene />
      <JourneyScene />
      <TwoSidesScene sticky={tabletUp && !reduced} />
      <PhilosophyScene next={next} onNext={goNext} />
    </>
  )
}
