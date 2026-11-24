import { useRef } from 'react'
import { Label } from '@/components/ui/Typography'
import { useChapterTimeline } from '@/hooks/useChapterTimeline'
import { cn } from '@/lib/cn'
import { animateJourney } from '../animations/journey'
import { protagonist } from '../protagonist.content'
import { Architecture } from '../visuals/Architecture'

/** Scene 03 — The Journey: an editorial vertical timeline (line left below lg, centred on desktop). */
export function JourneyScene() {
  const ref = useRef<HTMLDivElement>(null)
  const { statement, milestones, closing } = protagonist.journey
  useChapterTimeline(ref, (ctx) => {
    if (!ctx.reduced) animateJourney(ctx)
  })

  return (
    <div ref={ref} className="relative overflow-hidden px-safe py-section">
      <div data-j="arch" className="absolute inset-y-[-8%] right-0 w-full lg:w-[55%]">
        <Architecture className="h-full w-full" />
      </div>

      <div className="relative mx-auto max-w-story lg:pr-20">
        <h3 className="flex flex-wrap gap-x-[0.35em] font-display text-display font-normal text-fg">
          {statement.map((word, i) => (
            <span key={word} className="block overflow-hidden pr-[0.06em] pb-[0.2em] -mb-[0.14em]">
              <span data-j="word" className={cn('block', i === statement.length - 1 && 'text-accent italic')}>
                {word}
              </span>
            </span>
          ))}
        </h3>

        <ol data-j="timeline" className="relative mt-20 md:mt-28">
          {/* Track + drawn line: left below lg, centred on desktop. */}
          <span aria-hidden className="absolute top-0 bottom-0 left-[5px] w-px bg-line lg:left-1/2" />
          <span aria-hidden data-j="line" className="absolute top-0 bottom-0 left-[5px] w-px origin-top bg-accent lg:left-1/2" />

          {milestones.map((m, i) => {
            const side = i % 2 === 0 ? 'left' : 'right'
            return (
              <li
                key={m.title}
                data-j="milestone"
                data-side={side}
                className="relative grid py-12 pl-10 md:py-16 lg:grid-cols-2 lg:gap-24 lg:pl-0"
              >
                <span
                  aria-hidden
                  data-j="node"
                  className="absolute top-[3.6rem] left-0 size-[11px] rounded-full border border-accent bg-accent md:top-[4.6rem] lg:left-1/2 lg:-translate-x-1/2"
                />
                <div className={cn('flex flex-col gap-4', side === 'left' ? 'lg:col-start-1 lg:items-end lg:text-right' : 'lg:col-start-2')}>
                  <Label data-j="milestone-item" tone="accent" className="tracking-[0.24em]">
                    {m.kind} · {m.period}
                  </Label>
                  <h4 data-j="milestone-item" className="font-display text-h2 font-normal tracking-[0.02em] text-fg uppercase">
                    {m.title}
                    {'abbreviation' in m && <span className="text-fg-muted"> ({m.abbreviation})</span>}
                  </h4>
                  <p data-j="milestone-item" className="font-sans text-lead text-fg-muted">
                    {m.detail}
                  </p>
                </div>
              </li>
            )
          })}
        </ol>

        <p data-j="closing" className="mt-16 ml-auto max-w-[30ch] font-display text-h3 text-fg italic md:mt-24 lg:mr-[8%]">
          {closing.map((line) => (
            <span key={line} data-j="closing-line" className="block">
              {line}
            </span>
          ))}
        </p>
      </div>
    </div>
  )
}
