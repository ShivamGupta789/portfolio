import { useRef } from 'react'
import { useChapterTimeline } from '@/hooks/useChapterTimeline'
import { presentIn } from '../animations/finale'
import { Monogram } from '../components/Monogram'
import { nextFrame } from '../next-frame.content'

/** Scene 02 — The Present. The SG monogram draws itself; the identity line, as in the opening. */
export function PresentScene() {
  const ref = useRef<HTMLDivElement>(null)
  const s = nextFrame.present.statement

  useChapterTimeline(ref, ({ scope, reduced }) => {
    if (!reduced) presentIn(scope)
  })

  return (
    <div ref={ref} className="relative px-safe py-[clamp(4rem,10vh,7rem)]">
      <div data-n="present" className="mx-auto flex max-w-story flex-col items-center text-center lg:pr-20">
        <Monogram className="size-[clamp(5.5rem,4rem+6vw,9rem)] text-accent" />
        <h3 className="mt-12 font-display text-[clamp(2rem,1.3rem+3vw,4rem)] leading-tight font-light text-balance text-fg">
          <span data-n="word" className="inline-block">
            {s.lead}
          </span>{' '}
          <span data-n="word" className="inline-block align-[0.12em] font-label text-[0.5em] font-medium tracking-[0.18em] uppercase">
            {s.code}
          </span>{' '}
          <span data-n="word" className="inline-block">
            {s.join}
          </span>{' '}
          <span data-n="word" className="inline-block text-accent italic">
            {s.verse}.
          </span>
        </h3>
      </div>
    </div>
  )
}
