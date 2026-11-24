import { cn } from '@/lib/cn'
import type { ThemeGlyphKind } from '../protagonist.content'

/** Line glyphs for the three themes. Strokes use pathLength="1" so they can be drawn in. */
export function ThemeGlyph({ kind, className }: { kind: ThemeGlyphKind; className?: string }) {
  const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 1, vectorEffect: 'non-scaling-stroke', pathLength: 1 } as const
  return (
    <svg aria-hidden viewBox="0 0 64 64" className={cn('text-accent', className)}>
      {kind === 'orbit' && (
        <>
          {/* Curiosity: an open orbit around an off-centre point. */}
          <circle data-draw cx="32" cy="32" r="22" {...stroke} />
          <circle data-draw cx="32" cy="32" r="11" {...stroke} strokeOpacity="0.5" />
          <circle cx="49" cy="17" r="2.4" fill="currentColor" />
        </>
      )}
      {kind === 'frames' && (
        <>
          {/* Experimentation: frames built, shifted, rebuilt. */}
          <rect data-draw x="10" y="18" width="30" height="30" {...stroke} strokeOpacity="0.45" />
          <rect data-draw x="18" y="12" width="30" height="30" {...stroke} strokeOpacity="0.7" />
          <rect data-draw x="26" y="20" width="30" height="30" {...stroke} />
        </>
      )}
      {kind === 'stroke' && (
        <>
          {/* Expression: a single unbroken ink line. */}
          <path data-draw d="M6 46 C 16 10, 30 58, 40 30 S 54 14, 58 22" {...stroke} />
          <path data-draw d="M10 54 L 54 54" {...stroke} strokeOpacity="0.4" />
        </>
      )}
    </svg>
  )
}
