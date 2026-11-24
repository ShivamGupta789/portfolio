import { cn } from '@/lib/cn'

/** Faint architectural line art — columns and arches — behind the timeline. */
export function Architecture({ className }: { className?: string }) {
  const line = { fill: 'none', stroke: 'currentColor', strokeWidth: 1, vectorEffect: 'non-scaling-stroke' } as const
  const columns = [80, 200, 320, 440, 560]
  return (
    <svg aria-hidden viewBox="0 0 640 900" preserveAspectRatio="xMidYMid slice" className={cn('pointer-events-none text-fg', className)}>
      <g opacity="0.07">
        {columns.map((x) => (
          <path key={x} d={`M${x} 140 V 900`} {...line} />
        ))}
        {columns.slice(0, -1).map((x) => (
          <path key={`arch-${x}`} d={`M${x} 260 A 60 60 0 0 1 ${x + 120} 260`} {...line} />
        ))}
        <path d="M40 140 H 600" {...line} />
        <path d="M40 124 H 600" {...line} />
      </g>
      <g opacity="0.12" className="text-accent">
        <path d="M320 40 V 140" {...line} stroke="currentColor" />
      </g>
    </svg>
  )
}
