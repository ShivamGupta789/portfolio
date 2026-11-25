import { useRef } from 'react'
import { useChapterTimeline } from '@/hooks/useChapterTimeline'
import { useScroll } from '@/hooks/useScroll'
import { gsap } from '@/lib/gsap'
import { DURATION, EASE } from '@/lib/motion-tokens'
import { riseIn } from '@/lib/scroll-reveal'
import { BLEND_LONG, SCENE } from '../atmospheres'
import { AtmosphereSection } from '../components/AtmosphereSection'
import { lines } from '../lines.content'
import { poems } from '../poems'
import { movements, poemAnchor, roman } from '../sections'

/**
 * Contents — the ivory sinks into twilight, and the journal's contents page lists every
 * published poem: its title, its feeling, its first line. Choosing one glides there and
 * moves focus to it (the URL hash is left to the chapters).
 */
export function ContentsScene() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollTo } = useScroll()

  useChapterTimeline(ref, ({ scope, reduced }) => {
    if (reduced) return
    const q = gsap.utils.selector(scope)
    riseIn(q('[data-c="label"]'), scope, { y: 10 }, 'top 80%')
    q('[data-c="entry"]').forEach((entry) => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: entry, start: 'top 88%' } })
      tl.from(entry.querySelectorAll('[data-c="rule"]'), { scaleX: 0, duration: DURATION.cinematic, ease: EASE.inOutQuart }, 0)
      tl.from(entry.querySelectorAll('[data-c="text"]'), { opacity: 0, y: 14, duration: DURATION.cinematic, ease: EASE.outExpo, stagger: 0.12 }, 0.2)
    })
  })

  const open = (id: string) => {
    const article = document.getElementById(poemAnchor(id))
    if (!article) return
    scrollTo(article, { offset: 0 })
    article.focus({ preventScroll: true })
  }

  return (
    <AtmosphereSection atmosphere={SCENE.twilight} from={{ core: SCENE.paper.core, tone: SCENE.paper.tone }} blend={BLEND_LONG}>
      <div ref={ref} className="mx-auto max-w-story lg:pr-20">
        <nav aria-labelledby="lines-contents" className="max-w-4xl md:ml-[8%]">
          <p id="lines-contents" data-c="label" className="font-label text-caption font-medium tracking-[0.3em] text-accent uppercase">
            {lines.contents.label}
          </p>
          <ol className="mt-10">
            {poems.map((poem, i) => (
              <li key={poem.id} data-c="entry" className="relative pt-8 pb-6">
                <span data-c="rule" aria-hidden className="absolute top-0 left-0 h-px w-full origin-left bg-line" />
                <button
                  type="button"
                  onClick={() => open(poem.id)}
                  className="lines-entry group grid w-full cursor-pointer grid-cols-[2.5rem_1fr] gap-x-4 text-left md:grid-cols-[3.5rem_1fr]"
                  style={{ ['--bleed' as string]: movements(poem)[0]?.atmosphere.accent }}
                >
                  <span data-c="text" aria-hidden className="pt-3 font-display text-h3 text-accent italic">
                    {roman(i + 1)}.
                  </span>
                  <span className="min-w-0">
                    <span data-c="text" className="block font-display text-[clamp(2.25rem,1.4rem+3.6vw,4.5rem)] leading-[1.05] font-light text-balance text-fg italic transition-colors duration-700 group-hover:text-accent">
                      {poem.title}
                    </span>
                    <span data-c="text" className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 font-label text-caption font-medium tracking-[0.24em] uppercase">
                      {poem.feeling && <span className="text-fg">{poem.feeling}</span>}
                      {poem.featured && (
                        <>
                          <span aria-hidden className="h-px w-6 bg-accent" />
                          <span className="text-accent">{lines.contents.featured}</span>
                        </>
                      )}
                    </span>
                    {poem.stanzas[0]?.lines[0] && (
                      <span data-c="text" lang={poem.lang} className="mt-4 block font-display text-lead text-fg-muted italic">
                        {poem.stanzas[0].lines[0]}
                      </span>
                    )}
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </AtmosphereSection>
  )
}
