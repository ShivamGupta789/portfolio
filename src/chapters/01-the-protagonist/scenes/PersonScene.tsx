import { useRef } from 'react'
import { useChapterTimeline } from '@/hooks/useChapterTimeline'
import { cn } from '@/lib/cn'
import { animatePerson } from '../animations/person'
import { protagonist } from '../protagonist.content'
import { ThemeGlyph } from '../visuals/ThemeGlyph'

/** Staircase composition: each theme steps one column further right (credits, not cards). */
const stair = ['md:mr-[22%] lg:mr-[34%]', 'md:mx-[11%] lg:mx-[17%]', 'md:ml-[22%] lg:ml-[34%]'] as const

/** Scene 02 — The Person: "Curious by nature. Creative by choice." + three themes. */
export function PersonScene() {
  const ref = useRef<HTMLDivElement>(null)
  const { statement, body, themes } = protagonist.person
  useChapterTimeline(ref, (ctx) => {
    if (!ctx.reduced) animatePerson(ctx)
  })

  return (
    <div ref={ref} className="relative overflow-x-clip px-safe py-section">
      <div data-p="person-intro" className="mx-auto grid max-w-story gap-10 lg:grid-cols-12 lg:gap-12 lg:pr-20">
        <h3 className="font-display text-display font-normal text-fg lg:col-span-8">
          {statement.map((line, i) => (
            <span key={line} data-p="person-mask" className="block overflow-hidden pr-[0.08em] pb-[0.2em] -mb-[0.14em]">
              <span data-p="person-line" className={cn('block', i === 1 && 'text-accent italic')}>
                {line}
              </span>
            </span>
          ))}
        </h3>
        <p
          data-p="person-body"
          className="max-w-[34ch] font-sans text-lead text-fg-muted lg:col-span-4 lg:col-start-9 lg:self-end lg:pb-4"
        >
          {body}
        </p>
      </div>

      <ol className="mx-auto mt-24 max-w-story md:mt-32 lg:pr-20">
        {themes.map((theme, i) => (
          <li key={theme.name} data-p="theme" className={cn('relative py-10 md:py-14', stair[i])}>
            <span data-p="theme-rule" aria-hidden className="absolute inset-x-0 top-0 h-px origin-left bg-line" />
            <div className="grid grid-cols-[auto_1fr] items-start gap-x-6 gap-y-4 sm:gap-x-10">
              <span
                data-p="theme-numeral"
                aria-hidden
                className="protagonist-outline row-span-2 font-display text-[clamp(4rem,2.5rem+6vw,8.5rem)] leading-[0.8] font-light"
              >
                {theme.number}
              </span>
              <div data-p="theme-text" className="flex items-center gap-5 pt-2">
                <ThemeGlyph kind={theme.glyph} className="size-9 shrink-0 sm:size-11" />
                <h4 className="font-label text-caption font-semibold tracking-[0.32em] text-fg uppercase">
                  <span className="sr-only">{theme.number} — </span>
                  {theme.name}
                </h4>
              </div>
              <p data-p="theme-text" className="font-display text-h3 text-fg-muted italic">
                {theme.line}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}
