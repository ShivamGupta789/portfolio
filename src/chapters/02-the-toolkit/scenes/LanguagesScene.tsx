import { useRef } from 'react'
import { useChapterTimeline } from '@/hooks/useChapterTimeline'
import { revealEntries, revealHeader } from '../animations/shared'
import { SceneHeader } from '../components/SceneHeader'
import { ToolEntry } from '../components/ToolEntry'
import { useSpotlight } from '../components/useSpotlight'
import { toolkit } from '../toolkit.content'
import { animateLanguageDemos } from '../animations/languages'
import { LanguageDemo } from '../visuals/LanguageDemo'

/** Scene 02 — The Languages: foundation. Oversized editorial type, each language shown doing what it is known for. */
export function LanguagesScene() {
  const ref = useRef<HTMLDivElement>(null)
  const spot = useSpotlight()
  const { setCurrent } = spot
  const group = toolkit.languages

  useChapterTimeline(ref, ({ scope, reduced }) => {
    if (reduced) return
    revealHeader(scope)
    animateLanguageDemos(scope)
    return revealEntries(scope, setCurrent)
  })

  return (
    <div ref={ref} className="relative overflow-x-clip px-safe py-section">
      <div aria-hidden className="toolkit-columns pointer-events-none absolute inset-y-0 right-[var(--spacing-gutter)] left-[var(--spacing-gutter)] opacity-70" />

      <div className="relative mx-auto max-w-story lg:pr-20">
        <SceneHeader number={group.number} title={group.title} theme={group.theme} heading={group.heading} copy={group.copy} />

        <ul className="mt-20 md:mt-28">
          {group.tools.map((tool, i) => (
            <ToolEntry
              key={tool.id}
              tool={tool}
              spot={spot}
              layout="row"
              index={String(i + 1).padStart(2, '0')}
              nameClassName="font-display text-[clamp(2.75rem,1rem+6.5vw,7.5rem)] leading-[0.95] font-light tracking-[0.02em] uppercase"
              figure={<LanguageDemo id={tool.id} />}
            />
          ))}
        </ul>
      </div>
    </div>
  )
}
