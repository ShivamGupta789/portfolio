import type { Poem } from './types'

/**
 * Mayassar — Roman Hindi, transcribed verbatim from Shivam's design
 * (~/Desktop/WishMaster/Content/Monochrome Simple Birds Poem A4.png); approved for
 * publication on 2026-11-26. The final line wraps in the design only because of its
 * width — it is one line. The 🤍 is part of the poem and is kept. No signature (as with
 * Safar Ka Humsafar). One calm atmosphere throughout.
 */
export const mayassar: Poem = {
  id: 'mayassar',
  title: 'Mayassar',
  status: 'published',
  feeling: 'Friendship',
  lang: 'hi-Latn',
  source: 'Transcribed from Shivam’s design “Monochrome Simple Birds Poem A4.png”, approved 2026-11-26.',
  stanzas: [
    {
      atmosphere: 'understanding',
      lines: ['Kabhi fursat mile, toh apne doston ko gaur se dekhna...', 'Kuch log zindagi mein shor lekar nahi aate...', 'Bas ek sukoon chhod jaate hain.'],
    },
    {
      atmosphere: 'understanding',
      lines: ['Unka hona hi kaafi hota hai...', 'Kyunki aise dost har kisi ko mayassar nahi hote...'],
    },
    {
      atmosphere: 'understanding',
      lines: ['Aur jinhe mil jaayein, unki zindagi khud-ba-khud haseen ho jaati hai. 🤍'],
    },
  ],
}
