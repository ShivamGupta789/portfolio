import { useRef } from 'react'
import { Surface } from '@/components/layout/Surface'
import { Label } from '@/components/ui/Typography'
import { useChapterTimeline } from '@/hooks/useChapterTimeline'
import { cn } from '@/lib/cn'
import { animateTwoSidesStacked, animateTwoSidesSticky } from '../animations/two-sides'
import { protagonist } from '../protagonist.content'
import { InkField } from '../visuals/InkField'
import { StructureField } from '../visuals/StructureField'

interface Side {
  label: string
  heading: string
  body: string
  words: readonly string[]
}

function SideContent({ side, kind, className }: { side: Side; kind: 'developer' | 'writer'; className?: string }) {
  const item = `${kind}-item`
  return (
    <div data-t={`${kind}-content`} className={cn('relative flex flex-col gap-6', className)}>
      <Label data-t={item} tone="accent" className="tracking-[0.28em]">
        {side.label}
      </Label>
      <h4
        data-t={item}
        className={cn('font-display text-h1 font-normal text-fg', kind === 'writer' && 'italic')}
      >
        {side.heading}
      </h4>
      <p data-t={item} className="max-w-[30ch] font-sans text-lead text-fg-muted">
        {side.body}
      </p>
      <p data-t={item} className="mt-2 font-label text-caption font-medium tracking-[0.32em] text-fg uppercase">
        {side.words.join(' · ')}
      </p>
    </div>
  )
}

/** "Writing CLEAN CODE and compelling verse." — split into parts for a staggered reveal. */
function BridgeLine({ className }: { className?: string }) {
  const b = protagonist.twoSides.bridge
  return (
    <p className={cn('font-display text-h2 leading-tight', className)}>
      <span data-t="bridge-part" className="inline-block">
        {b.lead}
      </span>{' '}
      <span data-t="bridge-part" className="inline-block font-label text-[0.56em] font-medium tracking-[0.18em] uppercase">
        {b.code}
      </span>{' '}
      <span data-t="bridge-part" className="inline-block">
        {b.join}
      </span>{' '}
      <span data-t="bridge-part" className="inline-block italic">
        {b.verse}.
      </span>
    </p>
  )
}

/** Scene 04 — Two Sides of Me. `sticky`: tablet/desktop with motion; otherwise stacked flow. */
export function TwoSidesScene({ sticky }: { sticky: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const { statement, developer, writer } = protagonist.twoSides
  useChapterTimeline(
    ref,
    (ctx) => {
      if (ctx.reduced) return
      return sticky ? animateTwoSidesSticky(ctx) : animateTwoSidesStacked(ctx)
    },
    [sticky],
  )

  const heading = (
    <h3 className="mx-auto max-w-story font-display text-display font-normal text-fg lg:pr-20">
      {statement.map((line, i) => (
        <span key={line} className="block overflow-hidden pr-[0.08em] pb-[0.2em] -mb-[0.14em]">
          <span data-t="statement-line" className={cn('block', i === 1 && 'text-accent italic')}>
            {line}
          </span>
        </span>
      ))}
    </h3>
  )

  if (!sticky) {
    return (
      <div ref={ref} className="px-safe">
        <div className="pt-section pb-16">{heading}</div>
        <div className="-mx-(--spacing-gutter)">
          <div data-t="panel" data-chapter-theme="noir" className="relative overflow-hidden bg-canvas px-safe py-section text-fg">
            <StructureField className="absolute inset-0 h-full w-full opacity-70" />
            <SideContent side={developer} kind="developer" className="mx-auto max-w-story" />
          </div>
          <Surface tone="light" data-chapter-theme="ivory" className="relative overflow-hidden bg-canvas px-safe py-section text-fg">
            <InkField layout="panel" />
            <div data-t="panel" className="relative mx-auto max-w-story">
              <SideContent side={writer} kind="writer" />
              <div data-t="bridge" className="mt-24 border-t border-line pt-10">
                <BridgeLine />
              </div>
            </div>
          </Surface>
        </div>
      </div>
    )
  }

  return (
    <div ref={ref} className="px-safe">
      <div className="pt-section pb-20">{heading}</div>

      {/* Scroll track: the sticky stage holds while this scrolls past. No GSAP pin. */}
      <div data-t="track" className="relative -mx-(--spacing-gutter) h-[280svh] lg:h-[320svh]">
        <div className="sticky top-0 h-svh overflow-hidden bg-obsidian-950">
          <div data-t="frame" className="absolute inset-0">
            {/* The Developer — dark, structured. */}
            <div data-t="developer" data-chapter-theme="noir" className="absolute inset-y-0 left-0 w-1/2 bg-canvas text-fg">
              <div data-t="structure-field" className="absolute inset-0">
                <StructureField className="h-full w-full" />
              </div>
              <div className="relative flex h-full items-center pr-[6vw] pl-[max(3.5rem,7vw)]">
                <SideContent side={developer} kind="developer" />
              </div>
            </div>

            {/* The Writer — ivory, expressive. Its background floods the frame at the end. */}
            <div data-t="writer" data-chapter-theme="ivory" className="absolute inset-y-0 right-0 w-1/2 text-fg">
              <div data-t="writer-bg" className="absolute inset-0 origin-right bg-canvas" />
              <div data-t="ink-field" className="absolute inset-0">
                <InkField />
              </div>
              <div className="relative flex h-full items-center pr-[max(5rem,10vw)] pl-[6vw]">
                <SideContent side={writer} kind="writer" />
              </div>
            </div>

            <span data-t="seam" aria-hidden className="absolute inset-y-0 left-1/2 w-px origin-center bg-gold-400" />

            {/* One line across both worlds: difference blending keeps it legible on dark and light. */}
            <div data-t="bridge" className="absolute inset-x-0 bottom-[13%] px-safe text-center text-ivory-100 mix-blend-difference">
              <BridgeLine />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
