/**
 * Chapter 05 poem model. One file per poem in this folder; poems/index.ts lists them.
 *
 * Text rule: every line is stored exactly as Shivam supplied it — spelling, punctuation,
 * capitalisation and line breaks untouched. Only formatting artefacts of the paste
 * (trailing spaces used as line breaks) are removed. Nothing is corrected silently.
 */

/** Only `published` poems are rendered (contents and pages). */
export type PoemStatus = 'published' | 'unpublished'

/**
 * The emotional environment behind a stanza. Consecutive stanzas sharing an atmosphere
 * form one continuous section; the colour flows smoothly from one section to the next.
 */
export type AtmosphereId =
  | 'first-glance' // dreamy golden haze
  | 'sunlight' // warm, playful light
  | 'understanding' // intimate blush, closer
  | 'dusk' // dusty rose sinking toward dusk
  | 'dusk-glow' // the same dusk, brightened slightly (reconciliation)
  | 'unfinished' // quiet midnight, left open
  | 'newsprint' // a newspaper page: warm paper, ink, a red accent (playful poems)

export interface Stanza {
  /** Lines in order, verbatim. */
  lines: readonly string[]
  atmosphere: AtmosphereId
}

export interface Poem {
  id: string
  title: string
  status: PoemStatus
  /** One word for the contents page (chosen by Shivam). */
  feeling?: string
  /** BCP 47 language tag for screen readers — Roman Hindi is `hi-Latn`. */
  lang: string
  /** A small line above the title, from the poem's own design (e.g. "Breaking News · …"). */
  kicker?: string
  /** Gets the full multi-atmosphere journey and a "Featured" mark in the contents. */
  featured?: boolean
  stanzas: readonly Stanza[]
  /** A closing mark set apart from the last stanza (e.g. "— To be continued"). */
  coda?: string
  /** Optional signature — none unless Shivam approves one. */
  signature?: string
  /** Where the text came from (kept for review, never rendered). */
  source: string
}
