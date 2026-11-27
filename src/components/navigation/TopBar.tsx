import { AnimatePresence, m } from 'motion/react'
import { Label } from '@/components/ui/Typography'
import { site } from '@/content/site'
import { useStory } from '@/hooks/useStory'
import { cn } from '@/lib/cn'
import { lineRise } from '@/lib/motion-presets'
import { ReelButton } from './ReelButton'

interface TopBarProps {
  menuOpen: boolean
  onOpenMenu: () => void
  onHome: () => void
}

/**
 * Minimal fixed chrome: title, current scene, scene-selection reel. Follows the active colour grade.
 * During the opening (first chapter) only the reel button remains, blended with
 * `difference` so it stays legible over both the dark void and the ivory reveal.
 */
export function TopBar({ menuOpen, onOpenMenu, onHome }: TopBarProps) {
  const { activeChapter: active, activeIndex } = useStory()
  const opening = activeIndex === 0
  const hiddenInOpening = cn(
    'transition-[opacity,visibility] duration-(--duration-slow)',
    opening && 'invisible opacity-0',
  )

  return (
    <header
      className={cn(
        'chrome-top pointer-events-none fixed inset-x-0 top-0 z-(--z-nav) pt-safe transition-colors duration-(--duration-slow)',
        opening ? 'text-ivory-100 mix-blend-difference' : 'text-fg',
      )}
    >
      <div className="flex h-(--chrome-height) items-center justify-between gap-6 px-safe">
        <button type="button" onClick={onHome} className={cn('pointer-events-auto py-2 text-left', hiddenInOpening)}>
          <Label tone="default" className="tracking-[0.24em]">
            {site.title}
          </Label>
        </button>

        {/* Current scene — swapped with a line-rise (Motion: state-driven). */}
        <div className={cn('hidden overflow-hidden md:block', hiddenInOpening)} aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            <m.div
              key={active.id}
              variants={lineRise}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="flex items-center gap-3"
            >
              <Label tone="accent">{active.number}</Label>
              <Label tone="muted">{active.title}</Label>
            </m.div>
          </AnimatePresence>
        </div>

        <ReelButton menuOpen={menuOpen} onOpenMenu={onOpenMenu} />
      </div>
    </header>
  )
}
