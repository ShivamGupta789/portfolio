import type { CSSProperties } from 'react'
import { cn } from '@/lib/cn'
import { rand } from './svg'

const MOTES = Array.from({ length: 20 }, (_, i) => ({
  left: `${(rand(i + 7) * 100).toFixed(2)}%`,
  top: `${(rand(i + 41) * 100).toFixed(2)}%`,
  size: 1.5 + rand(i + 73) * 2.2,
  opacity: 0.12 + rand(i + 97) * 0.38,
  duration: 16 + rand(i + 131) * 14,
  delay: -rand(i + 163) * 20,
  dx: (rand(i + 197) - 0.5) * 28,
}))

/**
 * Champagne dust. 20 motes on desktop, 10 below md (the rest are display:none, so
 * their animations don't run). CSS-animated only; parent decides whether to render.
 */
export function Motes({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn('pointer-events-none absolute inset-0 overflow-hidden', className)}>
      {MOTES.map((m, i) => (
        <span
          key={i}
          className={cn('toolkit-mote absolute rounded-full bg-accent', i >= 10 && 'max-md:hidden')}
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
