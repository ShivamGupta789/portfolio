import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

interface SceneHeaderProps {
  code: string
  name: string
  headline: string
  className?: string
}

/** Scene label (number · name) and the scene's h3 headline, which rises from a mask. */
export function SceneHeader({ code, name, headline, className }: SceneHeaderProps) {
  return (
    <header className={cn('max-w-4xl', className)}>
      <p data-j="label" className="flex items-center gap-4 text-[0.8125rem] tracking-[0.22em] uppercase">
        <span aria-hidden className="text-accent">
          {code}
        </span>
        <span aria-hidden className="h-px w-8 bg-accent" />
        <span className="text-fg-muted">{name}</span>
      </p>
      <h3 className="mt-6 overflow-hidden pt-[0.04em] pb-[0.14em]">
        <span data-j="headline" className="block text-[clamp(2.25rem,1.3rem+3.8vw,5rem)] leading-[1.05] font-normal text-balance text-fg">
          {headline}
        </span>
      </h3>
    </header>
  )
}

/** One timeline entry: a hairline that draws across, then its text. */
export function Entry({ children, as: Tag = 'div', className }: { children: ReactNode; as?: 'div' | 'li'; className?: string }) {
  return (
    <Tag data-j="entry" className={cn('relative pt-6', className)}>
      <span data-j="rule" aria-hidden className="absolute top-0 left-0 h-px w-full origin-left bg-line" />
      {children}
    </Tag>
  )
}
