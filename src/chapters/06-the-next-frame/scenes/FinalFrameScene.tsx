import { RotateCcw } from 'lucide-react'
import { useRef } from 'react'
import { focusChapter } from '@/components/layout/chapter-ids'
import { useChapterTimeline } from '@/hooks/useChapterTimeline'
import { useScroll } from '@/hooks/useScroll'
import { useStory } from '@/hooks/useStory'
import { finalFrameIn } from '../animations/finale'
import { nextFrame } from '../next-frame.content'

/**
 * Scene 04 — The Next Frame. A single empty frame; dawn light fills it and its top edge
 * parts like a door left ajar. The last lines sit in the light. Then a quiet way back to
 * the beginning (the first chapter in the registry), so the story is never a dead end.
 */
export function FinalFrameScene() {
  const ref = useRef<HTMLDivElement>(null)
  const { chapters } = useStory()
  const { scrollTo } = useScroll()
  const first = chapters[0]
  const { line, after, replay } = nextFrame.final

  useChapterTimeline(ref, ({ scope, reduced }) => {
    if (!reduced) finalFrameIn(scope)
  })

  const watchAgain = () => {
    if (!first) return
    scrollTo(0)
    focusChapter(first.id)
  }

  return (
    <div ref={ref} className="relative px-safe pt-[clamp(3rem,8vh,5.5rem)] pb-[calc(clamp(5rem,14vh,9rem)+env(safe-area-inset-bottom))]">
      <div className="mx-auto flex max-w-story flex-col items-center lg:pr-20">
        <div data-n="final-frame" className="relative w-full max-w-2xl">
          <div data-core="#f1e2ca" className="relative aspect-[4/3] overflow-hidden sm:aspect-[16/10]">
            <div data-n="light" aria-hidden className="nf-light absolute -inset-[8%]" />
            <div className="relative flex h-full flex-col items-center justify-center px-6 text-center" style={{ color: '#1d1719' }}>
              <p data-n="final-line" className="font-display text-[clamp(1.85rem,1.2rem+2.6vw,3.25rem)] leading-tight font-normal text-balance">
                {line}
              </p>
              <p data-n="final-after" className="mt-4 font-display text-[clamp(1.05rem,0.95rem+0.5vw,1.35rem)] italic" style={{ color: '#5a4a3f' }}>
                {after}
              </p>
            </div>
          </div>
          {/* The frame's edges (decorative). The top edge is two halves, parted in the middle. */}
          <span aria-hidden className="pointer-events-none absolute inset-0">
            <span data-n="door" className="nf-edge absolute top-0 left-0 h-px w-[40%] origin-left" />
            <span data-n="door" className="nf-edge absolute top-0 right-0 h-px w-[40%] origin-right" />
            <span data-n="edge" className="nf-edge absolute top-0 right-0 h-full w-px origin-top" />
            <span data-n="edge" className="nf-edge absolute bottom-0 left-0 h-px w-full origin-left" />
            <span data-n="edge" className="nf-edge absolute top-0 left-0 h-full w-px origin-top" />
          </span>
        </div>

        {first && (
          <button
            type="button"
            data-n="replay"
            onClick={watchAgain}
            aria-label={`${replay}: return to Chapter ${first.number}, ${first.title}`}
            className="group mt-14 inline-flex min-h-11 items-center gap-3 font-label text-caption font-semibold tracking-[0.3em] text-fg-muted uppercase transition-colors duration-500 hover:text-accent md:mt-16"
          >
            <RotateCcw aria-hidden className="size-4 text-accent transition-transform duration-700 group-hover:-rotate-180" strokeWidth={1.5} />
            {replay}
          </button>
        )}
      </div>
    </div>
  )
}
