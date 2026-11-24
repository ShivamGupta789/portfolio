import { useMediaQuery } from '@/hooks/useMediaQuery'
import { useNextChapter } from '@/hooks/useNextChapter'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import type { ChapterProps } from '@/types/chapter'
import './toolkit.css'
import { BuildersScene } from './scenes/BuildersScene'
import { ConnectionScene } from './scenes/ConnectionScene'
import { DataScene } from './scenes/DataScene'
import { IntelligenceScene } from './scenes/IntelligenceScene'
import { LanguagesScene } from './scenes/LanguagesScene'
import { OpeningScene } from './scenes/OpeningScene'

/** Sticky diagram columns are for tablet and up with full motion; phones use normal flow. */
const STICKY_QUERY = '(min-width: 768px)'

/**
 * Chapter 02 — The Toolkit.
 * Possibility → Foundation → Construction → Exploration → Understanding → Creation, in six scenes.
 * Normal document flow throughout; no pinned sections (Builders and Data use CSS-sticky
 * columns on tablet+ only).
 */
export default function TheToolkit({ chapter }: ChapterProps) {
  const reduced = useReducedMotion()
  const sticky = useMediaQuery(STICKY_QUERY) && !reduced
  const { next, goNext } = useNextChapter(chapter.id)

  return (
    <>
      <OpeningScene chapter={chapter} atmosphere={!reduced} />
      <LanguagesScene />
      <BuildersScene sticky={sticky} />
      <IntelligenceScene />
      <DataScene sticky={sticky} />
      <ConnectionScene next={next} onNext={goNext} />
    </>
  )
}
