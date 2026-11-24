import { ArrowRight } from 'lucide-react'
import { useRef } from 'react'
import { Surface } from '@/components/layout/Surface'
import { Label } from '@/components/ui/Typography'
import { useChapterTimeline } from '@/hooks/useChapterTimeline'
import type { ChapterMeta } from '@/types/chapter'
import { animatePhilosophy } from '../animations/philosophy'
import { protagonist } from '../protagonist.content'

interface PhilosophySceneProps {
  next?: ChapterMeta
  onNext: () => void
}

/** Scene 05 — The Philosophy: on ivory, slow, with generous negative space. */
export function PhilosophyScene({ next, onNext }: PhilosophySceneProps) {
  const ref = useRef<HTMLDivElement>(null)
  const { statement, sentences, closing } = protagonist.philosophy
  useChapterTimeline(ref, (ctx) => {
    if (!ctx.reduced) animatePhilosophy(ctx)
  })

  return (
    <Surface tone="light" data-chapter-theme="ivory" className="relative bg-canvas text-fg">
      <div ref={ref} className="px-safe pt-[clamp(7rem,20vh,14rem)] pb-[clamp(5rem,14vh,10rem)]">
        <div className="mx-auto max-w-story lg:pr-20">
          <h3 data-ph="statement-drift" className="max-w-[13ch] font-display text-display font-normal">
            <span className="block overflow-hidden pr-[0.08em] pb-[0.2em] -mb-[0.12em]">
              <span data-ph="statement" className="block">
                {statement.body} <em className="text-accent">{statement.emphasis}</em>
              </span>
            </span>
          </h3>

          <div data-ph="sentences" className="mt-20 flex flex-col gap-8 md:mt-28 md:ml-[38%] md:gap-10">
            {sentences.map((sentence) => (
              <p key={sentence} data-ph="sentence" className="max-w-[30ch] font-display text-h3 leading-snug text-fg">
                {sentence}
              </p>
            ))}
          </div>

          <div data-ph="close" className="relative mt-28 pt-10 md:mt-40">
            <span data-ph="close-rule" aria-hidden className="absolute inset-x-0 top-0 h-px origin-left bg-line" />
            <div className="flex flex-col items-start gap-10 md:flex-row md:items-end md:justify-between">
              <p data-ph="close-item" className="font-label text-caption font-medium tracking-[0.42em] text-fg uppercase">
                {closing}
              </p>
              {next && (
                <button
                  type="button"
                  data-ph="close-item"
                  onClick={onNext}
                  aria-label={`${protagonist.philosophy.next}: Chapter ${next.number}, ${next.title}`}
                  className="group flex min-h-11 items-center gap-5 text-left"
                >
                  <Label tone="accent" className="tracking-[0.32em]">
                    {protagonist.philosophy.next}
                  </Label>
                  <ArrowRight
                    aria-hidden
                    className="size-5 text-accent transition-transform duration-(--duration-base) group-hover:translate-x-1 group-focus-visible:translate-x-1"
                    strokeWidth={1.25}
                  />
                  <span className="font-display text-h2 text-fg italic">{next.title}</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </Surface>
  )
}
