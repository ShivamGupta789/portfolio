import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { ScrollTrigger } from '@/lib/gsap'
import type { ChapterDefinition } from '@/types/chapter'
import { StoryContext } from './story-context'

interface StoryProviderProps {
  chapters: readonly ChapterDefinition[]
  children: ReactNode
}

export function StoryProvider({ chapters, children }: StoryProviderProps) {
  const first = chapters[0]
  if (!first) throw new Error('StoryProvider needs at least one chapter')

  const [activeId, setActiveId] = useState(first.id)
  const [ready, setReady] = useState(false)
  const markReady = useCallback(() => setReady(true), [])

  const triggers = useRef(new Map<string, ScrollTrigger>())

  const syncActiveChapter = useCallback(() => {
    // Ranges are 'top center' → 'bottom center' (adjacent); the last active one wins.
    let current: string | undefined
    for (const chapter of chapters) {
      if (triggers.current.get(chapter.id)?.isActive) current = chapter.id
    }
    if (current) setActiveId(current)
  }, [chapters])

  const registerChapterTrigger = useCallback((id: string, trigger: ScrollTrigger) => {
    triggers.current.set(id, trigger)
    return () => {
      if (triggers.current.get(id) === trigger) triggers.current.delete(id)
    }
  }, [])

  // Pins rebuilt on resize / motion changes shift every position: re-derive afterwards.
  useEffect(() => {
    ScrollTrigger.addEventListener('refresh', syncActiveChapter)
    return () => ScrollTrigger.removeEventListener('refresh', syncActiveChapter)
  }, [syncActiveChapter])

  const activeIndex = Math.max(
    0,
    chapters.findIndex((c) => c.id === activeId),
  )
  const activeChapter = chapters[activeIndex] ?? first

  // Fixed chrome (nav, rail) takes the active chapter's colour grade.
  useEffect(() => {
    document.documentElement.dataset.chapterTheme = activeChapter.theme
  }, [activeChapter.theme])

  // Keep the URL shareable: #the-toolkit etc. Off until the initial deep link has been honoured.
  useEffect(() => {
    if (!ready) return
    const hash = activeIndex === 0 ? '' : `#${activeChapter.id}`
    if (window.location.hash !== hash) {
      window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}${hash}`)
    }
  }, [ready, activeIndex, activeChapter.id])

  const value = useMemo(
    () => ({
      chapters,
      activeChapter,
      activeIndex,
      setActiveId,
      markReady,
      registerChapterTrigger,
      syncActiveChapter,
    }),
    [chapters, activeChapter, activeIndex, markReady, registerChapterTrigger, syncActiveChapter],
  )

  return <StoryContext.Provider value={value}>{children}</StoryContext.Provider>
}
