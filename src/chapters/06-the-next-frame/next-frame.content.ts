/**
 * Copy for Chapter 06 — The Next Frame. All wording approved by Shivam (2026-11-26).
 * The identity line is single-sourced from the opening; links come from content/site.ts.
 */
import { site } from '@/content/site'
import { opening } from '../00-opening-credits/opening.content'

export const nextFrame = {
  reflection: {
    label: 'The story so far',
    revisit: 'Revisit',
  },
  present: {
    statement: opening.statement,
  },
  invitation: {
    line: 'If something here stayed with you, let’s create the next frame together.',
    links: site.links,
    newTab: '(opens in a new tab)',
  },
  final: {
    line: 'The story doesn’t end here.',
    after: 'It’s still being written.',
    replay: 'Watch it again',
  },
} as const
