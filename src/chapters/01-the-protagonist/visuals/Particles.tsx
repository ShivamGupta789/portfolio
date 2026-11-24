import type { CSSProperties } from 'react'
import { cn } from '@/lib/cn'

/** Deterministic pseudo-random (stable across renders, no hydration surprises). */
const rand = (seed: number) => {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453
  return x - Math.floor(x)
}

const MOTES = Array.from({ length: 24 }, (_, i) => ({
  left: `${(rand(i + 1) * 100).toFixed(2)}%`,
  top: `${(rand(i + 31) * 100).toFixed(2)}%`,
  size: 1.5 + rand(i + 61) * 2.5,
  opacity: 0.15 + rand(i + 91) * 0.4,
  duration: 14 + rand(i + 121) * 14,
  delay: -rand(i + 151) * 20,
  dx: (rand(i + 181) - 0.5) * 24,
}))

/**
 * Atmospheric dust in the projector beam. 24 motes on desktop, 12 below md
 * (the rest are display:none, so their animations don't run). CSS-animated only.
 */
export function Particles({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn('pointer-events-none absolute inset-0 overflow-hidden', className)}>
      {MOTES.map((m, i) => (
        <span
          key={i}
          className={cn('protagonist-mote absolute rounded-full bg-ivory-100', i >= 12 && 'max-md:hidden')}
          style={
            {
              left: m.left,
              top: m.top,
              width: m.size,
              height: m.size,
              '--mote-opacity': m.opacity,
              '--mote-duration': `${m.duration}s`,
              '--mote-delay': `${m.delay}s`,
              '--mote-dx': `${m.dx}px`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  )
}
