import { ArrowRight } from 'lucide-react'
import { useRef } from 'react'
import { useChapterTimeline } from '@/hooks/useChapterTimeline'
import { gsap } from '@/lib/gsap'
import { riseIn } from '@/lib/scroll-reveal'
import type { ChapterMeta } from '@/types/chapter'
import { SCENE } from '../atmospheres'
import { AtmosphereSection, type Above } from '../components/AtmosphereSection'
import { lines } from '../lines.content'

interface LastLineSceneProps {
  from: Above
  next?: ChapterMeta
  onNext: () => void
}

/**
 * The Last Line. After the last poem the colour lifts into dawn, and only the way on
 * remains: the next chapter, from the registry.
 */
export function LastLineScene({ from, next, onNext }: LastLineSceneProps) {
  const ref = useRef<HTMLDivElement>(null)

  useChapterTimeline(ref, ({ scope, reduced }) => {
    if (reduced) return
    const q = gsap.utils.selector(scope)
    const [end] = q('[data-l="end"]')
    if (end) riseIn(end, end, { delay: 0.3 }, 'top 95%')
  })

  return (
    <AtmosphereSection atmosphere={SCENE.dawn} from={from} className="pb-[env(safe-area-inset-bottom)]">
      <div ref={ref} className="mx-auto max-w-story lg:pr-20">
        {next && (
          <div data-l="end" className="mx-auto flex max-w-3xl justify-center py-[clamp(1rem,4vh,2.5rem)]">
            <button type="button" onClick={onNext} aria-label={`${lines.lastLine.next}: Chapter ${next.number}, ${next.title}`} className="group flex min-h-11 items-center gap-5 text-left">
              <span className="font-label text-caption font-semibold tracking-[0.32em] text-accent uppercase">{lines.lastLine.next}</span>
              <ArrowRight aria-hidden className="size-5 text-accent transition-transform duration-500 ease-(--ease-out-expo) group-hover:translate-x-1.5" strokeWidth={1.25} />
              <span className="font-display text-h3 font-normal tracking-[0.02em] text-fg italic">{next.title}</span>
            </button>
          </div>
        )}
      </div>
    </AtmosphereSection>
  )
}
