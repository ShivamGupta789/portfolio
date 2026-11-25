/**
 * The gold line, one short segment per scene. Each bends differently — "growth is rarely
 * a straight line" — and every segment starts and ends at the rail's centre, so stacked
 * scenes read as one continuous line while each draws independently.
 *
 * Paths are built in real pixels for the measured rail (no viewBox scaling, no
 * non-scaling-stroke), so pathLength="1" dash drawing stays exact at any size.
 * The rail's width sets the bend: wide on desktop, simpler on tablet, and on phones a
 * nearly straight rail with small, intentional kinks.
 */
export type LineShape = 'enter' | 'rise' | 'detour' | 'loop' | 'develop'

const f = (n: number) => Math.round(n * 10) / 10

export function linePath(shape: LineShape, w: number, h: number): string {
  if (w <= 0 || h <= 0) return ''
  const cx = w / 2
  // Bend amplitude: proportional on wider rails; a few pixels on the phone rail.
  const A = w >= 48 ? w * 0.36 : 4
  const p = (x: number, y: number) => `${f(x)} ${f(y)}`
  const c = (x1: number, y1: number, x2: number, y2: number, x: number, y: number) => `C ${p(x1, y1)}, ${p(x2, y2)}, ${p(x, y)}`

  switch (shape) {
    // Enters from the left edge, wavers, settles on the rail.
    case 'enter':
      return [`M ${p(0, h * 0.1)}`, c(cx, h * 0.12, cx + A, h * 0.3, cx + A * 0.4, h * 0.5), c(cx - A * 0.2, h * 0.68, cx - A * 0.6, h * 0.82, cx, h)].join(' ')
    // A slow rise: an unhurried S, never straight.
    case 'rise':
      return [`M ${p(cx, 0)}`, c(cx + A * 0.8, h * 0.22, cx - A, h * 0.46, cx - A * 0.25, h * 0.68), c(cx + A * 0.45, h * 0.86, cx, h * 0.92, cx, h)].join(' ')
    // A detour: the line steps sideways out of its course, then returns.
    case 'detour': {
      const r = Math.min(A, 40)
      return [
        `M ${p(cx, 0)}`,
        `L ${p(cx, h * 0.28)}`,
        c(cx, h * 0.28 + r, cx + A, h * 0.28, cx + A, h * 0.28 + r * 1.4),
        `L ${p(cx + A, h * 0.66)}`,
        c(cx + A, h * 0.66 + r * 1.4, cx, h * 0.66 + r * 0.4, cx, h * 0.66 + r * 1.6),
        `L ${p(cx, h)}`,
      ].join(' ')
    }
    // Repetition: one loop back on itself, then onward.
    case 'loop': {
      const r = Math.max(6, Math.min(A * 0.9, 34))
      const y = h * 0.42
      return [
        `M ${p(cx, 0)}`,
        `L ${p(cx, y)}`,
        c(cx, y + r * 1.3, cx + r * 1.6, y + r * 1.2, cx + r * 1.4, y),
        c(cx + r * 1.2, y - r * 1.1, cx - r * 0.7, y - r * 0.4, cx - r * 0.2, y + r * 0.9),
        c(cx + r * 0.1, y + r * 1.7, cx, y + r * 2.4, cx, y + r * 3.2),
        `L ${p(cx, h)}`,
      ].join(' ')
    }
    // A long, easy drift into the light — and it doesn't settle: it ends off-centre, still moving.
    case 'develop':
      return [`M ${p(cx, 0)}`, c(cx - A, h * 0.3, cx + A, h * 0.62, cx + A * 0.3, h)].join(' ')
  }
}
