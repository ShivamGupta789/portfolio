import { chaarSaal } from './chaar-saal'
import { mayassar } from './mayassar'
import { safarKaHumsafar } from './safar-ka-humsafar'
import type { Poem } from './types'

/**
 * The collection, in reading order. To add a poem: create its file in this folder,
 * import it here, and add it to the list with `status: 'published'` once approved.
 *
 * Unpublished slots hold NO poem text — text only enters the codebase (and therefore
 * the shipped bundle) once Shivam approves the poem for publication.
 *   - Untitled couplet "Mat dekh ki Zindagi main kitne Pal hain…" (World Poetry Day
 *     story PNG) — awaiting approval; not to be used as the chapter's closing.
 *   - Further poems: to be supplied by Shivam.
 */
const collection: readonly Poem[] = [safarKaHumsafar, mayassar, chaarSaal]

/** Only published poems are ever rendered. */
export const poems: readonly Poem[] = collection.filter((poem) => poem.status === 'published')
