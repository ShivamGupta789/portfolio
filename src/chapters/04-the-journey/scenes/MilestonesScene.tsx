import { ArrowRight } from 'lucide-react'
import { useRef } from 'react'
import { Surface } from '@/components/layout/Surface'
import { useChapterTimeline } from '@/hooks/useChapterTimeline'
import { riseIn } from '@/lib/scroll-reveal'
import type { ChapterMeta } from '@/types/chapter'
import { drawLine, entriesIn, headerIn } from '../animations/journey'
import { JourneyLine } from '../components/JourneyLine'
import { Entry, SceneHeader } from '../components/SceneHeader'
import { journey } from '../journey.content'
import { COLUMN, LABEL } from './layout'

/**
 * Scene 05 — The Milestones: the dark gives way to ivory (a static gradient, split so the
 * fixed chrome flips tone halfway), the two certifications follow, and the chapter ends
 * with the way on (resolved from the registry by the caller).
 */
export function MilestonesScene({ next, onNext }: { next?: ChapterMeta; onNext: () => void }) {
  const ref = useRef<HTMLDivElement>(null)
  const m = journey.milestones

  useChapterTimeline(ref, ({ scope, reduced }) => {
    if (reduced) return
    headerIn(scope)
    drawLine(scope, 'top 70%')
    entriesIn(scope)
    const end = scope.querySelector('[data-m="end"]')
    if (end) riseIn(end, end, { delay: 0.2 }, 'top 95%')
  })

  return (
    <div ref={ref} className="relative">
      <div className="journey-tone-5 px-safe pt-[clamp(4rem,10vh,7rem)] pb-10 md:pb-14">
        <div className={COLUMN}>
          <SceneHeader code={m.code} name={m.name} headline={m.headline} />
        </div>
      </div>
      <div aria-hidden className="journey-develop-dark h-[12svh]" />
      <Surface tone="light" aria-hidden className="journey-develop-light h-[12svh]" />

      <Surface tone="light" data-chapter-theme="ivory" className="bg-canvas px-safe pt-8 pb-[calc(clamp(4rem,10vh,7rem)+env(safe-area-inset-bottom))] text-fg">
        <div className={COLUMN}>
          <p id="journey-certifications" className={`${LABEL} text-accent`}>
            {m.kind}s
          </p>
          <ul aria-labelledby="journey-certifications" className="mt-6 grid max-w-5xl gap-x-12 gap-y-10 md:grid-cols-2">
            {m.certifications.map((c) => (
              <Entry key={c.name} as="li">
                <h4 data-j="text" className="text-h2 font-normal text-balance text-fg">
                  {c.name}
                </h4>
                {c.issuer && (
                  <p data-j="text" className="mt-3 text-lead text-fg-muted">
                    {c.issuer}
                  </p>
                )}
              </Entry>
            ))}
          </ul>

          {next && (
            <div data-m="end" className="mt-20 flex md:mt-28 md:justify-end">
              <button type="button" onClick={onNext} aria-label={`${m.next}: Chapter ${next.number}, ${next.title}`} className="group flex min-h-11 items-center gap-5 text-left">
                <span className={`${LABEL} text-accent`}>{m.next}</span>
                <ArrowRight aria-hidden className="size-5 text-accent transition-transform duration-500 ease-(--ease-out-expo) group-hover:translate-x-1.5" strokeWidth={1.25} />
                <span className="text-h3 font-normal tracking-[0.04em] text-fg uppercase">{next.title}</span>
              </button>
            </div>
          )}
        </div>
      </Surface>

      {/* Last in the DOM so the line paints over the scene's own bands. */}
      <JourneyLine shape="develop" toIvory />
    </div>
  )
}
