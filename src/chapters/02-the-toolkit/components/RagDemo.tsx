import { useState, type MouseEvent, type ReactNode } from 'react'
import { useScroll } from '@/hooks/useScroll'
import { cn } from '@/lib/cn'
import { toolkit } from '../toolkit.content'
import { ModelCore } from '../visuals/ModelCore'
import { VectorSpace } from '../visuals/VectorSpace'
import { ToolEntry } from './ToolEntry'
import type { Spotlight } from './useSpotlight'

const demo = toolkit.ragDemo
const rag = toolkit.intelligence.tools.find((t) => t.id === 'rag')

const sourceId = (ref: number) => `rag-source-${ref}`
const sourceFor = (ref: number) => demo.sources.find((s) => s.ref === ref)

/**
 * Scene 04's highlight — RAG in action, as a four-stage story (Retrieve → Contextualize →
 * Generate → Ground) on an illustrative customer-support question.
 *
 * Every meaningful word is real DOM text in reading order; only the vector space and the
 * model core are decorative SVG. Citation markers are links to the source list. Hovering
 * or focusing a reference lights the same reference everywhere — chunk, context line,
 * citation and source — to make the traceability visible; nothing is hover-only.
 * Animation hooks are data-r="…" (animations/rag.ts); the DOM default is the final state.
 */
