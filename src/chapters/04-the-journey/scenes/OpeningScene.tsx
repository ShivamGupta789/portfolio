import { useRef } from 'react'
import { chapterTitleId } from '@/components/layout/chapter-ids'
import { useChapterTimeline } from '@/hooks/useChapterTimeline'
import { gsap } from '@/lib/gsap'
import { DURATION, EASE } from '@/lib/motion-tokens'
import { riseIn } from '@/lib/scroll-reveal'
import type { ChapterMeta } from '@/types/chapter'
import { drawLine, entriesIn } from '../animations/journey'
import { JourneyLine } from '../components/JourneyLine'
import { Entry } from '../components/SceneHeader'
import { journey } from '../journey.content'
import { COLUMN, LABEL } from './layout'

/** Scene 01 — The Opening: the title, the line entering, and the chapter's contents. */
export function OpeningScene({ chapter }: { chapter: ChapterMeta }) {
  const ref = useRef<HTMLDivElement>(null)
  const { epigraph, statement, sheetLabel } = journey.opening

  useChapterTimeline(ref, ({ scope, reduced }) => {
    if (reduced) return
    const q = gsap.utils.selector(scope)
    const [title] = q('[data-o="title-block"]')
    if (title) {
      const tl = gsap.timeline({ scrollTrigger: { trigger: title, start: 'top 85%' }, defaults: { ease: EASE.outExpo } })
      tl.from(q('[data-o="label"]'), { opacity: 0, y: 12, duration: DURATION.slow }, 0)
        .from(q('[data-o="title"]'), { yPercent: 110, duration: DURATION.cinematic * 1.2 }, 0.2)
        .from(q('[data-o="rule"]'), { scaleX: 0, duration: DURATION.cinematic, ease: EASE.inOutQuart }, 0.7)
        .from(q('[data-o="epigraph"]'), { opacity: 0, y: 24, duration: DURATION.cinematic }, 1)
    }
    drawLine(scope, 'top 85%')
    const [statementEl] = q('[data-o="statement"]')
    if (statementEl) riseIn(statementEl, statementEl, { duration: DURATION.cinematic }, 'top 85%')
    const [contents] = q('[data-o="contents"]')
    if (contents) {
      riseIn(q('[data-o="contents-label"]'), contents, { y: 10 }, 'top 88%')
      entriesIn(contents, 'top 92%')
    }
  })

  return (
    <div ref={ref} className="journey-tone-1 relative px-safe pt-[clamp(6rem,18vh,12rem)] pb-[clamp(4rem,10vh,7rem)]">
      <JourneyLine shape="enter" />
      <div className={COLUMN}>
        <div data-o="title-block">
          <h2 id={chapterTitleId(chapter.id)} className="flex flex-col">
            <span data-o="label" className={`flex items-center gap-4 ${LABEL}`}>
              <span className="text-accent">Chapter {chapter.number}</span>
              <span aria-hidden className="h-px w-10 bg-accent sm:w-16" />
            </span>
            <span className="mt-8 block overflow-hidden pt-[0.04em] pb-[0.06em]">
              <span data-o="title" className="block text-[clamp(2.75rem,0.6rem+9vw,8.5rem)] leading-[0.95] font-normal tracking-[0.02em] text-fg uppercase">
                {chapter.title}
              </span>
            </span>
          </h2>
          <span data-o="rule" aria-hidden className="mt-8 block h-px w-full max-w-3xl origin-left bg-gradient-to-r from-accent to-transparent" />
          <p data-o="epigraph" className="mt-8 max-w-[28ch] text-h2 font-normal text-fg-muted italic">
            {epigraph}
          </p>
        </div>

        <h3 data-o="statement" className="mt-20 max-w-[18ch] text-h1 font-normal text-balance text-fg md:mt-28">
          {statement}
        </h3>

        <div data-o="contents" className="mt-16 max-w-3xl md:mt-20">
          <p id="journey-contents" data-o="contents-label" className={`${LABEL} text-fg-muted`}>
            {sheetLabel}
          </p>
          <ol aria-labelledby="journey-contents" className="mt-6">
            {journey.frames.map((frame) => (
              <Entry key={frame.code} as="li" className="pb-5">
                <p data-j="text" className="flex items-baseline gap-6">
                  <span className="w-8 shrink-0 text-body text-accent tabular-nums">{frame.code}</span>
                  <span className="text-h3 font-normal text-fg">{frame.name}</span>
                </p>
              </Entry>
            ))}
          </ol>
        </div>
      </div>
    </div>
  )
}
