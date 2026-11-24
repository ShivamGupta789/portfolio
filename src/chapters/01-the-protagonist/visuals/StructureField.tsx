import { useId } from 'react'
import { cn } from '@/lib/cn'

/**
 * The Developer's environment: a measured dot grid and a sparse system of
 * nodes joined by orthogonal paths. Structure, not decoration — no fake code.
 */
export function StructureField({ className }: { className?: string }) {
  const uid = useId().replace(/:/g, '')
  const grid = `${uid}-grid`
  const line = { fill: 'none', stroke: 'currentColor', strokeWidth: 1, vectorEffect: 'non-scaling-stroke', pathLength: 1 } as const
  const nodes: [number, number][] = [
    [120, 140],
    [360, 140],
    [360, 380],
    [600, 380],
    [240, 620],
    [600, 620],
  ]

  return (
    <svg aria-hidden viewBox="0 0 720 800" preserveAspectRatio="xMidYMid slice" className={cn('pointer-events-none', className)}>
      <defs>
        <pattern id={grid} width="40" height="40" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="1" fill="rgb(241 239 233 / 0.1)" />
        </pattern>
      </defs>
      <rect width="720" height="800" fill={`url(#${grid})`} />
      <g className="text-gold-400" opacity="0.45">
        <path data-t="structure" d="M120 140 H 360 V 380 H 600 V 620" {...line} />
        <path data-t="structure" d="M360 380 V 620 H 240" {...line} strokeOpacity="0.6" />
        <path data-t="structure" d="M40 700 H 680" {...line} strokeOpacity="0.35" />
        {nodes.map(([x, y]) => (
          <rect key={`${x}-${y}`} x={x - 5} y={y - 5} width="10" height="10" fill="rgb(16 16 16)" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke" />
        ))}
      </g>
    </svg>
  )
}
