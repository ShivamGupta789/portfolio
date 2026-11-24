import { useCallback, useRef } from 'react'
import { chapterTitleId, focusChapter } from '@/components/layout/chapter-ids'
import { useChapterTimeline } from '@/hooks/useChapterTimeline'
import { useIsTouch } from '@/hooks/useIsTouch'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { useScroll } from '@/hooks/useScroll'
import { useStory } from '@/hooks/useStory'
import { useGSAP } from '@/lib/gsap'
import type { ChapterProps } from '@/types/chapter'
import { Constellation } from './Constellation'
import { opening } from './opening.content'
import { playOpeningIntro } from './opening.intro'
import { buildOpeningTimeline } from './opening.timeline'
import { IdentityScene } from './scenes/IdentityScene'
import { InvitationScene } from './scenes/InvitationScene'
import { RevelationLayers } from './scenes/RevelationLayers'
import { TaglineScene } from './scenes/TaglineScene'
import { VoidScene } from './scenes/VoidScene'
import { useLightPointer } from './useLightPointer'

const SEEN_KEY = 'bts:opening-seen'

function consumeFirstVisit(): boolean {
  try {
    const first = window.localStorage.getItem(SEEN_KEY) === null
    window.localStorage.setItem(SEEN_KEY, '1')
    return first
  } catch {
    return true
  }
}

/**
 * Chapter 00 — The Opening Credits.
 *
 * Cinematic mode: one pinned stage + one scroll-scrubbed GSAP timeline
 * (Scenes 02–06) on the shared ScrollTrigger/Lenis system, plus a short
 * time-based entrance (Scene 01). Every "advance" action is just a scroll,
 * so nothing can trap the visitor.
 * Static mode (reduced motion): the same scenes, stacked and fully visible.
 */
export default function OpeningCredits({ chapter }: ChapterProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const identityRef = useRef<HTMLDivElement>(null)
  const timelineRef = useRef<gsap.core.Timeline | null>(null)

  const reduced = useReducedMotion()
  const isTouch = useIsTouch()
  const cinematic = !reduced
  const { scrollTo } = useScroll()
  const { chapters } = useStory()
  const next = chapters[chapters.findIndex((c) => c.id === chapter.id) + 1]

  // Scenes 02–06: scroll-scrubbed (rebuilt on breakpoint / motion changes, reverted on unmount).
  useChapterTimeline(rootRef, ({ scope, isDesktop, reduced: isReduced }) => {
    if (isReduced) return
    const { timeline, revert } = buildOpeningTimeline({ scope, isDesktop })
    timelineRef.current = timeline
    return () => {
      timelineRef.current = null
      revert()
    }
  })

  // Scene 01: entrance — only when the visitor actually starts at the top.
  useGSAP(
    () => {
      const scope = rootRef.current
      if (!scope || reduced || window.scrollY > 10) return
      playOpeningIntro(scope, { firstVisit: consumeFirstVisit() })
    },
    { scope: rootRef, dependencies: [reduced] },
  )

  useLightPointer(stageRef, cinematic && !isTouch)

  const advance = useCallback(() => {
    const trigger = timelineRef.current?.scrollTrigger
    if (trigger) scrollTo(trigger.labelToScroll('identity'))
    else if (identityRef.current) scrollTo(identityRef.current)
  }, [scrollTo])

  const begin = useCallback(() => {
    if (!next) return
    scrollTo(`#${CSS.escape(next.id)}`)
    focusChapter(next.id)
  }, [next, scrollTo])

  const hint = !cinematic ? opening.hint.reduced : isTouch ? opening.hint.touch : opening.hint.pointer

  return (
    <div ref={rootRef} data-mode={cinematic ? 'cinematic' : 'static'}>
      {/* The accessible narrative. Visual layers below are aria-hidden (split/animated text). */}
      <div className="sr-only">
        <h1 id={chapterTitleId(chapter.id)}>
          {opening.name.first} {opening.name.last}
        </h1>
        <p>
          {opening.statement.lead} {opening.statement.code} {opening.statement.join} {opening.statement.verse}.
        </p>
        <p>
          {opening.tagline.body} {opening.tagline.emphasis}
        </p>
        <p>
          {opening.themes.join('. ')}. {opening.roles}
        </p>
      </div>

      <div
        ref={stageRef}
        data-o="stage"
        className={cinematic ? 'relative h-svh overflow-hidden' : 'relative'}
        style={{
          backgroundImage: 'radial-gradient(ellipse 80% 60% at 50% 115%, rgb(197 164 126 / 0.07), transparent 70%)',
        }}
      >
        {cinematic && (
          <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
            <div
              data-o="ambient-follow"
              className="invisible absolute top-1/2 left-1/2 size-[70vmax] -translate-x-1/2 -translate-y-1/2 rounded-full"
              style={{ background: 'radial-gradient(circle, rgb(197 164 126 / 0.07) 0%, transparent 60%)' }}
            />
            {/* Scene 01–02: the SG constellation (fades out as the story moves on). */}
            <div data-o="constellation" className="absolute inset-0">
              <Constellation stageRef={stageRef} interactive={!isTouch} />
            </div>
          </div>
        )}

        <VoidScene cinematic={cinematic} hint={hint} onBegin={advance} />
        <IdentityScene ref={identityRef} cinematic={cinematic} />

        {cinematic && <RevelationLayers />}

        <div
          data-chapter-theme="ivory"
          className={cinematic ? 'pointer-events-none absolute inset-0 text-fg' : 'bg-canvas text-fg'}
        >
          <TaglineScene cinematic={cinematic} />
          <InvitationScene
            cinematic={cinematic}
            nextLabel={next ? `Chapter ${next.number}: ${next.title}` : undefined}
            onBegin={begin}
          />
        </div>

        {/* Scene 06: house lights fall to the next chapter's grade, so it continues seamlessly. */}
        {cinematic && next && (
          <div
            data-o="dusk"
            data-chapter-theme={next.theme}
            aria-hidden
            className="pointer-events-none invisible absolute inset-0 bg-canvas"
          />
        )}

        {cinematic && (
          <div data-o="blackout" aria-hidden className="pointer-events-none invisible absolute inset-0 bg-obsidian-950" />
        )}
      </div>
    </div>
  )
}
