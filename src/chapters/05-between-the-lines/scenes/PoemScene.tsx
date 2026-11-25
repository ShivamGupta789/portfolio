import { useRef } from 'react'
import { useChapterTimeline } from '@/hooks/useChapterTimeline'
import { cn } from '@/lib/cn'
import { DURATION } from '@/lib/motion-tokens'
import { riseIn } from '@/lib/scroll-reveal'
import { depthDrift, inkIn, readingThread, stanzaDrift, stanzasIn, titleIn } from '../animations/verse'
import { AtmosphereSection, type Above } from '../components/AtmosphereSection'
import { INK } from '../components/ink'
import { InkStroke, Stanza } from '../components/Verse'
import { lines } from '../lines.content'
import type { Poem } from '../poems/types'
import { movements, PLACE, placement, poemAnchor } from '../sections'

/**
 * One poem — its own world. The poem is a single <article> in its original order; behind
 * it, each run of stanzas sharing an atmosphere is a section whose mood arrives smoothly
 * from the one above. The text never changes between sections — only the light does.
 */
export function PoemScene({ poem, from }: { poem: Poem; from: Above }) {
  const ref = useRef<HTMLElement>(null)
  const runs = movements(poem)

  useChapterTimeline(ref, ({ scope, reduced }) => {
    if (reduced) return
    titleIn(scope)
    const header = scope.querySelector('[data-v="header"]')
    if (header) inkIn(header, header, { delay: 1, start: 'top 80%' })
    stanzasIn(scope)
    stanzaDrift(scope)
    depthDrift(scope)
    readingThread(scope)
    const coda = scope.querySelector('[data-v="coda"]')
    if (coda) {
      riseIn(coda.querySelectorAll('[data-v="coda-text"]'), coda, { delay: 0.6, duration: DURATION.cinematic * 1.4 }, 'top 92%')
      inkIn(coda, coda, { delay: 1.4, duration: DURATION.cinematic * 2, start: 'top 92%' })
    }
  })

  return (
    <article ref={ref} id={poemAnchor(poem.id)} tabIndex={-1} aria-labelledby={`${poemAnchor(poem.id)}-title`} lang={poem.lang} className="relative outline-none">
      {/* Reading thread (decorative): writes itself down the margin as the poem is read. */}
      <div aria-hidden className="pointer-events-none absolute inset-y-0 left-[calc(max(var(--spacing-gutter),env(safe-area-inset-left))+0.75%)] z-10 hidden w-px md:block">
        <span data-v="thread" className="lines-thread absolute inset-x-0 top-[18vh] bottom-[22vh] origin-top" />
        <span data-v="pen" className="lines-pen absolute top-[18vh] left-1/2 -ml-[3px] -mt-[3px] size-1.5 rounded-full" />
      </div>
      {runs.map((run, r) => {
        const prev = runs[r - 1]?.atmosphere
        const above = prev ? { core: prev.core, tone: prev.tone } : from
        return (
          <AtmosphereSection key={`${run.id}-${r}`} atmosphere={run.atmosphere} from={above}>
            <div className="mx-auto max-w-story lg:pr-20">
              <div>
                {r === 0 && (
                  <header data-v="header" className="mb-16 max-w-[46rem] md:mb-20 xl:mx-auto xl:text-center">
                    <p data-v="reveal" lang="en" className="font-label text-caption font-medium tracking-[0.3em] text-accent uppercase">
                      {poem.kicker ?? [poem.featured && lines.contents.featured, poem.feeling].filter(Boolean).join(' · ')}
                    </p>
                    <h3 id={`${poemAnchor(poem.id)}-title`} className="mt-6 overflow-hidden pt-[0.06em] pb-[0.14em]">
                      <span data-v="title" className="block font-display text-[clamp(2.75rem,1.4rem+5.4vw,6.25rem)] leading-[1] font-light text-balance text-fg italic">
                        {poem.title}
                      </span>
                    </h3>
                    <InkStroke {...INK.underline} className="mt-1 block h-3 w-[min(80%,20rem)] xl:mx-auto" width={1.3} />
                  </header>
                )}

                <div className="grid gap-12 md:gap-16">
                  {run.stanzas.map(({ stanza, index }) => {
                    const place = placement(index, poem.stanzas.length)
                    return (
                      <div key={index} className={cn('w-full max-w-[46rem]', PLACE[place])}>
                        <Stanza lines={stanza.lines} centered={place === 'center'} />
                      </div>
                    )
                  })}
                </div>

                {r === runs.length - 1 && poem.coda && (
                  <div data-v="coda" lang="en" className="mt-14 flex flex-col items-start gap-3 md:mt-20 xl:items-center">
                    <p data-v="coda-text" className="font-display text-h3 font-light text-fg-muted italic">
                      {poem.coda}
                    </p>
                    <InkStroke {...INK.trail} className="block h-2 w-40 opacity-70" width={1} />
                  </div>
                )}
              </div>
            </div>
          </AtmosphereSection>
        )
      })}
    </article>
  )
}
