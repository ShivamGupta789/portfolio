import { m } from 'motion/react'
import { SplitReveal } from '@/components/motion/SplitReveal'
import { Reveal } from '@/components/motion/Reveal'
import { Label, Text } from '@/components/ui/Typography'
import { transitions } from '@/lib/motion-presets'
import { cn } from '@/lib/cn'
import type { ChapterMeta } from '@/types/chapter'
import { chapterTitleId } from '@/components/layout/chapter-ids'

interface ChapterCardProps {
  chapter: ChapterMeta
  className?: string
}

/**
 * The film-style title card: "Chapter 02 ——— The Toolkit".
 * Owns the chapter's <h2> (id used by the section's aria-labelledby).
 * Title = GSAP SplitText; rule + logline = Motion (separate elements, no overlap).
 */
export function ChapterCard({ chapter, className }: ChapterCardProps) {
  return (
    <header className={cn('flex flex-col gap-6', className)}>
      <div className="flex items-center gap-4">
        <Label tone="accent">Chapter {chapter.number}</Label>
        <m.span
          aria-hidden
          className="h-px w-16 origin-left bg-accent sm:w-24"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ ...transitions.slow, delay: 0.2 }}
        />
      </div>
      <SplitReveal as="h2" id={chapterTitleId(chapter.id)} className="font-display text-display font-medium text-fg">
        {chapter.title}
      </SplitReveal>
      <Reveal delay={0.25}>
        <Text size="lead" tone="muted" className="max-w-prose italic">
          {chapter.logline}
        </Text>
      </Reveal>
    </header>
  )
}
