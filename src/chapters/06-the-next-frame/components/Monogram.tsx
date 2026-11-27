import { MONOGRAM } from '../../00-opening-credits/monogram'

const { cx, cy, r } = MONOGRAM.ring
const a = (MONOGRAM.sparkle.angle * Math.PI) / 180
const gap = (14 * Math.PI) / 180
const pt = (t: number) => `${(cx + r * Math.cos(t)).toFixed(3)} ${(cy + r * Math.sin(t)).toFixed(3)}`
/** The ring, open where the sparkle sits (as in the favicon and the opening constellation). */
const RING = `M ${pt(a + gap)} A ${r} ${r} 0 1 1 ${pt(a - gap)}`
const sx = cx + r * Math.cos(a)
const sy = cy + r * Math.sin(a)
const SPARKLE = `M ${sx} ${sy - 4.5} Q ${sx + 0.5} ${sy - 0.5} ${sx + 4.5} ${sy} Q ${sx + 0.5} ${sy + 0.5} ${sx} ${sy + 4.5} Q ${sx - 0.5} ${sy + 0.5} ${sx - 4.5} ${sy} Q ${sx - 0.5} ${sy - 0.5} ${sx} ${sy - 4.5} Z`

/**
 * The SG monogram — the favicon's geometry, from the opening's MONOGRAM data (single
 * source). Decorative. The ring and sparkle draw as strokes (data-n="mono"); the letters
 * fade in (data-n="mono-fill").
 */
export function Monogram({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox={`0 0 ${MONOGRAM.size} ${MONOGRAM.size}`} className={className} fill="none">
      <path data-n="mono" d={RING} pathLength={1} stroke="currentColor" strokeWidth="0.9" strokeLinecap="butt" />
      <path data-n="mono" d={SPARKLE} pathLength={1} stroke="currentColor" strokeWidth="0.6" fill="currentColor" fillOpacity="0.9" />
      <g data-n="mono-fill" fill="var(--color-fg)">
        {MONOGRAM.letters.map((l, i) => (
          <path key={i} d={l.d} transform={`translate(${l.tx} ${l.ty}) scale(${l.k} ${-l.k})`} />
        ))}
      </g>
    </svg>
  )
}
