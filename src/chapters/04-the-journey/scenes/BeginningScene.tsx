import { useRef } from 'react'
import { useChapterTimeline } from '@/hooks/useChapterTimeline'
import { drawLine, entriesIn, figureIn, headerIn } from '../animations/journey'
import { JourneyLine } from '../components/JourneyLine'
import { Entry, SceneHeader } from '../components/SceneHeader'
import { journey } from '../journey.content'
import { COLUMN, LABEL } from './layout'

/** Scene 02 — The Beginning: education, stated plainly. */
export function BeginningScene() {
  const ref = useRef<HTMLDivElement>(null)
  const b = journey.beginning

  useChapterTimeline(ref, ({ scope, reduced }) => {
    if (reduced) return
    headerIn(scope)
    drawLine(scope)
    entriesIn(scope)
    figureIn(scope)
  })

  return (
    <div ref={ref} className="journey-tone-2 relative px-safe py-[clamp(4rem,10vh,7rem)]">
      <JourneyLine shape="rise" />
      <div className={COLUMN}>
        <SceneHeader code={b.code} name={b.name} headline={b.headline} />

        <div className="mt-16 grid max-w-4xl gap-12 md:mt-20">
          <Entry>
            <h4 data-j="text" className="text-h2 font-normal text-fg">
              {b.institution}
            </h4>
            <p data-j="text" className="mt-2 text-lead text-fg-muted">
              {b.location}
            </p>
            <p data-j="text" className="mt-5 text-lead text-fg">
              {b.degree}
            </p>
          </Entry>

          <Entry>
            <dl className="grid gap-10 sm:grid-cols-2">
              <div data-j="figure">
                <dt data-j="text" className={`${LABEL} text-fg-muted`}>
                  {b.cgpa.label}
                </dt>
                <dd className="mt-3 overflow-hidden pb-[0.06em]">
                  <span data-j="figure-text" aria-hidden className="block text-[clamp(3.5rem,2.2rem+5vw,6.5rem)] leading-none text-fg">
                    {b.cgpa.value}
                    <span className="ml-2 text-h3 text-fg-muted">/ {b.cgpa.scale}</span>
                  </span>
                  <span className="sr-only">{b.cgpa.spoken}</span>
                </dd>
              </div>
              <div data-j="figure">
                <dt data-j="text" className={`${LABEL} text-fg-muted`}>
                  {b.graduation.label}
                </dt>
                <dd className="mt-3 overflow-hidden pb-[0.06em]">
                  <time data-j="figure-text" dateTime={b.graduation.value} className="block text-[clamp(3.5rem,2.2rem+5vw,6.5rem)] leading-none text-fg">
                    {b.graduation.value}
                  </time>
                </dd>
              </div>
            </dl>
          </Entry>
        </div>
      </div>
    </div>
  )
}
