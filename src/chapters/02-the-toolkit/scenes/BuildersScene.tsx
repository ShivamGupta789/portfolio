import { useRef } from 'react'
import { useChapterTimeline } from '@/hooks/useChapterTimeline'
import { riseIn } from '@/lib/scroll-reveal'
import { cn } from '@/lib/cn'
import { animateBuilders } from '../animations/builders'
import { revealEntries, revealHeader } from '../animations/shared'
import { SceneHeader } from '../components/SceneHeader'
import { ToolEntry } from '../components/ToolEntry'
import { useSpotlight } from '../components/useSpotlight'
import { toolkit } from '../toolkit.content'
import { ModularSystem } from '../visuals/ModularSystem'

/**
 * Scene 03 — The Builders: construction. One illustrative request travels through the
 * stack beside the four builders. `sticky` (tablet+, full motion) keeps the diagram in view in its
 * own column — a sticky column in normal flow, not a pinned section.
 */
export function BuildersScene({ sticky }: { sticky: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const spot = useSpotlight()
  const { setCurrent } = spot
  const group = toolkit.builders

  useChapterTimeline(
    ref,
    (ctx) => {
      if (ctx.reduced) return
      revealHeader(ctx.scope)
      animateBuilders(ctx, sticky)
      const [caption] = ctx.scope.querySelectorAll('[data-b="caption"]')
      if (caption) riseIn(caption, caption, {}, 'top 92%')
      return revealEntries(ctx.scope, setCurrent)
    },
    [sticky],
  )

  return (
    <div ref={ref} className="relative px-safe py-section">
      <div className="mx-auto max-w-story lg:pr-20">
        <SceneHeader number={group.number} title={group.title} theme={group.theme} heading={group.heading} copy={group.copy} />

        <div data-b="stage" className="mt-16 grid gap-12 md:mt-24 md:grid-cols-2 md:gap-16 lg:gap-24">
          <div className="md:col-start-2 md:row-start-1">
            <div className={cn('flex items-center', sticky && 'md:sticky md:top-[calc(var(--chrome-height)+2rem)] md:min-h-[calc(100svh-var(--chrome-height)-4rem)]')}>
              <div data-b="diagram" className="mx-auto w-full max-w-[28rem] lg:max-w-[32rem]">
                <ModularSystem lit={spot.lit} className="w-full" />
              </div>
            </div>
          </div>

          <div className="md:col-start-1 md:row-start-1">
            <ul className={cn(sticky && 'md:flex md:flex-col md:gap-[10svh] md:py-[8svh]')}>
              {group.tools.map((tool) => (
                <ToolEntry
                  key={tool.id}
                  tool={tool}
                  spot={spot}
                  role={group.roles[tool.id]}
                  nameClassName="font-display text-h1 font-light tracking-[0.02em] uppercase"
                />
              ))}
            </ul>
            <p data-b="caption" className="mt-10 max-w-[44ch] font-label text-caption font-medium tracking-[0.16em] text-fg-muted uppercase">
              {group.caption}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
