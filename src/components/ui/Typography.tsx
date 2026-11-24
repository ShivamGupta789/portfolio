import type { HTMLAttributes } from 'react'
import { cn } from '@/lib/cn'

type DisplaySize = 'display-xl' | 'display' | 'h1' | 'h2' | 'h3'

const displaySize: Record<DisplaySize, string> = {
  'display-xl': 'text-display-xl',
  display: 'text-display',
  h1: 'text-h1',
  h2: 'text-h2',
  h3: 'text-h3',
}

interface HeadingProps extends HTMLAttributes<HTMLHeadingElement> {
  level?: 1 | 2 | 3 | 4
  size?: DisplaySize
}

/** Cormorant Garamond display heading. `level` = semantics, `size` = visuals. */
export function Heading({ level = 2, size = 'h2', className, ...props }: HeadingProps) {
  const Tag = `h${level}` as const
  return <Tag className={cn('font-display font-medium text-balance', displaySize[size], className)} {...props} />
}

interface TextProps extends HTMLAttributes<HTMLParagraphElement> {
  size?: 'body' | 'lead'
  tone?: 'default' | 'muted'
}

/** Inter body copy. */
export function Text({ size = 'body', tone = 'default', className, ...props }: TextProps) {
  return (
    <p
      className={cn(
        'font-sans text-pretty',
        size === 'lead' ? 'text-lead' : 'text-body',
        tone === 'muted' ? 'text-fg-muted' : 'text-fg',
        className,
      )}
      {...props}
    />
  )
}

interface LabelProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: 'accent' | 'muted' | 'default'
}

/** Manrope uppercase label — chapter numbers, metadata, "credits". */
export function Label({ tone = 'muted', className, ...props }: LabelProps) {
  return (
    <span
      className={cn(
        'font-label text-caption font-medium uppercase',
        tone === 'accent' && 'text-accent',
        tone === 'muted' && 'text-fg-muted',
        tone === 'default' && 'text-fg',
        className,
      )}
      {...props}
    />
  )
}
