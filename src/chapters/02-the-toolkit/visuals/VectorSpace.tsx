import { cn } from '@/lib/cn'
import { line, MONO, rand } from './svg'

/** The query and its four nearest chunks; the dashed ring is the top-3 cutoff. */
const Q = { x: 150, y: 112 }
const RESULTS = [
  { ref: 1, x: 176, y: 94 },
  { ref: 2, x: 124, y: 134 },
  { ref: 3, x: 188, y: 140 },
  { ref: 4, x: 246, y: 58 },
] as const
const CUTOFF = 56

/** Other chunks in the store: deterministic scatter, kept clear of the neighbourhood. */
const POINTS = (() => {
  const out: { x: number; y: number; dx: number; dy: number }[] = []
  for (let s = 1; out.length < 46 && s < 400; s++) {
    const x = 14 + rand(s + 900) * 292
    const y = 12 + rand(s + 1300) * 196
    if (Math.hypot(x - Q.x, y - Q.y) < CUTOFF + 10 || Math.hypot(x - 246, y - 58) < 14) continue
    out.push({ x, y, dx: Math.round((rand(s + 31) - 0.5) * 90), dy: Math.round((rand(s + 57) - 0.5) * 70) })
  }
  return out
})()

/**
 * Stage 01 visual (decorative): chunks as points in vector space. The question lands
 * among them; the three nearest fall inside the cutoff and are retrieved, the fourth
 * is close but outside it. The DOM default is the finished state.
 */
export function VectorSpace({ active, className }: { active: number | null; className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 320 220" className={cn('w-full overflow-visible text-accent', className)}>
      {POINTS.map((p, i) => (
        <circle key={i} data-v="point" data-dx={p.dx} data-dy={p.dy} cx={p.x} cy={p.y} r="2" fill="var(--color-fg)" fillOpacity="0.28" />
      ))}

      <circle data-v="cutoff" cx={Q.x} cy={Q.y} r={CUTOFF} fill="none" stroke="currentColor" strokeOpacity="0.45" strokeDasharray="3 5" vectorEffect="non-scaling-stroke" />

      {RESULTS.map((r) => {
        const inside = r.ref <= 3
        const lit = active === r.ref
        return (
          <g key={r.ref}>
            <path
              data-v={inside ? 'link' : 'link-weak'}
              d={`M ${Q.x} ${Q.y} L ${r.x} ${r.y}`}
              {...line}
              strokeOpacity={inside ? (lit ? 1 : 0.75) : 0.3}
              strokeDasharray={inside ? undefined : '3 4'}
              className="toolkit-lit"
            />
            <g data-v="result">
              <circle cx={r.x} cy={r.y} r={lit ? 6 : 4.5} fill={inside ? 'currentColor' : 'none'} stroke="currentColor" strokeOpacity={inside ? 1 : 0.5} vectorEffect="non-scaling-stroke" className="toolkit-lit" />
              <text x={r.x + 9} y={r.y + 4} fontFamily={MONO} fontSize="10" fill={inside ? 'currentColor' : 'var(--color-fg-muted)'}>
                [{r.ref}]
              </text>
            </g>
          </g>
        )
      })}

      <g data-v="query">
        <circle cx={Q.x} cy={Q.y} r="11" fill="none" stroke="var(--color-fg)" strokeOpacity="0.6" vectorEffect="non-scaling-stroke" />
        <circle cx={Q.x} cy={Q.y} r="4" fill="var(--color-fg)" />
        <text x={Q.x - 52} y={Q.y - 6} fontFamily={MONO} fontSize="10" fill="var(--color-fg)">
          query
        </text>
      </g>
    </svg>
  )
}
