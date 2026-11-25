/**
 * Chapter 05 — Between the Lines. Chapter copy (poems live in ./poems).
 * Every line here was approved by Shivam in the Stage 07 decisions (2026-11-25).
 */
import { protagonist } from '../01-the-protagonist/protagonist.content'

export const lines = {
  opening: {
    /** Single source: Chapter 01, "The Writer". */
    epigraph: protagonist.twoSides.writer.body,
    statement: 'Every poem here holds a different feeling.',
  },
  contents: {
    label: 'Contents',
    featured: 'Featured',
  },
  /** The Last Line: the poems end; dawn, and the way on (the journal page was removed 2026-11-26). */
  lastLine: {
    next: 'Next',
  },
} as const
