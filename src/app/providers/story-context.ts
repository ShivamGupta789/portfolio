import { createContext } from 'react'
import type { ChapterDefinition } from '@/types/chapter'

export interface StoryContextValue {
  chapters: readonly ChapterDefinition[]
  activeChapter: ChapterDefinition
  activeIndex: number
  setActiveId: (id: string) => void
  /**
   * Registers a chapter's viewport-centre trigger. The active chapter is derived from ALL
   * registered triggers (on toggle and after every ScrollTrigger refresh), so a transient
   * toggle during a pin rebuild can never leave a stale chapter active. Returns an unregister fn.
   */
  registerChapterTrigger: (id: string, trigger: ScrollTrigger) => () => void
  /** Re-derive the active chapter from the registered triggers. */
  syncActiveChapter: () => void
  /** Called once initial deep-link scrolling has settled; enables URL-hash syncing. */
  markReady: () => void
}

export const StoryContext = createContext<StoryContextValue | null>(null)
