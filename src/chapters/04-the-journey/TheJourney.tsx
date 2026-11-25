import { useNextChapter } from '@/hooks/useNextChapter'
import type { ChapterProps } from '@/types/chapter'
import './journey.css'
import { BeginningScene } from './scenes/BeginningScene'
import { ExperienceScene } from './scenes/ExperienceScene'
import { MilestonesScene } from './scenes/MilestonesScene'
import { OpeningScene } from './scenes/OpeningScene'
import { PracticeScene } from './scenes/PracticeScene'

/**
 * Chapter 04 — The Journey. A simple editorial timeline in Times New Roman: five scenes,
 * a gold line that bends differently through each, moving from sepia-dark into ivory.
 * Normal document flow; nothing is pinned. Copy and facts live in journey.content.ts.
 */
export default function TheJourney({ chapter }: ChapterProps) {
  const { next, goNext } = useNextChapter(chapter.id)

  return (
    <div className="journey">
      <OpeningScene chapter={chapter} />
      <BeginningScene />
      <ExperienceScene />
      <PracticeScene />
      <MilestonesScene next={next} onNext={goNext} />
    </div>
  )
}
