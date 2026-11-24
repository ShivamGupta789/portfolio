import { useRef } from 'react'
import { useChapterTimeline } from '@/hooks/useChapterTimeline'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import { cn } from '@/lib/cn'
import { animateData } from '../animations/data'
import { revealEntries, revealHeader } from '../animations/shared'
import { SceneHeader } from '../components/SceneHeader'
import { ToolEntry } from '../components/ToolEntry'
import { useSpotlight } from '../components/useSpotlight'
import { toolkit } from '../toolkit.content'
import { DataField } from '../visuals/DataField'

/**
 * Scene 05 — The Data: understanding. Scattered points organise into structure as the
 * visitor scrolls. `sticky` (tablet+, full motion) keeps the field in its own column
 * while the text column scrolls past — the chapter's only sticky stage; phones and
 * reduced motion use plain document flow.
 */
export function DataScene({ sticky }: { sticky: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const spot = useSpotlight()
  const { setCurrent } = spot
  const group = toolkit.data
  const compact = !useMediaQuery('(min-width: 768px)')

  useChapterTimeline(
    ref,
    (ctx) => {
      if (ctx.reduced) return
      revealHeader(ctx.scope)
      animateData(ctx, sticky)
      return revealEntries(ctx.scope, setCurrent)
    },
    [sticky],
  )

  return (
    <div ref={ref} className="relative px-safe py-section">
      <div data-d="stage" className="mx-auto grid max-w-story gap-12 md:grid-cols-2 md:gap-16 lg:gap-24 lg:pr-20">
        <SceneHeader
          number={group.number}
          title={group.title}
          theme={group.theme}
          heading={group.heading}
          copy={group.copy}
          className={cn('md:col-start-1 md:row-start-1', sticky && 'md:pt-[12svh]')}
        />

        <div className="md:col-start-2 md:row-span-2 md:row-start-1">
          <div data-d="field" className={cn('flex items-center', sticky && 'md:sticky md:top-0 md:h-svh')}>
            <DataField lit={spot.lit} compact={compact} className="mx-auto w-full max-w-[34rem]" />
          </div>
        </div>

        <ul className={cn('md:col-start-1 md:row-start-2', sticky && 'md:flex md:flex-col md:gap-[14svh] md:pt-[10svh] md:pb-[24svh]')}>
          {group.tools.map((tool) => (
            <ToolEntry
              key={tool.id}
              tool={tool}
              spot={spot}
              nameClassName="font-display text-h1 font-light tracking-[0.02em] uppercase"
            />
          ))}
        </ul>
      </div>
    </div>
  )
}
