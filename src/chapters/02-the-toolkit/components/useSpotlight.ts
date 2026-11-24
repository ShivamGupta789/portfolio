import { useState, type FocusEvent, type PointerEvent } from 'react'

/**
 * Which tool in a scene is "lit". Descriptions are always rendered and readable —
 * the spotlight only adds emphasis and lights the tool's counterpart in the visual.
 *
 * Priority: mouse hover → keyboard focus → pinned selection (click / tap / Enter /
 * Space) → the entry currently crossing the viewport (set by the scene's ScrollTrigger;
 * never set under reduced motion).
 */
export function useSpotlight() {
  const [hovered, setHovered] = useState<string | null>(null)
  const [focused, setFocused] = useState<string | null>(null)
  const [selected, setSelected] = useState<string | null>(null)
  const [current, setCurrent] = useState<string | null>(null)

  const lit = hovered ?? focused ?? selected ?? current

  /** Pointer handlers for the whole entry (touch is handled by click, not hover). */
  const hoverProps = (id: string) => ({
    onPointerEnter: (e: PointerEvent) => {
      if (e.pointerType === 'mouse') setHovered(id)
    },
    onPointerLeave: (e: PointerEvent) => {
      if (e.pointerType === 'mouse') setHovered((h) => (h === id ? null : h))
    },
  })

  /** Props for the entry's toggle button. */
  const buttonProps = (id: string) => ({
    'aria-pressed': selected === id,
    onClick: () => setSelected((s) => (s === id ? null : id)),
    // Only keyboard focus previews; a mouse click's focus shouldn't pin the light.
    onFocus: (e: FocusEvent<HTMLElement>) => {
      if (e.currentTarget.matches(':focus-visible')) setFocused(id)
    },
    onBlur: () => setFocused((f) => (f === id ? null : f)),
  })

  return { lit, selected, setCurrent, hoverProps, buttonProps }
}

export type Spotlight = ReturnType<typeof useSpotlight>
