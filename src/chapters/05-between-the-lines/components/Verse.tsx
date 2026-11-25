import { cn } from '@/lib/cn'

/**
 * One stanza: a paragraph whose lines are block spans (verbatim text). Long lines wrap
 * with a hanging indent so a wrapped line reads as a continuation, not a new line.
 */
export function Stanza({ lines, centered, className }: { lines: readonly string[]; centered?: boolean; className?: string }) {
  return (
    <p data-v="stanza" className={cn('lines-verse', centered && 'xl:text-center', className)}>
      {lines.map((line, i) => (
        <span key={i} data-v="line" className={cn('block', centered ? 'lines-hang-sm lines-balance' : 'lines-hang')}>
          {line}
        </span>
      ))}
    </p>
  )
}

/** A hand-drawn ink stroke (decorative); GSAP draws it once (data-v="ink", pathLength 1). */
export function InkStroke({ d, viewBox, className, width = 1.2 }: { d: string; viewBox: string; className?: string; width?: number }) {
  return (
    <svg aria-hidden viewBox={viewBox} preserveAspectRatio="none" className={cn('pointer-events-none overflow-visible text-accent', className)} fill="none">
      <path data-v="ink" d={d} pathLength={1} stroke="currentColor" strokeWidth={width} strokeLinecap="butt" strokeLinejoin="round" />
    </svg>
  )
}
