import { useRef } from 'react'
import { chapterTitleId } from '@/components/layout/chapter-ids'
import { useChapterTimeline } from '@/hooks/useChapterTimeline'
import { gsap } from '@/lib/gsap'
import { DURATION, EASE } from '@/lib/motion-tokens'
import { riseIn } from '@/lib/scroll-reveal'
import type { ChapterMeta } from '@/types/chapter'
import { creations, projects } from '../creations.content'

/** Scene 01 — From Ideas to Reality: the chapter title, an honest framing, and the five projects to come. */
export function OpeningScene({ chapter }: { chapter: ChapterMeta }) {
  const ref = useRef<HTMLDivElement>(null)
  const { epigraph, heading, copy, countLabel } = creations.opening

  useChapterTimeline(ref, ({ scope, reduced }) => {
    if (reduced) return
    const q = gsap.utils.selector(scope)
    const [title] = q('[data-o="title-block"]')
    if (title) {
      const tl = gsap.timeline({ scrollTrigger: { trigger: title, start: 'top 80%' }, defaults: { ease: EASE.outExpo } })
      tl.from(q('[data-o="label"]'), { opacity: 0, y: 12, duration: DURATION.slow }, 0)
        .from(q('[data-o="title"]'), { yPercent: 110, duration: DURATION.cinematic * 1.2 }, 0.2)
        .from(q('[data-o="rule"]'), { scaleX: 0, duration: DURATION.cinematic, ease: EASE.inOutQuart }, 0.7)
        .from(q('[data-o="epigraph"]'), { opacity: 0, y: 24, duration: DURATION.cinematic }, 1)
    }
    const [intro] = q('[data-o="intro-block"]')
    if (intro) riseIn(q('[data-o="intro"]'), intro, { stagger: 0.18, duration: DURATION.cinematic }, 'top 80%')
    const [markers] = q('[data-o="markers"]')
    if (markers) {
      gsap.from(q('[data-o="markers-rule"]'), { scaleX: 0, duration: DURATION.cinematic * 1.4, ease: EASE.inOutQuart, scrollTrigger: { trigger: markers, start: 'top 85%' } })
      riseIn(q('[data-o="marker"]'), markers, { stagger: 0.14, delay: 0.3 }, 'top 85%')
    }
  })

  return (
    <div ref={ref} className="relative px-safe pt-[clamp(6rem,18vh,12rem)] pb-section">
      <div className="mx-auto max-w-story lg:pr-20">
        <div data-o="title-block">
          <h2 id={chapterTitleId(chapter.id)} className="flex flex-col">
            <span data-o="label" className="flex items-center gap-4 font-label text-caption font-medium tracking-[0.24em] uppercase">
              <span className="text-accent">Chapter {chapter.number}</span>
              <span aria-hidden className="h-px w-10 bg-accent sm:w-16" />
            </span>
            <span className="mt-8 block overflow-hidden pt-[0.04em] pb-[0.06em]">
              <span data-o="title" className="block font-display text-[clamp(2.75rem,0.5rem+10vw,9.5rem)] leading-[0.9] font-light tracking-[0.04em] text-fg uppercase">
                {chapter.title}
              </span>
            </span>
          </h2>
          <span data-o="rule" aria-hidden className="mt-8 block h-px w-full max-w-3xl origin-left bg-gradient-to-r from-accent to-transparent" />
          <p data-o="epigraph" className="mt-8 max-w-[28ch] font-display text-h2 font-light text-fg-muted italic">
            {epigraph}
          </p>
        </div>

        <div data-o="intro-block" className="mt-20 grid gap-10 md:mt-28 lg:grid-cols-12">
          <h3 data-o="intro" className="font-display text-h1 font-normal text-balance text-fg lg:col-span-5">
            {heading}
          </h3>
          <div className="lg:col-span-6 lg:col-start-7">
            <p data-o="intro" className="max-w-[46ch] text-lead text-pretty text-fg-muted">
              {copy}
            </p>
            <p data-o="intro" className="mt-10 flex items-center gap-5 font-label text-caption font-medium tracking-[0.3em] text-fg uppercase">
              <span aria-hidden className="h-px w-12 shrink-0 bg-accent" />
              {countLabel}
            </p>
          </div>
        </div>

        {/* A gallery wall plan: one marker per project (decorative — the collection lists them). */}
        <div data-o="markers" aria-hidden className="relative mt-20 md:mt-28">
          <span data-o="markers-rule" className="absolute top-[0.6rem] right-0 left-0 hidden h-px origin-left bg-line md:block" />
          <ol className="grid gap-6 md:grid-cols-5 md:gap-4">
            {projects.map((p) => (
              <li key={p.id} data-o="marker" className="relative">
                <span className="relative block size-5 rounded-full border border-accent bg-canvas" />
                <p className="mt-4 font-label text-caption font-semibold tracking-[0.24em] text-accent">{p.number}</p>
                <p className="mt-1 font-display text-h3 leading-tight text-fg">{p.title}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  )
}
