/** Shared helpers for the chapter's SVG visuals. */

/** Hairline stroke that can be drawn in (pathLength="1"). */
export const line = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1,
  vectorEffect: 'non-scaling-stroke',
  pathLength: 1,
} as const

/** Deterministic pseudo-random in [0, 1) — stable across renders. */
export const rand = (seed: number) => {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453
  return x - Math.floor(x)
}
