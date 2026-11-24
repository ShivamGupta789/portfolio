import { Stage } from '@/components/layout/Stage'
import { Parallax } from '@/components/motion/Parallax'
import { Reveal } from '@/components/motion/Reveal'
import { ChapterCard } from '@/components/transitions/ChapterCard'
import { Label } from '@/components/ui/Typography'
import type { ChapterProps } from '@/types/chapter'

/**
 * Stage 01 stand-in used by every chapter to exercise the architecture:
 * registry → Chapter → ChapterTransition → lazy scene, plus GSAP (parallax,
 * split title) and Motion (reveals) on separate elements.
 * Delete once every chapter has its real scene.
 */
export default function PlaceholderChapter({ chapter }: ChapterProps) {
  return (
    <Stage className="justify-center overflow-hidden py-section">
      <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 flex items-center select-none">
        <Parallax speed={0.6}>
          <span className="block font-display text-[clamp(12rem,42vw,38rem)] leading-none font-light text-fg opacity-[0.05]">
            {chapter.number}
          </span>
        </Parallax>
      </div>

      <div className="relative mx-auto w-full max-w-story lg:pr-24">
        <ChapterCard chapter={chapter} />
        <Reveal delay={0.4} className="mt-12">
          <Label>Placeholder scene · Stage 01 foundation</Label>
        </Reveal>
      </div>
    </Stage>
  )
}
