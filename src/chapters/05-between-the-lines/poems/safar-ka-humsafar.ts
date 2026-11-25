import type { Poem } from './types'

/**
 * Safar Ka Humsafar — Roman Hindi, as supplied by Shivam on 2026-11-25 (Stage 07 approval).
 * This version is the source of truth; the Devanagari PDF in ~/Desktop/WishMaster/Content
 * is NOT used (its ending differs). Lines are verbatim; see the review notes in the
 * Stage 07 report for words flagged for confirmation — none have been changed.
 *
 * Atmospheres follow the approved storyboard (the text stays one poem, in order):
 *   1 first glance · 2–3 sunlight · 4 understanding · 5 dusk · 6 dusk, brightened
 *   slightly · 7–8 dusk · 9 unfinished. No signature; the coda stays "— To be continued".
 */
export const safarKaHumsafar: Poem = {
  id: 'safar-ka-humsafar',
  title: 'Safar Ka Humsafar',
  status: 'published',
  feeling: 'Companionship',
  lang: 'hi-Latn',
  featured: true,
  source: 'Roman Hindi text pasted by Shivam in the Stage 07 approval message (2026-11-25).',
  stanzas: [
    {
      atmosphere: 'first-glance',
      lines: [
        'Jab use pehli baar dekha,',
        'Mano lamhon ne chalna chor diya,',
        'saanson ne shor kam kar liya,',
        'aur waqt, aur waqt... jaise chupchaap us pal ko kaid karne laga..',
        'Hawaon ne bina kahe itna hi kaha— shayad safar ab akela nahi raha…',
      ],
    },
    {
      atmosphere: 'sunlight',
      lines: [
        'Uski muskaan subah ki tarah thi,',
        'jo bina pooche din ko roshan kar deti..',
        'uski hasi mein ek aisi roshni thi,',
        'jo saari mushkhilon ko khatam kar deti…',
      ],
    },
    {
      atmosphere: 'sunlight',
      lines: [
        'Woh paas hoti toh dhadkanein apni hi raftaar bhool jaati…',
        'Rafale ki raftaar si daudne lagaati…',
        'Aur duniya, thodi der ke liye aur bhi zyada khoobsurat lagne lagti…',
        'aur uski chuppi ekdum se andhkar la deti….',
      ],
    },
    {
      atmosphere: 'understanding',
      lines: [
        'Woh mujhe A to Z tak pura janti hain...',
        'Woh meri hasi ke peeche ka karan bhi pehechan leti hain...',
        'Aisi dosti isse pehle meri kisi se nahi hui...',
        'Main abhi bhi sochta hu ki meri kismat itni aachi kaise hui...',
      ],
    },
    {
      atmosphere: 'dusk',
      lines: [
        'Par kahani sirf hasi se nahi banti…',
        'Hum haste, gaate, jagadte, ladte bhi the,',
        'kabhi baaton par,',
        'Kabhi chup rehne par,',
        'Kabhi main zyada bol jaata,',
        'kabhi woh kuch keh kar bhi, keh nahi paati...',
        'Har nok-jhok ke baad thodi si doori aa jati...',
        'Par phir samaj hi humein wapas kheench lati....',
      ],
    },
    {
      atmosphere: 'dusk-glow',
      lines: [
        'Usne mujhe hasna yaad dilaya, zindagi ko bojh nahi,',
        'Safar ki tarah jeena sikhaya...',
        'Kab woh meri manzil ke saath-saath,',
        'mere safar ki humsafar ban gayi, humein pata hi nahi chala...',
      ],
    },
    {
      atmosphere: 'dusk',
      lines: ['Jo milta hai, woh hamesha kharab nahi hota,', 'Aur jo chooth jaata hai, woh humesha ke liye nahi hota...'],
    },
    {
      atmosphere: 'dusk',
      lines: [
        'Kuch baatein keh di gayi,',
        'kuch baatein sun li gayi,',
        'Aur kuch— lafzon ke intezaar mein wahin reh gayi…',
        'Sahi-galat ke shor mein kai rishte bhi khamoshi se beh gaye.',
      ],
    },
    {
      atmosphere: 'unfinished',
      lines: ['Yeh kahani khatam nahi hui hain…', 'Bas yahin se ek naya safar shuru hota hai.'],
    },
  ],
  coda: '— To be continued',
}
