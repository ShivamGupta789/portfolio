import { useRef, type MouseEvent } from 'react'
import { chapterTitleId, focusChapter } from '@/components/layout/chapter-ids'
import { useChapterTimeline } from '@/hooks/useChapterTimeline'
import { useScroll } from '@/hooks/useScroll'
import { useStory } from '@/hooks/useStory'
import { gsap } from '@/lib/gsap'
import { DURATION, EASE } from '@/lib/motion-tokens'
import type { ChapterMeta } from '@/types/chapter'
import { reflectionIn } from '../animations/finale'
import { ChapterMotif } from '../components/ChapterMotif'
import { nextFrame } from '../next-frame.content'

/**
 * Scene 01 — The Reflection. The chapter title, then one small frame per earlier chapter
 * (from the registry), each a real link back to it. They expose in sequence, then settle.
 */
export function ReflectionScene({ chapter }: { chapter: ChapterMeta }) {
  const ref = useRef<HTMLDivElement>(null)
  const { chapters } = useStory()
  const { scrollTo } = useScroll()
  const earlier = chapters.filter((c) => c.id !== chapter.id)
  const { label, revisit } = nextFrame.reflection

  useChapterTimeline(ref, ({ scope, reduced }) => {
    if (reduced) return
    const q = gsap.utils.selector(scope)
    const [title] = q('[data-n="title-block"]')
    if (title) {
      gsap
        .timeline({ scrollTrigger: { trigger: title, start: 'top 85%' }, defaults: { ease: EASE.outExpo } })
        .from(q('[data-n="chapter-label"]'), { opacity: 0, y: 12, duration: DURATION.slow }, 0)
        .from(q('[data-n="title"]'), { yPercent: 110, duration: DURATION.cinematic * 1.2 }, 0.2)
        .from(q('[data-n="rule"]'), { scaleX: 0, duration: DURATION.cinematic, ease: EASE.inOutQuart }, 0.7)
    }
    reflectionIn(scope)
  })

  const go = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault()
    scrollTo(`#${CSS.escape(id)}`)
    focusChapter(id)
  }

  return (
    <div ref={ref} className="relative px-safe pt-[clamp(6rem,18vh,12rem)] pb-[clamp(4rem,10vh,7rem)]">
      <div className="mx-auto max-w-story lg:pr-20">
        <div data-n="title-block">
          <h2 id={chapterTitleId(chapter.id)} className="flex flex-col">
            <span data-n="chapter-label" className="flex items-center gap-4 font-label text-caption font-medium tracking-[0.24em] uppercase">
              <span className="text-accent">Chapter {chapter.number}</span>
              <span aria-hidden className="h-px w-10 bg-accent sm:w-16" />
            </span>
            <span className="mt-8 block overflow-hidden pt-[0.04em] pb-[0.06em]">
              <span data-n="title" className="block font-display text-[clamp(2.75rem,0.5rem+10vw,9.5rem)] leading-[0.9] font-light tracking-[0.04em] text-fg uppercase">
                {chapter.title}
              </span>
            </span>
          </h2>
          <span data-n="rule" aria-hidden className="mt-8 block h-px w-full max-w-3xl origin-left bg-gradient-to-r from-accent to-transparent" />
        </div>

        <nav aria-labelledby="nf-reflection" className="mt-20 md:mt-28">
          <h3 id="nf-reflection" data-n="label" className="font-label text-caption font-medium tracking-[0.3em] text-fg-muted uppercase">
            {label}
          </h3>
          <ol className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {earlier.map((c) => (
              <li key={c.id} data-n="frame">
                <a
                  href={`#${c.id}`}
                  onClick={(e) => go(e, c.id)}
                  aria-label={`${revisit} Chapter ${c.number}, ${c.title}`}
                  className="nf-frame relative flex aspect-[4/3] min-h-11 sm:aspect-[4/5] flex-col justify-between overflow-hidden border border-line p-4 md:p-5"
                >
                  <span data-n="flare" aria-hidden className="nf-flare pointer-events-none absolute inset-0" />
                  <span aria-hidden className="font-label text-caption tracking-[0.2em] text-accent">
                    {c.number}
                  </span>
                  <ChapterMotif number={c.number} />
                  <span aria-hidden className="font-display text-[clamp(1.05rem,0.95rem+0.4vw,1.35rem)] leading-tight text-fg">
                    {c.title}
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </div>
  )
}
