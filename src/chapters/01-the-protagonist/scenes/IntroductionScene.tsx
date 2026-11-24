import { useRef } from 'react'
import { chapterTitleId } from '@/components/layout/chapter-ids'
import { useChapterTimeline } from '@/hooks/useChapterTimeline'
import type { ChapterMeta } from '@/types/chapter'
import { animateIntroduction } from '../animations/introduction'
import { protagonist } from '../protagonist.content'
import { Particles } from '../visuals/Particles'
import { Portrait } from '../visuals/Portrait'

interface IntroductionSceneProps {
  chapter: ChapterMeta
  /** Motes are skipped entirely under reduced motion. */
  atmosphere: boolean
}

/** Scene 01 — The Introduction: "A story behind the screen … So, who am I?" */
export function IntroductionScene({ chapter, atmosphere }: IntroductionSceneProps) {
  const ref = useRef<HTMLDivElement>(null)
  const { eyebrow, portraitAlt, question, name, statement } = protagonist.introduction
  useChapterTimeline(ref, (ctx) => {
    if (!ctx.reduced) animateIntroduction(ctx)
  })

  return (
    <div
      ref={ref}
      className="relative flex flex-col justify-center overflow-hidden px-safe py-section lg:min-h-[115svh] lg:flex-row lg:items-center"
    >
      {atmosphere && (
        <div data-p="motes" className="absolute inset-0">
          <Particles />
        </div>
      )}
      <div data-p="intro-copy" className="relative z-10 mx-auto w-full max-w-story lg:pr-20">
        <h2
          id={chapterTitleId(chapter.id)}
          data-p="label"
          className="flex items-center gap-4 font-label text-caption font-medium tracking-[0.18em] uppercase"
        >
          <span className="text-accent">Chapter {chapter.number}</span>
          <span aria-hidden className="h-px w-10 bg-accent sm:w-16" />
          <span className="text-fg-muted">{chapter.title}</span>
        </h2>

        <p
          data-p="eyebrow"
          className="mt-16 flex items-center gap-6 font-label text-caption font-medium tracking-[0.42em] text-fg uppercase sm:mt-20"
        >
          {eyebrow}
          <span aria-hidden className="h-px w-16 bg-gradient-to-r from-accent to-transparent sm:w-40" />
        </p>

        <h3 data-p="question" className="mt-8 font-display text-h1 font-normal text-fg-muted italic">
          {question}
        </h3>

        <p className="mt-6 font-display text-[clamp(3.5rem,1rem+8vw,10.5rem)] leading-[0.9] font-light tracking-[0.05em] text-fg uppercase">
          {name.map((word, i) => (
            <span key={word} data-p="name-mask" className="block overflow-hidden pt-[0.06em] pb-[0.02em]">
              <span data-p="name-line" className={i === 1 ? 'block pl-[0.55em] sm:pl-[0.9em]' : 'block'}>
                {word}
              </span>
            </span>
          ))}
        </p>

        <span data-p="rule" aria-hidden className="mt-10 block h-px w-24 origin-left bg-accent sm:w-32" />

        <p className="mt-10 max-w-[26ch] font-display text-h3 leading-snug text-fg">
          {statement.map((clause, i) => (
            <span
              key={clause}
              data-p="clause"
              className={i === statement.length - 1 ? 'block text-accent italic' : 'block'}
            >
              {clause}
            </span>
          ))}
        </p>
      </div>

      {/* Below lg: in normal flow under the statement. lg+: the right-hand half of the frame. */}
      <div
        data-p="portrait"
        className="relative mt-16 w-[min(100%,24rem)] self-end lg:absolute lg:right-[6%] lg:bottom-0 lg:mt-0 lg:h-[78%] lg:w-auto xl:h-[88%]"
      >
        {/* Inner wrapper: the outer element owns the entrance tween, this one the exit drift. */}
        <div data-p="portrait-drift" className="h-full w-full">
          <Portrait alt={portraitAlt} className="h-full w-full" />
        </div>
      </div>
    </div>
  )
}
