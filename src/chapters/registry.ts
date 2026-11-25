import { lazy } from 'react'
import type { ChapterDefinition } from '@/types/chapter'
// The opening is the first paint, so it is bundled eagerly; later chapters stay lazy.
import OpeningCredits from './00-opening-credits/OpeningCredits'

/*
 * The single source of truth for the story's running order.
 * Navigation, the progress rail, theming and transitions all read from here —
 * adding or reordering a chapter never touches navigation code.
 *
 * Built scenes live in their own folder (chapters/00-opening-credits/…);
 * the rest are placeholders until their stage.
 */
const Placeholder = lazy(() => import('./_placeholder/PlaceholderChapter'))
const TheProtagonist = lazy(() => import('./01-the-protagonist/TheProtagonist'))
const TheToolkit = lazy(() => import('./02-the-toolkit/TheToolkit'))
const TheCreations = lazy(() => import('./03-the-creations/TheCreations'))
const TheJourney = lazy(() => import('./04-the-journey/TheJourney'))
const BetweenTheLines = lazy(() => import('./05-between-the-lines/BetweenTheLines'))

export const chapters: readonly ChapterDefinition[] = [
  {
    id: 'opening-credits',
    number: '00',
    title: 'The Opening Credits',
    logline: 'The lights dim. The story begins.',
    theme: 'noir',
    transition: 'cut',
    component: OpeningCredits,
  },
  {
    id: 'the-protagonist',
    number: '01',
    title: 'The Protagonist',
    logline: 'Who is behind the screen.',
    theme: 'ember',
    // The opening's final scene fades into this chapter's grade, so a cut is seamless.
    transition: 'cut',
    component: TheProtagonist,
  },
  {
    id: 'the-toolkit',
    number: '02',
    title: 'The Toolkit',
    logline: 'The instruments of the craft.',
    theme: 'steel',
    // Chapter 01 ends on ivory; the Toolkit opens with its own ivory → obsidian dusk band, so a cut is seamless.
    transition: 'cut',
    component: TheToolkit,
  },
  {
    id: 'the-creations',
    number: '03',
    title: 'The Creations',
    logline: 'Work, shown frame by frame.',
    theme: 'gilded',
    transition: 'curtain',
    component: TheCreations,
  },
  {
    id: 'the-journey',
    number: '04',
    title: 'The Journey',
    logline: 'The road that led here.',
    theme: 'sepia',
    transition: 'fade-through',
    component: TheJourney,
  },
  {
    id: 'between-the-lines',
    number: '05',
    title: 'Between the Lines',
    logline: 'What the résumé leaves out.',
    // Mostly twilight and midnight: a dark grade keeps the fixed chrome light by default;
    // its own ivory / sunlit sections flip it with <Surface tone="light">.
    theme: 'noir',
    // Chapter 04 ends on ivory and this chapter opens on the same ivory page, so a cut is seamless.
    transition: 'cut',
    component: BetweenTheLines,
  },
  {
    id: 'the-next-frame',
    number: '06',
    title: 'The Next Frame',
    logline: 'Where the story goes next.',
    theme: 'dawn',
    transition: 'curtain',
    component: Placeholder,
  },
]
