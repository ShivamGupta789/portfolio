import { ArrowRight } from 'lucide-react'
import { useRef } from 'react'
import { useChapterTimeline } from '@/hooks/useChapterTimeline'
import { useScroll } from '@/hooks/useScroll'
import { gsap } from '@/lib/gsap'
import { DURATION, EASE } from '@/lib/motion-tokens'
import { riseIn } from '@/lib/scroll-reveal'
import type { ChapterMeta } from '@/types/chapter'
import { creations, projects, STATUS_LABEL } from '../creations.content'

interface CollectionSceneProps {
  next?: ChapterMeta
  onNext: () => void
}

/** Scene 07 — The Collection: an index of every project (data-driven), "More to come…", and the way on. */
export function CollectionScene({ next, onNext }: CollectionSceneProps) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollTo } = useScroll()
  const { heading, copy, more } = creations.collection

  useChapterTimeline(ref, ({ scope, reduced }) => {
    if (reduced) return
    const q = gsap.utils.selector(scope)
    const [list] = q('[data-c="list"]')
    riseIn(q('[data-c="head"]'), scope, { stagger: 0.16 }, 'top 75%')
    if (list) riseIn(q('[data-c="row"]'), list, { stagger: 0.1 }, 'top 85%')
    const [moreRow] = q('[data-c="more"]')
    if (moreRow) {
      gsap.from(q('[data-c="more-rule"]'), { scaleX: 0, duration: DURATION.cinematic * 1.4, ease: EASE.inOutQuart, scrollTrigger: { trigger: moreRow, start: 'top 90%' } })
      riseIn(q('[data-c="more-text"]'), moreRow, { delay: 0.5 }, 'top 90%')
    }
    const [nextEl] = q('[data-c="next"]')
    if (nextEl) riseIn(nextEl, nextEl, { delay: 0.2 }, 'top 95%')
  })

  /** Jump to a project without touching the URL hash (the story uses it for chapters). */
  const goTo = (id: string) => {
    const article = document.getElementById(`project-${id}`)
    if (!article) return
    scrollTo(article, { offset: -48 })
    article.focus({ preventScroll: true })
  }

  return (
    <div ref={ref} className="relative px-safe py-section">
      <div className="mx-auto max-w-story lg:pr-20">
        <p data-c="head" className="font-label text-caption font-medium tracking-[0.24em] text-accent uppercase">
          The collection
        </p>
        <h3 data-c="head" className="mt-6 font-display text-[clamp(2.5rem,1.6rem+4vw,5.75rem)] leading-[0.98] font-normal text-fg">
          {heading}
        </h3>
        <p data-c="head" className="mt-6 max-w-[44ch] text-lead text-fg-muted">
          {copy}
        </p>

        <ol data-c="list" className="mt-16 border-t border-line md:mt-20">
          {projects.map((p) => (
            <li key={p.id} data-c="row" className="border-b border-line">
              <button
                type="button"
                onClick={() => goTo(p.id)}
                className="group grid min-h-11 w-full cursor-pointer grid-cols-[3.5rem_1fr] items-baseline gap-x-4 gap-y-1 py-6 text-left md:grid-cols-[6rem_1fr_auto_auto] md:gap-x-10 md:py-8"
              >
                <span className="creations-outline font-display text-[clamp(2rem,1.5rem+2vw,3.5rem)] leading-none font-light">{p.number}</span>
                <span className="font-display text-[clamp(1.75rem,1.3rem+1.8vw,3rem)] leading-[1.05] text-fg transition-colors duration-500 group-hover:text-accent">
                  {p.title}
                </span>
                <span className="col-start-2 font-label text-caption tracking-[0.2em] text-fg-muted uppercase md:col-start-auto">{p.category}</span>
                <span className="col-start-2 font-label text-caption font-semibold tracking-[0.2em] text-accent uppercase md:col-start-auto">{STATUS_LABEL[p.status]}</span>
              </button>
            </li>
          ))}
          <li data-c="more" className="relative py-10 md:py-12">
            <span data-c="more-rule" aria-hidden className="absolute top-0 left-0 h-px w-full origin-left bg-gradient-to-r from-accent to-transparent" />
            <p data-c="more-text" className="font-display text-h2 font-light text-fg-muted italic">
              {more}
            </p>
          </li>
        </ol>

        {next && (
          <div data-c="next" className="mt-16 flex md:mt-24 md:justify-end">
            <button type="button" onClick={onNext} aria-label={`${creations.collection.next}: Chapter ${next.number}, ${next.title}`} className="group flex min-h-11 items-center gap-5 text-left">
              <span className="font-label text-caption font-semibold tracking-[0.32em] text-accent uppercase">{creations.collection.next}</span>
              <ArrowRight aria-hidden className="size-5 text-accent transition-transform duration-500 ease-(--ease-out-expo) group-hover:translate-x-1.5" strokeWidth={1.25} />
              <span className="font-display text-h3 font-normal tracking-[0.04em] text-fg uppercase">{next.title}</span>
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
