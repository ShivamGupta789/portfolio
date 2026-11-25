import { useRef } from 'react'
import { useChapterTimeline } from '@/hooks/useChapterTimeline'
import { drawLine, entriesIn, headerIn } from '../animations/journey'
import { JourneyLine } from '../components/JourneyLine'
import { Entry, SceneHeader } from '../components/SceneHeader'
import { journey } from '../journey.content'
import { COLUMN, LABEL } from './layout'

/** Scene 03 — The First Experience: the internship and its four responsibilities. */
export function ExperienceScene() {
  const ref = useRef<HTMLDivElement>(null)
  const e = journey.experience

  useChapterTimeline(ref, ({ scope, reduced }) => {
    if (reduced) return
    headerIn(scope)
    drawLine(scope)
    entriesIn(scope)
  })

  return (
    <div ref={ref} className="journey-tone-3 relative px-safe py-[clamp(4rem,10vh,7rem)]">
      <JourneyLine shape="detour" />
      <div className={COLUMN}>
        <SceneHeader code={e.code} name={e.name} headline={e.headline} />

        <Entry className="mt-16 max-w-4xl md:mt-20">
          <p data-j="text" className="text-h2 font-normal text-fg">
            {e.organisation}
          </p>
          <p data-j="text" className="mt-2 text-lead text-fg">
            {e.role}
          </p>
          <p data-j="text" className={`mt-4 ${LABEL} text-fg-muted`}>
            <time dateTime={e.period.start.dateTime}>{e.period.start.label}</time>
            {' – '}
            <time dateTime={e.period.end.dateTime}>{e.period.end.label}</time>
          </p>
        </Entry>

        <p id="journey-responsibilities" className={`mt-16 ${LABEL} text-accent`}>
          {e.responsibilitiesLabel}
        </p>
        <ul aria-labelledby="journey-responsibilities" className="mt-6 grid max-w-5xl gap-x-12 gap-y-10 md:grid-cols-2">
          {e.responsibilities.map((r, i) => (
            <Entry key={r.title} as="li">
              <div data-j="text" className="flex items-baseline gap-4">
                <span aria-hidden className="text-body text-accent tabular-nums">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h4 className="text-h3 font-normal text-fg">{r.title}</h4>
              </div>
              <p data-j="text" className="mt-3 text-lead text-fg-muted">
                {r.text}
              </p>
            </Entry>
          ))}
        </ul>
      </div>
    </div>
  )
}
