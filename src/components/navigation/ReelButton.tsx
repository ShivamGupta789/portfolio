import { useRef } from 'react'
import { Label } from '@/components/ui/Typography'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { cn } from '@/lib/cn'
import { ScrollTrigger, useGSAP } from '@/lib/gsap'

interface ReelButtonProps {
  menuOpen: boolean
  onOpenMenu: () => void
}

/** Five sprocket holes around the hub, evenly spaced. */
const HOLES = Array.from({ length: 5 }, (_, i) => {
  const a = (i / 5) * Math.PI * 2 - Math.PI / 2
  return { cx: 16 + Math.cos(a) * 5.4, cy: 16 + Math.sin(a) * 5.4 }
})

/**
 * The scene-selection button: a film reel that turns as the story scrolls, inside a ring
 * that fills with progress through the whole story. Scroll progress goes straight to a
 * CSS variable (no React re-render per frame). Hover nudges the reel one hole forward.
 * Reduced motion: the reel stays still; the progress ring (information, not motion) remains.
 */
export function ReelButton({ menuOpen, onOpenMenu }: ReelButtonProps) {
  const ref = useRef<HTMLButtonElement>(null)
  const reduced = useReducedMotion()

  useGSAP(
    () => {
      const el = ref.current
      if (!el) return
      ScrollTrigger.create({
        start: 0,
        end: 'max',
        onUpdate: (self) => el.style.setProperty('--reel', self.progress.toFixed(4)),
      })
    },
    { scope: ref },
  )

  return (
    <button
      ref={ref}
      type="button"
      onClick={onOpenMenu}
      aria-expanded={menuOpen}
      aria-controls="chapter-menu"
      className="group pointer-events-auto -mr-2 flex min-h-11 min-w-11 items-center justify-center gap-3 px-2"
    >
      <Label tone="default" className="hidden text-current sm:inline">
        Scenes
      </Label>
      <svg aria-hidden viewBox="0 0 32 32" className="size-8 overflow-visible" fill="none" stroke="currentColor">
        {/* Progress through the whole story, starting at twelve o'clock. */}
        <circle cx="16" cy="16" r="15" strokeWidth="1" opacity="0.22" />
        <circle
          cx="16"
          cy="16"
          r="15"
          strokeWidth="1.25"
          pathLength={1}
          strokeDasharray="1 2"
          transform="rotate(-90 16 16)"
          style={{ strokeDashoffset: 'calc(1 - var(--reel, 0))' }}
        />
        {/* The reel: turns two full revolutions over the story; hover advances one hole. */}
        <g
          className={cn(
            'origin-center [transform-box:fill-box]',
            !reduced && 'transition-[rotate] duration-(--duration-slow) ease-out group-hover:rotate-[72deg] group-focus-visible:rotate-[72deg]',
          )}
        >
          <g
            className="origin-center [transform-box:fill-box]"
            style={reduced ? undefined : { transform: 'rotate(calc(var(--reel, 0) * 720deg))' }}
          >
            <circle cx="16" cy="16" r="10" strokeWidth="1.25" />
            {HOLES.map((h) => (
              <circle key={`${h.cx}-${h.cy}`} cx={h.cx} cy={h.cy} r="1.9" strokeWidth="1" />
            ))}
            <circle cx="16" cy="16" r="1.1" fill="currentColor" stroke="none" />
          </g>
        </g>
      </svg>
      <span className="sr-only sm:hidden">Open scene selection</span>
    </button>
  )
}
