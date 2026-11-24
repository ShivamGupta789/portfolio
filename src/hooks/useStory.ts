import { useContext } from 'react'
import { StoryContext } from '@/app/providers/story-context'

/** Story state: the chapter list and which chapter is currently on screen. */
export function useStory() {
  const ctx = useContext(StoryContext)
  if (!ctx) throw new Error('useStory must be used inside <StoryProvider>')
  return ctx
}

export function useActiveChapter() {
  return useStory().activeChapter
}
