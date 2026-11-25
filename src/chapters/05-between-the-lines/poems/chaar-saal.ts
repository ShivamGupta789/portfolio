import type { Poem } from './types'

/**
 * Chaar saal ki ek khoobsurat si pareshaani — Roman Hindi, transcribed verbatim from
 * Shivam's "Breaking News · Engineer's Day Edition" design; approved 2026-11-26.
 * Lines that wrap in the design only because of its width are stored as one line.
 * Emojis are part of the poem and are kept exactly (including "kamayi.😜" with no space).
 * The headline's full stop is dropped from the title (flagged in the report). No
 * signature, as with the other poems. One playful newsprint atmosphere.
 */
export const chaarSaal: Poem = {
  id: 'chaar-saal',
  title: 'Chaar saal ki ek khoobsurat si pareshaani',
  status: 'published',
  feeling: 'Humour',
  kicker: 'Breaking News · Engineer’s Day Edition',
  lang: 'hi-Latn',
  source: 'Transcribed from Shivam’s “Breaking News — Engineer’s Day Edition” design, approved 2026-11-26.',
  stanzas: [
    {
      atmosphere: 'newsprint',
      lines: ['Chaar saal ki degree hai,', 'Par sukoon ek semester ka bhi nahi,', 'Assignments khatam hote nahi,', 'Aur naye deadlines rukte nahi.'],
    },
    {
      atmosphere: 'newsprint',
      lines: [
        'Kabhi code ke saath raat guzari,',
        'Kabhi attendance ke liye jaan haari,',
        'Kabhi viva mein confidence dikhaya,',
        'Aur andar se bas “Hey Bhagwaan, bacha lena” hi dohraya.',
      ],
    },
    {
      atmosphere: 'newsprint',
      lines: ['Kabhi PPT banayi, kabhi report sajayi,', 'Group project mein sabki attendance lagayi,', 'Kaam kiya kisi ek ne,', 'Aur presentation mein credit sabne kamayi.😜'],
    },
    {
      atmosphere: 'newsprint',
      lines: ['Attendance ka hisaab hua,', 'Toh chehre sabke udaas hue,', 'Kal tak jo lecture mein the hi nahi,', 'Aaj woh attendance ke aas-paas hue. 😂'],
    },
    {
      atmosphere: 'newsprint',
      lines: ['Kabhi deadline se ek din pehle,', 'Pura project yaad aaya,', 'Jo kaam chaar hafte mein hona tha,', 'Use ek raat main hi pura niptaaya.'],
    },
    {
      atmosphere: 'newsprint',
      lines: ['Degree engineering ki hai...', 'Hunar har cheez ka hai,', 'Bas engineering chhodkar.'],
    },
  ],
}
