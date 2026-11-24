import { useRef } from 'react'
import { chapterTitleId } from '@/components/layout/chapter-ids'
import { Surface } from '@/components/layout/Surface'
import { useChapterTimeline } from '@/hooks/useChapterTimeline'
import type { ChapterMeta } from '@/types/chapter'
import { animateOpening } from '../animations/opening'
import { toolkit } from '../toolkit.content'
import { GeometricField } from '../visuals/GeometricField'
import { Motes } from '../visuals/Motes'

interface OpeningSceneProps {
  chapter: ChapterMeta
  /** Motes are skipped entirely under reduced motion. */
  atmosphere: boolean
}

/** Scene 01 — The Opening: possibility. "Every creator has a toolkit." */
export function OpeningScene({ chapter, atmosphere }: OpeningSceneProps) {
  const ref = useRef<HTMLDivElement>(null)
  const { theme, epigraph, heading, copy, countLabel } = toolkit.opening
  useChapterTimeline(ref, (ctx) => {
    if (!ctx.reduced) animateOpening(ctx)
  })

  return (
    <div ref={ref} className="relative">
      {/*
        Dusk band: Chapter 01 closes on ivory; this eases it into obsidian (static, so it
        also works without motion). The light half is a light Surface so the fixed top
        bar and rail stay legible over it.
      */}
      <Surface tone="light" aria-hidden className="toolkit-dusk-light h-[14svh]" />
      <div aria-hidden className="toolkit-dusk-dark h-[30svh]" />

      <div className="relative overflow-hidden px-safe pb-section">
        {atmosphere && (
          <div data-o="motes" className="absolute inset-0">
            <Motes />
          </div>
        )}

        <div className="relative mx-auto max-w-story lg:pr-20">
          <div data-o="title-block">
            <h2 id={chapterTitleId(chapter.id)} className="flex flex-col">
              <span data-o="label" className="flex items-center gap-4 font-label text-caption font-medium tracking-[0.24em] uppercase">
                <span className="text-accent">Chapter {chapter.number}</span>
                <span aria-hidden className="h-px w-10 bg-accent sm:w-16" />
              </span>
              <span className="mt-8 block overflow-hidden pt-[0.04em] pb-[0.06em]">
                <span
                  data-o="title"
                  className="block font-display text-[clamp(2.75rem,0.5rem+10vw,9.5rem)] leading-[0.9] font-light tracking-[0.04em] text-fg uppercase"
                >
                  {chapter.title}
                </span>
              </span>
            </h2>
            <span data-o="title-rule" aria-hidden className="mt-8 block h-px w-full max-w-3xl origin-left bg-gradient-to-r from-accent to-transparent" />
            <p data-o="epigraph" className="mt-8 max-w-[26ch] font-display text-h2 font-light text-fg-muted italic">
              {epigraph}
            </p>
          </div>

          <div className="mt-16 grid items-center gap-16 md:mt-20 lg:grid-cols-12 lg:gap-12">
            <div data-o="intro-block" className="lg:col-span-5">
              <p data-o="intro" className="font-label text-caption font-medium tracking-[0.24em] text-fg-muted uppercase">
                {theme}
              </p>
              <h3 data-o="intro" className="mt-6 font-display text-h1 font-normal text-balance text-fg">
                {heading}
              </h3>
              <p data-o="intro" className="mt-8 max-w-[40ch] text-lead text-pretty text-fg-muted">
                {copy}
              </p>
              <p data-o="intro" className="mt-12 flex items-center gap-5 font-label text-caption font-medium tracking-[0.3em] text-fg uppercase">
                <span data-o="count-rule" aria-hidden className="h-px w-12 shrink-0 origin-left bg-accent" />
                {countLabel}
              </p>
            </div>
            <div data-o="field" className="lg:col-span-7">
              <GeometricField className="mx-auto w-full max-w-[40rem]" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
