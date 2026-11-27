/**
 * Copy for Chapter 01 — The Protagonist. Edit words here, never in scene/animation code.
 * Line arrays are rendered one visual line (and one reveal) per entry.
 *
 * Accuracy rule: only facts supplied by Shivam. Structural labels (Academic /
 * Professional) are the only additions.
 */
import { opening } from '../00-opening-credits/opening.content'

export const protagonist = {
  introduction: {
    eyebrow: 'A story behind the screen',
    portraitAlt: 'Portrait of Shivam Gupta',
    question: 'So, who am I?',
    name: [opening.name.first, opening.name.last],
    statement: ['An engineer by education.', 'A creator by instinct.', 'A storyteller at heart.'],
  },

  person: {
    statement: ['Curious by nature.', 'Creative by choice.'],
    body: "I have always been drawn to the things I don't fully understand. I like asking questions, exploring possibilities, and finding meaning in the smallest details.",
    themes: [
      { number: '01', name: 'Curiosity', line: 'Finding questions worth exploring.', glyph: 'orbit' },
      { number: '02', name: 'Experimentation', line: 'Learning by building, breaking, and trying again.', glyph: 'frames' },
      { number: '03', name: 'Expression', line: 'Finding words for thoughts that are difficult to explain.', glyph: 'stroke' },
    ],
  },

  journey: {
    statement: ['Learning.', 'Experimenting.', 'Growing.'],
    /** Rendered top → bottom along the timeline. */
    milestones: [
      {
        kind: 'Professional',
        period: 'July 2024 – September 2024',
        title: 'Coding Club India',
        detail: 'Data Analytics & Web Developer Intern',
      },
      {
        kind: 'Academic',
        period: 'Expected graduation · 2027',
        title: 'Xavier Institute of Engineering',
        abbreviation: 'XIE',
        detail: 'Computer Engineering',
      },
    ],
    closing: ['Every experience adds another layer.', 'Every challenge changes the way I think.'],
  },

  twoSides: {
    statement: ['One mind.', 'Two ways of creating.'],
    developer: {
      label: '01 / The logical side',
      heading: 'The Developer.',
      body: 'I enjoy turning ideas into working systems, solving problems, and building things that serve a purpose.',
      words: ['Logic', 'Structure', 'Creation'],
    },
    writer: {
      label: '02 / The creative side',
      heading: 'The Writer.',
      body: 'I find expression in words, poetry, and the emotions that often remain unspoken.',
      words: ['Words', 'Feeling', 'Expression'],
    },
    /** The signature line — single source in the opening's content. */
    bridge: opening.statement,
  },

  philosophy: {
    statement: { body: 'There is always more to', emphasis: 'discover.' },
    sentences: [
      "I don't believe in being defined by just one thing.",
      "I'm still learning, still building, still finding new ways to express what I imagine.",
      "And perhaps that's the most interesting part of the journey.",
    ],
    closing: 'This is only one chapter.',
    next: 'Next',
  },
} as const

export type ThemeGlyphKind = (typeof protagonist.person.themes)[number]['glyph']
