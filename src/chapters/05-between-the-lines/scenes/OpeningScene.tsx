import { useRef } from 'react'
import { chapterTitleId } from '@/components/layout/chapter-ids'
import { Surface } from '@/components/layout/Surface'
import { useChapterTimeline } from '@/hooks/useChapterTimeline'
import { gsap } from '@/lib/gsap'
import { DURATION, EASE } from '@/lib/motion-tokens'
import { riseIn } from '@/lib/scroll-reveal'
import type { ChapterMeta } from '@/types/chapter'
import { inkIn } from '../animations/verse'
import { SCENE, tokens } from '../atmospheres'
import { INK } from '../components/ink'
import { InkStroke } from '../components/Verse'
import { lines } from '../lines.content'

/** Opening — the ivory page from Chapter 04 continues; the title is written in, then the collection is introduced. */
export function OpeningScene({ chapter }: { chapter: ChapterMeta }) {
  const ref = useRef<HTMLDivElement>(null)
  const { epigraph, statement } = lines.opening

  useChapterTimeline(ref, ({ scope, reduced }) => {
    if (reduced) return
    const q = gsap.utils.selector(scope)
    const [title] = q('[data-o="title-block"]')
    if (title) {
      gsap
        .timeline({ scrollTrigger: { trigger: title, start: 'top 85%' }, defaults: { ease: EASE.outExpo } })
        .from(q('[data-o="label"]'), { opacity: 0, y: 12, duration: DURATION.slow }, 0)
        .from(q('[data-o="title"]'), { yPercent: 110, duration: DURATION.cinematic * 1.3 }, 0.2)
      inkIn(title, title, { delay: 0.9, duration: DURATION.cinematic * 1.6, start: 'top 85%' })
    }
    const [words] = q('[data-o="words"]')
    if (words) riseIn(q('[data-o="word"]'), words, { stagger: 0.3, duration: DURATION.cinematic }, 'top 85%')
  })

  return (
    <Surface tone="light" className="relative" style={{ ...tokens(SCENE.paper), background: SCENE.paper.core }}>
      <div ref={ref} className="relative px-safe pt-[clamp(6rem,18vh,12rem)] pb-[clamp(2rem,5vh,3rem)]">
        <div className="mx-auto max-w-story lg:pr-20">
          <div data-o="title-block">
            <h2 id={chapterTitleId(chapter.id)} className="flex flex-col">
              <span data-o="label" className="flex items-center gap-4 font-label text-caption font-medium tracking-[0.24em] uppercase">
                <span className="text-accent">Chapter {chapter.number}</span>
                <span aria-hidden className="h-px w-10 bg-accent sm:w-16" />
              </span>
              <span className="mt-8 block overflow-hidden pt-[0.06em] pb-[0.12em]">
                <span data-o="title" className="block font-display text-[clamp(3.25rem,1rem+9.5vw,9.5rem)] leading-[0.95] font-light text-fg italic">
                  {chapter.title}
                </span>
              </span>
            </h2>
            <InkStroke {...INK.flourish} className="mt-2 block h-[clamp(1.25rem,2.4vw,2.25rem)] w-[min(100%,38rem)]" width={1.4} />
          </div>

          <div data-o="words" className="mt-16 max-w-[38rem] md:mt-20 md:ml-[8%]">
            <p data-o="word" className="font-display text-h2 leading-snug font-light text-fg-muted italic">
              “{epigraph}”
            </p>
            <p data-o="word" className="mt-10 font-display text-h3 font-normal text-fg">
              {statement}
            </p>
          </div>
        </div>
      </div>
    </Surface>
  )
}
