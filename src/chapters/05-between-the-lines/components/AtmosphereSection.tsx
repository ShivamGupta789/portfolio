import type { ReactNode } from 'react'
import { Surface } from '@/components/layout/Surface'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { cn } from '@/lib/cn'
import { arrival, BLEND, BLEND_SHORT, tokens, type Atmosphere } from '../atmospheres'
import { Particles } from './Particles'

/** What sits directly above a section: its colour and its tone. */
export interface Above {
  core: string
  tone: 'light' | 'dark'
}

interface AtmosphereSectionProps {
  atmosphere: Atmosphere
  from: Above
  /** Blend length (also the top padding, so text never sits on the blend). Defaults by contrast. */
  blend?: string
  className?: string
  children: ReactNode
}

/**
 * One emotional environment: its own colours (local tokens), an eased arrival from the
 * section above, an optional soft light (feathered, so it has no edges), and optional
 * particles (never under reduced motion).
 *
 * Chrome tone: the fixed top bar switches palette at the midpoint of the arrival, so it
 * never sits dark-on-dark or light-on-light while the colours change underneath it.
 */
export function AtmosphereSection({ atmosphere: a, from, blend, className, children }: AtmosphereSectionProps) {
  const reduced = useReducedMotion()
  // Similar tones need only a short blend; a light ↔ dark change gets room to breathe
  // (and only that change is routed through a warm `via`, so dark → dark never streaks).
  const length = blend ?? (from.tone === a.tone ? BLEND_SHORT : BLEND)
  const half = `calc(${length} / 2)`
  const lightTop = from.tone === 'light' ? '0px' : half
  const lightBottom = a.tone === 'light' ? '0px' : `calc(100% - ${half})`
  const hasLight = from.tone === 'light' || a.tone === 'light'
  const feather = `linear-gradient(to bottom, transparent 0, transparent calc(${length} / 2), #000 calc(${length} + 6rem), #000 calc(100% - 7rem), transparent 100%)`

  return (
    <div data-core={a.core} className={cn('relative isolate overflow-hidden', className)} style={{ ...tokens(a), background: arrival(from.core, a.core, length, from.tone !== a.tone ? a.via : undefined) }}>
      {hasLight && <Surface tone="light" aria-hidden className="pointer-events-none absolute inset-x-0" style={{ top: lightTop, bottom: lightBottom }} />}
      {a.glow && <div aria-hidden data-v="depth" className="pointer-events-none absolute inset-0" style={{ background: a.glow, maskImage: feather, WebkitMaskImage: feather }} />}
      {a.particles && !reduced && (
        <div aria-hidden data-v="depth" className="pointer-events-none absolute inset-x-0 bottom-0" style={{ top: length, maskImage: feather, WebkitMaskImage: feather }}>
          <Particles kind={a.particles} />
        </div>
      )}
      <div className="relative px-safe pb-[clamp(2.5rem,7vh,4.5rem)]" style={{ paddingTop: `calc(${length} + 1rem)` }}>
        {children}
      </div>
    </div>
  )
}
