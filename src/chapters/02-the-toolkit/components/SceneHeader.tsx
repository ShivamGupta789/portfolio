import { cn } from '@/lib/cn'

interface SceneHeaderProps {
  number?: string
  title: string
  theme: string
  heading: string
  copy: string
  className?: string
}

/** Shared scene opener: "01 —— The Languages · Foundation", the heading, the supporting copy. */
export function SceneHeader({ number, title, theme, heading, copy, className }: SceneHeaderProps) {
  return (
    <div className={cn('max-w-4xl', className)}>
      <p data-h="item" className="flex flex-wrap items-center gap-x-4 gap-y-2 font-label text-caption font-medium tracking-[0.24em] uppercase">
        {number && <span className="text-accent">{number}</span>}
        <span aria-hidden className="h-px w-10 bg-accent" />
        <span className="text-fg">{title}</span>
        <span aria-hidden className="text-fg-muted">·</span>
        <span className="text-fg-muted">{theme}</span>
      </p>
      <h3
        data-h="item"
        className="mt-8 font-display text-[clamp(2.5rem,1.6rem+4vw,5.75rem)] leading-[0.98] font-normal tracking-[-0.01em] text-balance text-fg"
      >
        {heading}
      </h3>
      <p data-h="item" className="mt-8 max-w-[44ch] text-lead text-pretty text-fg-muted">
        {copy}
      </p>
    </div>
  )
}
