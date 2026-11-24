import { useRef, type ReactNode } from 'react'
import { useStory } from '@/hooks/useStory'
import { cn } from '@/lib/cn'
import { ScrollTrigger, useGSAP } from '@/lib/gsap'
import type { ChapterMeta } from '@/types/chapter'
import { chapterTitleId } from './chapter-ids'

interface ChapterProps {
  chapter: ChapterMeta
  children: ReactNode
  className?: string
}

/**
 * Wraps every scene: landmark semantics, colour grade, deep-link id,
 * and reports itself as "active" while it crosses the viewport centre.
 */
export function Chapter({ chapter, children, className }: ChapterProps) {
  const ref = useRef<HTMLElement>(null)
  const { registerChapterTrigger, syncActiveChapter } = useStory()

  useGSAP(
    () => {
      const trigger = ScrollTrigger.create({
        trigger: ref.current,
        start: 'top center',
        end: 'bottom center',
        onToggle: syncActiveChapter,
      })
      return registerChapterTrigger(chapter.id, trigger)
    },
    { scope: ref, dependencies: [chapter.id, registerChapterTrigger, syncActiveChapter] },
  )

  return (
    <section
      ref={ref}
      id={chapter.id}
      data-chapter-theme={chapter.theme}
      aria-labelledby={chapterTitleId(chapter.id)}
      tabIndex={-1}
      className={cn('relative isolate text-fg outline-none', className)}
    >
      {children}
    </section>
  )
}
