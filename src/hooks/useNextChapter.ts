import { useCallback } from 'react'
import { focusChapter } from '@/components/layout/chapter-ids'
import { useScroll } from './useScroll'
import { useStory } from './useStory'

/**
 * The chapter after `chapterId` in the registry, plus an action that scrolls to it
 * and moves keyboard / screen-reader focus there. Never hardcodes the destination.
 */
export function useNextChapter(chapterId: string) {
  const { chapters } = useStory()
  const { scrollTo } = useScroll()
  const index = chapters.findIndex((c) => c.id === chapterId)
  const next = index >= 0 ? chapters[index + 1] : undefined

  const goNext = useCallback(() => {
    if (!next) return
    scrollTo(`#${CSS.escape(next.id)}`)
    focusChapter(next.id)
  }, [next, scrollTo])

  return { next, goNext }
}
