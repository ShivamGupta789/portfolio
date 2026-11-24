import { useMediaQuery } from '@/hooks/useMediaQuery'
import { useNextChapter } from '@/hooks/useNextChapter'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import type { ChapterProps } from '@/types/chapter'
import './creations.css'
import { projects } from './creations.content'
import { CollectionScene } from './scenes/CollectionScene'
import { OpeningScene } from './scenes/OpeningScene'
import { ProjectScene } from './scenes/ProjectScene'

/** Visual columns stay in view on desktop with full motion; tablets and phones use normal flow. */
const STICKY_QUERY = '(min-width: 1024px)'

/**
 * Chapter 03 — The Creations. An opening, one scene per project (driven entirely by
 * creations.content.ts — add a project there and it appears here and in the collection),
 * then the collection and the way on. Normal document flow; no pinned sections.
 */
export default function TheCreations({ chapter }: ChapterProps) {
  const reduced = useReducedMotion()
  const sticky = useMediaQuery(STICKY_QUERY) && !reduced
  const { next, goNext } = useNextChapter(chapter.id)

  return (
    <>
      <OpeningScene chapter={chapter} />
      {projects.map((project) => (
        <ProjectScene key={project.id} project={project} sticky={sticky} />
      ))}
      <CollectionScene next={next} onNext={goNext} />
    </>
  )
}
