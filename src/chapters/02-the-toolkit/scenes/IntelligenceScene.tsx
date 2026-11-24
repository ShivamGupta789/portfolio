import { useRef } from 'react'
import { useChapterTimeline } from '@/hooks/useChapterTimeline'
import { animateIntelligence } from '../animations/intelligence'
import { animateRag } from '../animations/rag'
import { revealEntries, revealHeader } from '../animations/shared'
import { RagDemo } from '../components/RagDemo'
import { SceneHeader } from '../components/SceneHeader'
import { ToolEntry } from '../components/ToolEntry'
import { useSpotlight } from '../components/useSpotlight'
import { toolkit } from '../toolkit.content'
import { IntelligenceNetwork } from '../visuals/IntelligenceNetwork'

/**
 * Scene 04 — The Intelligence: exploration. The AI frame holds the ML panel beside the AI
 * and ML entries; RAG is the scene's highlight — a four-stage demonstration (RagDemo).
 */
export function IntelligenceScene() {
  const ref = useRef<HTMLDivElement>(null)
  const spot = useSpotlight()
  const { setCurrent } = spot
  const group = toolkit.intelligence
  /** AI and ML are concise supporting concepts beside the ML panel; RAG gets the demonstration. */
  const supporting = group.tools.filter((t) => t.id !== 'rag')

  useChapterTimeline(ref, (ctx) => {
    if (ctx.reduced) return
    revealHeader(ctx.scope)
    animateIntelligence(ctx)
    animateRag(ctx.scope)
    return revealEntries(ctx.scope, setCurrent)
  })

  return (
    <div ref={ref} className="relative overflow-x-clip px-safe py-section">
      <div className="mx-auto max-w-story lg:pr-20">
        <SceneHeader number={group.number} title={group.title} theme={group.theme} heading={group.heading} copy={group.copy} />

        <div data-n="stage" className="mt-16 md:mt-24">
          <IntelligenceNetwork lit={spot.lit}>
            <ul>
              {supporting.map((tool) => (
                <ToolEntry
                  key={tool.id}
                  tool={tool}
                  spot={spot}
                  className="pt-6 pb-8 md:pt-8 md:pb-10"
                  nameClassName="font-display text-[clamp(1.85rem,1.2rem+1.8vw,2.75rem)] leading-[1.05] font-normal"
                />
              ))}
            </ul>
          </IntelligenceNetwork>
        </div>

        <RagDemo spot={spot} />
      </div>
    </div>
  )
}
