import { ATMOSPHERES, type Atmosphere } from './atmospheres'
import type { AtmosphereId, Poem, Stanza } from './poems/types'

export interface Movement {
  id: AtmosphereId
  atmosphere: Atmosphere
  /** Stanzas in this movement, with their position in the poem. */
  stanzas: { stanza: Stanza; index: number }[]
}

/** Consecutive stanzas sharing an atmosphere form one movement (poem order is never changed). */
export function movements(poem: Poem): Movement[] {
  const out: Movement[] = []
  poem.stanzas.forEach((stanza, index) => {
    const lastMovement = out[out.length - 1]
    if (lastMovement && lastMovement.id === stanza.atmosphere) lastMovement.stanzas.push({ stanza, index })
    else out.push({ id: stanza.atmosphere, atmosphere: ATMOSPHERES[stanza.atmosphere], stanzas: [{ stanza, index }] })
  })
  return out
}

/** The colour and tone a poem ends on (what the next scene arrives from). */
export function lastAbove(poem: Poem, fallback: { core: string; tone: 'light' | 'dark' }) {
  const a = movements(poem).at(-1)?.atmosphere
  return a ? { core: a.core, tone: a.tone } : fallback
}

/**
 * Where a stanza sits on wide screens: the first and last are centred (the poem opens and
 * closes on its own), and the ones between alternate left and right, like a conversation
 * across a journal spread. The text inside a block stays left-aligned. Below 1280px there
 * is not enough width for the offset to read as intentional, so it is one left column.
 */
export type Placement = 'center' | 'left' | 'right'
export function placement(index: number, count: number): Placement {
  if (index === 0 || index === count - 1) return 'center'
  return (index - 1) % 2 === 0 ? 'left' : 'right'
}
export const PLACE: Record<Placement, string> = {
  center: 'xl:mx-auto',
  left: 'xl:mr-auto xl:ml-[4%]',
  right: 'xl:mr-[4%] xl:ml-auto',
}

/** Small Roman numerals for the contents (i, ii, iii…). */
export const roman = (n: number) => ['i', 'ii', 'iii', 'iv', 'v', 'vi', 'vii', 'viii', 'ix', 'x', 'xi', 'xii'][n - 1] ?? String(n)

/** DOM id of a poem's article (the contents page jumps here). */
export const poemAnchor = (id: string) => `poem-${id}`
