/** Small shared helpers for the chapter's SVG visuals. */

/** Deterministic pseudo-random in [0, 1) — stable across renders. */
export const rand = (seed: number) => {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453
  return x - Math.floor(x)
}

/** Hairline stroke that can be drawn in (pathLength="1"). */
export const line = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1,
  vectorEffect: 'non-scaling-stroke',
  pathLength: 1,
} as const

/** React's useId() output contains characters that break url(#…) references. */
export const svgId = (reactId: string) => `tk${reactId.replace(/[^a-zA-Z0-9_-]/g, '')}`

/** Monospace for code inside the diagrams — the system mono stack, so no font is downloaded. */
export const MONO = "ui-monospace, 'SF Mono', SFMono-Regular, Menlo, Consolas, 'Liberation Mono', monospace"

/** Approximate advance of one monospace character at `size` px (for indentation). */
export const ch = (size: number) => size * 0.6

/** Small-caps editorial label inside a diagram. */
export const caps = {
  fill: 'currentColor',
  fontSize: 10,
  letterSpacing: 2.6,
  fontFamily: 'var(--font-label)',
  fontWeight: 600,
} as const
