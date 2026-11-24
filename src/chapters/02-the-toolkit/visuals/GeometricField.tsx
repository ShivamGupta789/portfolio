import { useId } from 'react'
import { cn } from '@/lib/cn'
import { line, svgId } from './svg'

/** Hub where the instruments meet. */
const HUB = { x: 330, y: 268 }

/** Four separate instruments (outline shapes), each with its centre. */
const SHAPES = [
  { key: 'circle', c: { x: 150, y: 150 }, d: 'M 150 88 A 62 62 0 1 1 149.99 88 Z' },
  { key: 'square', c: { x: 492, y: 130 }, d: 'M 437 75 L 547 75 L 547 185 L 437 185 Z', rotate: 12 },
  { key: 'triangle', c: { x: 500, y: 410 }, d: 'M 500 340 L 568 455 L 432 455 Z' },
  { key: 'hexagon', c: { x: 168, y: 410 }, d: 'M 168 345 L 224 377 L 224 442 L 168 474 L 112 442 L 112 377 Z' },
] as const

/** Fine lines connecting the instruments: to the hub, and a few to each other. */
const LINKS = [
  ...SHAPES.map((s) => ({ from: s.c, to: HUB, faint: false })),
  { from: SHAPES[0].c, to: SHAPES[1].c, faint: true },
  { from: SHAPES[3].c, to: SHAPES[2].c, faint: true },
]

/**
 * Scene 01 visual: abstract geometric instruments emerging from darkness and,
 * as the visitor scrolls, connected by fine lines through a champagne hub.
 * Final composition is the default DOM state (reduced motion shows it as-is).
 */
export function GeometricField({ className }: { className?: string }) {
  const id = svgId(useId())
  return (
    <svg aria-hidden viewBox="0 0 640 540" className={cn('text-accent', className)}>
      <defs>
        <radialGradient id={`${id}-glow`}>
          <stop offset="0%" stopColor="var(--color-accent)" stopOpacity="0.35" />
          <stop offset="100%" stopColor="var(--color-accent)" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle data-o="glow" cx={HUB.x} cy={HUB.y} r="190" fill={`url(#${id}-glow)`} />

      {LINKS.map((l, i) => (
        <path
          key={i}
          data-o="link"
          d={`M ${l.from.x} ${l.from.y} L ${l.to.x} ${l.to.y}`}
          {...line}
          strokeOpacity={l.faint ? 0.25 : 0.55}
        />
      ))}

      {SHAPES.map((s) => (
        <g key={s.key} data-o="shape-wrap">
          <path
            data-o="shape"
            d={s.d}
            {...line}
            fill="var(--color-canvas)"
            fillOpacity="0.92"
            transform={'rotate' in s ? `rotate(${s.rotate} ${s.c.x} ${s.c.y})` : undefined}
          />
          <circle data-o="dot" cx={s.c.x} cy={s.c.y} r="2.5" fill="currentColor" />
        </g>
      ))}

      <g data-o="hub">
        <rect x={HUB.x - 9} y={HUB.y - 9} width="18" height="18" transform={`rotate(45 ${HUB.x} ${HUB.y})`} {...line} />
        <circle cx={HUB.x} cy={HUB.y} r="3" fill="currentColor" />
      </g>
    </svg>
  )
}
