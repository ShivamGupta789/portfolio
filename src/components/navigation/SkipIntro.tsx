import { SkipForward } from 'lucide-react'
import { AnimatePresence, m } from 'motion/react'
import { focusChapter } from '@/components/layout/chapter-ids'
import { Label } from '@/components/ui/Typography'
import { useScroll } from '@/hooks/useScroll'
import { useStory } from '@/hooks/useStory'
import { fade } from '@/lib/motion-presets'

/**
 * Always-visible escape hatch while the opening (first registry chapter) is on screen.
 * Jumps straight to the next chapter and moves focus there.
 */
export function SkipIntro() {
  const { chapters, activeIndex } = useStory()
  const { scrollTo } = useScroll()
  const target = chapters[1]
  const visible = activeIndex === 0 && target !== undefined

  const skip = () => {
    if (!target) return
    scrollTo(`#${CSS.escape(target.id)}`, { immediate: true })
    focusChapter(target.id)
  }

  return (
    <AnimatePresence>
      {visible && (
        <m.div
          key="skip-intro"
          variants={fade}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="fixed right-0 bottom-0 z-(--z-nav) px-safe pb-safe text-ivory-100 mix-blend-difference"
        >
          <button
            type="button"
            onClick={skip}
            className="mb-4 flex min-h-11 items-center gap-3 px-2 opacity-70 transition-opacity duration-(--duration-base) hover:opacity-100 focus-visible:opacity-100 sm:mb-6"
          >
            <Label className="text-current">Skip intro</Label>
            <SkipForward aria-hidden className="size-4" strokeWidth={1.5} />
          </button>
        </m.div>
      )}
    </AnimatePresence>
  )
}
