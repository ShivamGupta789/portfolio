import { cn } from '@/lib/cn'
import { line } from './svg'

const NODES = Array.from({ length: 8 }, (_, i) => {
  const a = (i / 8) * Math.PI * 2 - Math.PI / 2
  return { x: 100 + Math.cos(a) * 58, y: 100 + Math.sin(a) * 58 }
})

/**
 * Stage 03 visual (decorative): an abstract model — the prompt arrives from above and
 * passes through layered rings to the centre, where generation begins. No brain imagery.
 */
export function ModelCore({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 200 200" className={cn('w-full overflow-visible text-accent', className)}>
      <path data-g="in" d="M 100 0 V 26" {...line} strokeOpacity="0.6" />
      {[86, 58, 30].map((r) => (
        <circle key={r} data-g="ring" cx="100" cy="100" r={r} {...line} strokeOpacity={r === 86 ? 0.3 : 0.6} />
      ))}
      {NODES.map((n, i) => (
        <path key={i} data-g="spoke" d={`M ${n.x} ${n.y} L 100 100`} {...line} strokeOpacity="0.22" />
      ))}
      {NODES.map((n, i) => (
        <circle key={i} data-g="node" cx={n.x} cy={n.y} r="3" fill="currentColor" />
      ))}
      <circle data-g="centre" cx="100" cy="100" r="6" fill="currentColor" />
      <path data-g="out" d="M 100 174 V 200" {...line} strokeOpacity="0.6" />
    </svg>
  )
}
