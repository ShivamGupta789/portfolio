import { useNextChapter } from '@/hooks/useNextChapter'
import type { ChapterProps } from '@/types/chapter'
import { SCENE } from './atmospheres'
import './lines.css'
import { poems } from './poems'
import { ContentsScene } from './scenes/ContentsScene'
import { LastLineScene } from './scenes/LastLineScene'
import { OpeningScene } from './scenes/OpeningScene'
import { PoemScene } from './scenes/PoemScene'
import type { Above } from './components/AtmosphereSection'
import { lastAbove } from './sections'

/**
 * Chapter 05 — Between the Lines. A collection of poems in one continuous, dreamlike
 * world: the ivory page sinks into twilight, the contents page lists every published
 * poem, each poem is its own environment, and the chapter ends on a blank page.
 * Each scene's colour arrives from the one above, so the whole chapter flows.
 * Normal document flow; nothing is pinned. Poems are data (./poems); copy is in lines.content.ts.
 */
export default function BetweenTheLines({ chapter }: ChapterProps) {
  const { next, goNext } = useNextChapter(chapter.id)
  // Each scene arrives from the colour the previous one ended on.
  const arrivals = poems.reduce<Above[]>((acc, poem, i) => [...acc, lastAbove(poem, acc[i]!)], [{ core: SCENE.twilight.core, tone: SCENE.twilight.tone }])

  return (
    <>
      <OpeningScene chapter={chapter} />
      <ContentsScene />
      {poems.map((poem, i) => (
        <PoemScene key={poem.id} poem={poem} from={arrivals[i]!} />
      ))}
      <LastLineScene from={arrivals[arrivals.length - 1]!} next={next} onNext={goNext} />
    </>
  )
}