export function RagDemo({ spot }: { spot: Spotlight }) {
  const [active, setActive] = useState<number | null>(null)
  const { scrollTo } = useScroll()

  /** Hover/focus props that light one reference across the demo. */
  const trace = (ref: number) => ({
    onPointerEnter: () => setActive(ref),
    onPointerLeave: () => setActive((a) => (a === ref ? null : a)),
    onFocus: () => setActive(ref),
    onBlur: () => setActive((a) => (a === ref ? null : a)),
  })

  /** Citation → its source, without touching the URL hash (the story uses it for chapters). */
  const goToSource = (ref: number) => (e: MouseEvent<HTMLAnchorElement>) => {
    const target = document.getElementById(sourceId(ref))
    if (!target) return
    e.preventDefault()
    scrollTo(target, { offset: -window.innerHeight * 0.35 })
    target.focus({ preventScroll: true })
    setActive(ref)
  }

  return (
    <section
      aria-label={`${demo.label} — ${demo.note}`}
      data-r="demo"
      className="mt-24 md:mt-32"
    >
      {/* ── Opening: the concept, then the question ── */}
      <div className="grid gap-x-16 gap-y-10 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <p data-r="intro" className="flex flex-wrap items-center gap-x-4 gap-y-2 font-label text-caption font-medium tracking-[0.24em] uppercase">
            <span className="text-accent">{demo.label}</span>
            <span aria-hidden className="h-px w-10 bg-accent" />
            <span className="text-fg-muted">Illustrative</span>
          </p>
          {rag && (
            <ul>
              <ToolEntry
                tool={rag}
                spot={spot}
                className="pb-0 md:pb-0"
                nameClassName="font-display text-[clamp(2.25rem,1.4rem+2.6vw,3.75rem)] leading-[1.02] font-normal"
              />
            </ul>
          )}
          <p data-r="intro" className="mt-6 max-w-[48ch] text-caption leading-relaxed tracking-[0.04em] text-fg-muted normal-case">
            {demo.note}
          </p>
        </div>

        <figure data-r="question" className="self-end lg:col-span-6 lg:pb-2">
          <figcaption className="font-label text-caption font-medium tracking-[0.24em] text-accent uppercase">{demo.questionLabel}</figcaption>
          <blockquote className="mt-5 border-l border-accent pl-6 font-display text-[clamp(1.5rem,1.2rem+1vw,2.125rem)] leading-[1.25] text-pretty text-fg">
            “{demo.question}”
          </blockquote>
        </figure>
      </div>

      {/* ── The four stages, joined by a fine rail ── */}
      <ol data-r="stages" className="relative mt-20 md:mt-28">
        <span aria-hidden className="absolute top-3 bottom-3 left-[0.6875rem] w-px bg-line" />
        <span aria-hidden data-r="rail" className="absolute top-3 bottom-3 left-[0.6875rem] w-px origin-top bg-accent" />

        <Stage stage={demo.stages.retrieve} wide>
          <div className="grid gap-10 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:items-center lg:gap-16">
            <VectorSpace active={active} className="mx-auto max-w-[26rem]" />
            <div>
              <p className="max-w-[52ch] text-caption leading-relaxed tracking-[0.04em] text-fg-muted">{demo.scoreNote}</p>
              <ol aria-label="Retrieved chunks, ranked by similarity" className="mt-5 grid gap-3">
                {demo.chunks.map((chunk, i) => {
                  const included = i < demo.contextSize
                  const lit = active === chunk.ref
                  return (
                    <li key={chunk.ref} data-r={included ? 'chunk' : 'chunk-excluded'} {...(included ? trace(chunk.ref) : {})}>
                      <div
                        className={cn(
                          'border px-4 py-3.5 transition-[border-color,background-color,opacity] duration-500 sm:px-5',
                          included ? 'border-line' : 'border-dashed border-line opacity-55',
                          lit && 'border-accent bg-accent/[0.06]',
                        )}
                      >
                        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                          <p className="toolkit-mono text-[0.8125rem] text-fg">
                            <span className="text-accent">[{chunk.ref}]</span> {chunk.file}
                            <span className="text-fg-muted"> · {chunk.location}</span>
                          </p>
                          <p className="flex items-center gap-3 font-label text-caption tracking-[0.16em] text-fg-muted uppercase">
                            {demo.scoreLabel}
                            <span aria-hidden className="relative h-px w-14 bg-line">
                              <span data-r="bar" className="absolute inset-y-0 left-0 origin-left bg-accent" style={{ width: `${chunk.score * 100}%` }} />
                            </span>
                            <span className="toolkit-mono text-[0.8125rem] tracking-normal text-accent">{chunk.score.toFixed(2)}</span>
                          </p>
                        </div>
                        <p className="mt-2 text-body text-fg">{chunk.text}</p>
                        <p className="mt-2 font-label text-caption tracking-[0.16em] uppercase">
                          {included ? (
                            <span className="text-accent">Selected for context</span>
                          ) : (
                            <span data-r="excluded-tag" className="text-fg-muted">
                              {demo.excludedNote}
                            </span>
                          )}
                        </p>
                      </div>
                    </li>
                  )
                })}
              </ol>
            </div>
          </div>
        </Stage>

        <Stage stage={demo.stages.contextualize}>
          <div className="border border-line">
            <p className="flex items-center justify-between border-b border-line px-4 py-3 font-label text-caption font-medium tracking-[0.24em] text-fg-muted uppercase sm:px-6">
              {demo.promptLabel}
              <span aria-hidden className="flex gap-1.5">
                {[0, 1, 2].map((i) => (
                  <span key={i} className="size-1.5 rounded-full bg-line" />
                ))}
              </span>
            </p>
            <PromptPart label="System" hook="system">
              <p>{demo.prompt.system}</p>
            </PromptPart>
            <PromptPart label="Context" hook="context">
              <ol aria-label="Context passed to the model" className="grid gap-2">
                {demo.prompt.context.map((text, i) => {
                  const ref = i + 1
                  return (
                    <li
                      key={ref}
                      data-r="context-line"
                      {...trace(ref)}
                      className={cn('-mx-2 px-2 py-1 transition-colors duration-500', active === ref && 'bg-accent/[0.08] text-fg')}
                    >
                      <span className="text-accent">[{ref}]</span> {text}
                    </li>
                  )
                })}
              </ol>
            </PromptPart>
            <PromptPart label="User" hook="user">
              <p>{demo.question}</p>
            </PromptPart>
          </div>
        </Stage>

        <Stage stage={demo.stages.generate}>
          <div className="grid gap-8 md:grid-cols-[9rem_minmax(0,1fr)] md:items-start">
            <ModelCore className="mx-auto w-28 md:w-full" />
            <div data-r="answer" className="border-l border-accent pl-6 md:pl-8">
              <p className="font-label text-caption font-medium tracking-[0.24em] text-accent uppercase">{demo.answerLabel}</p>
              <div className="mt-5 grid max-w-[60ch] gap-4 text-lead text-pretty text-fg">
                {demo.answer.map((paragraph, i) => (
                  <p key={i} data-r="answer-paragraph">
                    {paragraph.map((seg, j) => (
                      <span key={j}>
                        {seg.text}
                        {'cite' in seg && (
                          <>
                            {' '}
                            <a
                              data-r="cite"
                              href={`#${sourceId(seg.cite)}`}
                              onClick={goToSource(seg.cite)}
                              {...trace(seg.cite)}
                              aria-label={`Source ${seg.cite}: ${sourceFor(seg.cite)?.label ?? ''}`}
                              className={cn(
                                'inline-block border px-1.5 align-[0.15em] font-label text-[0.75em] leading-[1.4] font-semibold tracking-[0.06em] no-underline transition-colors duration-300',
                                active === seg.cite ? 'border-accent bg-accent text-canvas' : 'border-accent/60 text-accent hover:border-accent',
                              )}
                            >
                              {seg.cite}
                            </a>
                          </>
                        )}
                      </span>
                    ))}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </Stage>

        <Stage stage={demo.stages.ground}>
          <h6 className="font-label text-caption font-medium tracking-[0.24em] text-accent uppercase">{demo.sourcesLabel}</h6>
          <ol className="mt-5 grid gap-3">
            {demo.sources.map((source) => {
              const lit = active === source.ref
              return (
                <li
                  key={source.ref}
                  id={sourceId(source.ref)}
                  tabIndex={-1}
                  data-r="source"
                  {...trace(source.ref)}
                  className={cn(
                    'grid items-center gap-x-5 gap-y-2 border px-4 py-3.5 transition-colors duration-500 outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:px-5 md:grid-cols-[minmax(0,1fr)_4rem_minmax(0,1fr)]',
                    lit ? 'border-accent bg-accent/[0.06]' : 'border-line',
                  )}
                >
                  <p className="text-body text-fg-muted">
                    <span className="sr-only">Claim: </span>“{source.claim}”
                  </p>
                  <span aria-hidden className="relative hidden h-px bg-line md:block">
                    <span data-r="connector" className="absolute inset-0 origin-left bg-accent" />
                    <span className="absolute -top-[3px] right-0 size-[7px] rotate-45 border-t border-r border-accent" />
                  </span>
                  <p className="toolkit-mono text-[0.875rem] text-fg">
                    <span className="sr-only">Source </span>
                    <span className="text-accent">[{source.ref}]</span> {source.label}
                  </p>
                </li>
              )
            })}
          </ol>
        </Stage>
      </ol>
    </section>
  )
}

/** One stage of the story: marker on the rail, number, title and explanation, then its content. */
function Stage({ stage, wide = false, children }: { stage: { number: string; title: string; copy: string }; wide?: boolean; children: ReactNode }) {
  return (
    <li data-r="stage" className={cn('relative grid gap-x-16 gap-y-8 pb-20 pl-12 last:pb-0 md:pb-28 md:pl-16', !wide && 'lg:grid-cols-12')}>
      <span
        aria-hidden
        data-r="marker"
        className="absolute top-1 left-0 grid size-6 place-items-center rounded-full border border-accent bg-canvas font-label text-[0.625rem] font-semibold text-accent"
      >
        {Number(stage.number)}
      </span>
      <div data-r="stage-head" className={cn(wide ? 'grid gap-x-16 lg:grid-cols-12 lg:items-end' : 'lg:col-span-4')}>
        <div className={cn(wide && 'lg:col-span-4')}>
          <p className="font-label text-caption font-medium tracking-[0.24em] text-fg-muted uppercase">Stage {stage.number}</p>
          <h5 className="mt-3 font-display text-h2 font-normal text-fg">{stage.title}</h5>
        </div>
        <p className={cn('mt-4 max-w-[36ch] text-body text-fg-muted', wide && 'lg:col-span-6 lg:max-w-[52ch]')}>{stage.copy}</p>
      </div>
      <div data-r="stage-body" className={cn('min-w-0', !wide && 'lg:col-span-8')}>
        {children}
      </div>
    </li>
  )
}

/** A labelled part of the prompt (system / context / user). */
function PromptPart({ label, hook, children }: { label: string; hook: string; children: ReactNode }) {
  return (
    <div data-r="prompt-part" data-part={hook} className="grid gap-x-6 gap-y-2 border-b border-line px-4 py-5 last:border-b-0 sm:px-6 md:grid-cols-[6.5rem_minmax(0,1fr)]">
      <p className="font-label text-caption font-semibold tracking-[0.24em] text-accent uppercase">{label}</p>
      <div className="toolkit-mono text-[0.875rem] leading-relaxed text-fg-muted">{children}</div>
    </div>
  )
}
