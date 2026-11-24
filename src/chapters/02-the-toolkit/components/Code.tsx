import { lineLength, type Role, type Token } from '../visuals/code-tokens'
import { ch, MONO } from '../visuals/svg'

/**
 * Syntax colours stay inside the chapter's palette (champagne / ivory / ash) —
 * highlighting by weight of tone, not by rainbow.
 */
const FILL: Record<Role, string> = {
  k: 'var(--color-accent)', // keyword
  s: 'var(--color-fg-muted)', // string
  n: 'var(--color-accent)', // number
  f: 'var(--color-fg)', // function / name
  c: 'var(--color-fg-muted)', // comment / prompt
  p: 'var(--color-fg)', // plain
}

interface CodeLineProps {
  x: number
  y: number
  tokens: readonly Token[]
  /** Indentation in characters. */
  indent?: number
  size?: number
  /** Animation hook (GSAP types the line in by clip-path). */
  hook?: string
  opacity?: number
}

/**
 * One line of real, correct code as SVG text. It sits inside an aria-hidden diagram:
 * the meaning is carried by the visible tool descriptions, so screen readers aren't
 * read code fragments.
 */
export function CodeLine({ x, y, tokens, indent = 0, size = 12, hook, opacity }: CodeLineProps) {
  return (
    <text
      data-code={hook}
      data-chars={lineLength(tokens)}
      x={x + indent * ch(size)}
      y={y}
      fontFamily={MONO}
      fontSize={size}
      opacity={opacity}
      style={{ whiteSpace: 'pre' }}
    >
      {tokens.map((t, i) => {
        const [text, role] = typeof t === 'string' ? [t, 'p' as const] : t
        return (
          <tspan key={i} fill={FILL[role]} fillOpacity={role === 'c' ? 0.75 : role === 'p' ? 0.85 : 1}>
            {text}
          </tspan>
        )
      })}
    </text>
  )
}
