import { X } from 'lucide-react'
import { AnimatePresence, m } from 'motion/react'
import { useEffect, useRef } from 'react'
import { Label } from '@/components/ui/Typography'
import { useFocusTrap } from '@/hooks/useFocusTrap'
import { useStory } from '@/hooks/useStory'
import { cn } from '@/lib/cn'
import { lineRise, overlay, staggerContainer } from '@/lib/motion-presets'
import { STAGGER } from '@/lib/motion-tokens'
import { MotionToggle } from './MotionToggle'

interface ChapterMenuProps {
  open: boolean
  onClose: () => void
  onNavigate: (chapterId: string) => void
}

/** Full-screen "scene selector". Same component on desktop and mobile; type scales fluidly. */
export function ChapterMenu({ open, onClose, onNavigate }: ChapterMenuProps) {
  return (
    <AnimatePresence>
      {open && <ChapterMenuPanel onClose={onClose} onNavigate={onNavigate} />}
    </AnimatePresence>
  )
}

function ChapterMenuPanel({ onClose, onNavigate }: Omit<ChapterMenuProps, 'open'>) {
  const ref = useRef<HTMLDivElement>(null)
  const { chapters, activeChapter } = useStory()
  useFocusTrap(ref, true)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <m.div
      ref={ref}
      id="chapter-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Chapter index"
      data-chapter-theme="noir"
      variants={overlay}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="fixed inset-0 z-(--z-modal) flex flex-col overflow-y-auto overscroll-contain bg-canvas pt-safe pb-safe text-fg"
    >
      <div className="flex h-(--chrome-height) shrink-0 items-center justify-between px-safe">
        <Label tone="accent">Scene selection</Label>
        <button
          type="button"
          onClick={onClose}
          className="-mr-2 flex min-h-11 min-w-11 items-center justify-center gap-3 px-2"
        >
          <Label tone="default" className="hidden sm:inline">
            Close
          </Label>
          <X aria-hidden className="size-5" strokeWidth={1.5} />
          <span className="sr-only sm:hidden">Close chapter index</span>
        </button>
      </div>

      <nav aria-label="Chapters" className="flex flex-1 items-center px-safe py-10">
        <m.ol
          variants={staggerContainer(STAGGER.base, 0.25)}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="mx-auto w-full max-w-story"
        >
          {chapters.map((chapter) => {
            const isActive = chapter.id === activeChapter.id
            return (
              <li key={chapter.id} className="overflow-hidden border-b border-line first:border-t">
                <m.button
                  type="button"
                  variants={lineRise}
                  onClick={() => onNavigate(chapter.id)}
                  aria-current={isActive ? 'true' : undefined}
                  className="group flex w-full items-baseline gap-4 py-3 text-left sm:gap-8 sm:py-4"
                >
                  <Label tone="accent" className="w-8 shrink-0">
                    {chapter.number}
                  </Label>
                  <span
                    className={cn(
                      'font-display text-h2 transition-colors duration-(--duration-base)',
                      isActive ? 'text-accent italic' : 'text-fg group-hover:text-accent group-focus-visible:text-accent',
                    )}
                  >
                    {chapter.title}
                  </span>
                </m.button>
              </li>
            )
          })}
        </m.ol>
      </nav>

      <div className="flex shrink-0 items-center justify-between gap-4 px-safe pb-6">
        <MotionToggle />
      </div>
    </m.div>
  )
}
