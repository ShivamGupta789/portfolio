/** Ink strokes (viewBox units). Hand-drawn shapes with a little unevenness. */
export const INK = {
  /** Flourish under the chapter title. */
  flourish: { viewBox: '0 0 600 40', d: 'M 2 26 C 70 30, 120 8, 190 18 C 250 27, 290 34, 352 20 C 410 7, 470 12, 520 22 C 552 28, 578 24, 598 14' },
  /** Underline for a poem title. */
  underline: { viewBox: '0 0 300 16', d: 'M 2 10 C 60 6, 110 13, 170 8 C 220 4, 262 9, 298 6' },
  /** The coda's trailing line — it fades rather than ends. */
  trail: { viewBox: '0 0 240 12', d: 'M 2 6 C 50 4, 100 9, 150 6 C 190 4, 218 7, 238 6' },
} as const
