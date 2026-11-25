import { useRef } from 'react'
import { useChapterTimeline } from '@/hooks/useChapterTimeline'
import { drawLine, entriesIn, figureIn, headerIn } from '../animations/journey'
import { JourneyLine } from '../components/JourneyLine'
import { Entry, SceneHeader } from '../components/SceneHeader'
import { journey } from '../journey.content'
import { COLUMN, LABEL } from './layout'

/** Scene 04 — The Practice: one number, and where it was earned. */
export function PracticeScene() {
  const ref = useRef<HTMLDivElement>(null)
  const p = journey.practice

  useChapterTimeline(ref, ({ scope, reduced }) => {
    if (reduced) return
    headerIn(scope)
    drawLine(scope)
    figureIn(scope)
    entriesIn(scope)
  })

  return (
    <div ref={ref} className="journey-tone-4 relative px-safe py-[clamp(4rem,10vh,7rem)]">
      <JourneyLine shape="loop" />
      <div className={COLUMN}>
        <SceneHeader code={p.code} name={p.name} headline={p.headline} />

        <p data-j="figure" className="mt-16 md:mt-20">
          <span className="block overflow-hidden pb-[0.04em]">
            <span data-j="figure-text" aria-hidden className="block text-[clamp(6rem,3rem+12vw,13rem)] leading-[0.9] text-fg">
              {p.count.display}
            </span>
          </span>
          <span className="sr-only">{p.count.spoken} </span>
          <span className={`mt-4 block ${LABEL} text-fg-muted`}>{p.countLabel}</span>
        </p>

        <Entry className="mt-14 max-w-4xl">
          <p id="journey-platforms" data-j="text" className={`${LABEL} text-accent`}>
            {p.platformsLabel}
          </p>
          <ul data-j="text" aria-labelledby="journey-platforms" className="mt-4 flex flex-wrap gap-x-8 gap-y-2">
            {p.platforms.map((name) => (
              <li key={name} className="text-h3 font-normal text-fg">
                {name}
              </li>
            ))}
          </ul>
        </Entry>
      </div>
    </div>
  )
}
