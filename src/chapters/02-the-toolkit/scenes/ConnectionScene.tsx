import { ArrowRight } from 'lucide-react'
import { useRef } from 'react'
import { Label } from '@/components/ui/Typography'
import { useChapterTimeline } from '@/hooks/useChapterTimeline'
import type { ChapterMeta } from '@/types/chapter'
import { animateConnection } from '../animations/connection'
import { revealHeader } from '../animations/shared'
import { SceneHeader } from '../components/SceneHeader'
import { toolkit } from '../toolkit.content'
import { ConnectedToolkit } from '../visuals/ConnectedToolkit'

interface ConnectionSceneProps {
  next?: ChapterMeta
  onNext: () => void
}

/** Scene 06 — The Connection: creation. Everything converges; the workflow; the way onward. */
export function ConnectionScene({ next, onNext }: ConnectionSceneProps) {
  const ref = useRef<HTMLDivElement>(null)
  const { theme, heading, copy, workflow, statement } = toolkit.connection
  useChapterTimeline(ref, (ctx) => {
    if (ctx.reduced) return
    revealHeader(ctx.scope)
    animateConnection(ctx)
  })

  return (
    <div ref={ref} className="relative overflow-x-clip px-safe pt-section pb-[clamp(6rem,16vh,12rem)]">
      <div className="mx-auto max-w-story lg:pr-20">
        <SceneHeader title="The Connection" theme={theme} heading={heading} copy={copy} />

        <div data-c="composition" className="mx-auto mt-16 max-w-3xl md:mt-20">
          <ConnectedToolkit className="w-full" />
        </div>

        {/* The workflow, read as an ordered list of six steps. */}
        <ol data-c="workflow" aria-label="Workflow" className="relative mt-16 grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 md:mt-20 lg:flex lg:justify-between">
          <span data-c="flow-rule" aria-hidden className="absolute inset-x-0 top-[5px] hidden h-px origin-left bg-line lg:block" />
          {workflow.map((step, i) => (
            <li key={step} data-c="step" className="relative flex flex-col gap-4 lg:items-center">
              <span aria-hidden className="relative size-[11px] rounded-full border border-accent bg-canvas" />
              <span className="flex items-baseline gap-3 font-label text-caption font-medium tracking-[0.3em] text-fg uppercase">
                <span aria-hidden className="text-accent tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                {step}
              </span>
            </li>
          ))}
        </ol>

        <div data-c="close" className="mt-28 md:mt-36">
          <p className="max-w-[22ch] font-display text-[clamp(2rem,1.2rem+3.2vw,4.25rem)] leading-[1.05] font-light tracking-[0.04em] text-fg uppercase">
            {statement.map((line, i) => (
              <span key={line} className="block overflow-hidden pr-[0.08em] pb-[0.12em] -mb-[0.08em]">
                <span data-c="statement" className={i === statement.length - 1 ? 'block text-accent' : 'block'}>
                  {line}
                </span>
              </span>
            ))}
          </p>

          {next && (
            <div data-c="next" className="mt-16 flex md:mt-24 md:justify-end">
              <button
                type="button"
                onClick={onNext}
                aria-label={`${toolkit.connection.next}: Chapter ${next.number}, ${next.title}`}
                className="group flex min-h-11 items-center gap-5 text-left"
              >
                <Label tone="accent" className="tracking-[0.32em]">
                  {toolkit.connection.next}
                </Label>
                <ArrowRight aria-hidden className="size-5 text-accent transition-transform duration-500 ease-(--ease-out-expo) group-hover:translate-x-1.5" strokeWidth={1.25} />
                <span className="font-display text-h3 font-normal tracking-[0.04em] text-fg uppercase">{next.title}</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
