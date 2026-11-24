import type { ComponentType, LazyExoticComponent } from 'react'

/** Colour grades defined in src/styles/tokens.css under [data-chapter-theme]. */
export type ChapterTheme = 'noir' | 'ember' | 'steel' | 'gilded' | 'sepia' | 'ivory' | 'dawn'

/** How a chapter enters as it scrolls into view. See components/transitions. */
export type TransitionVariant = 'cut' | 'fade-through' | 'wipe' | 'curtain'

export interface ChapterMeta {
  /** Stable DOM id + URL hash, e.g. "the-toolkit". */
  id: string
  /** Display number, e.g. "02". */
  number: string
  title: string
  /** One-line placeholder logline until real content arrives. */
  logline: string
  theme: ChapterTheme
  transition: TransitionVariant
}

export interface ChapterProps {
  chapter: ChapterMeta
}

export interface ChapterDefinition extends ChapterMeta {
  component: LazyExoticComponent<ComponentType<ChapterProps>> | ComponentType<ChapterProps>
}
