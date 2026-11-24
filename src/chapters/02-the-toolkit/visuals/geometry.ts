/** Shared geometry between the Toolkit visuals and their animations. */

/** Box-model geometry: content box, then padding (16px) and margin (24px) around it, scaled. */
export const BOX = {
  content: { x: 240, y: 74, width: 84, height: 44 },
  border: { x: 226, y: 60, width: 112, height: 72 },
  margin: { x: 208, y: 42, width: 148, height: 108 },
} as const

/* Builders (viewBox 480 × 600). */
export const X = 20
export const W = 340
export const UI = { y: 24, h: 150 }
export const API = { y: 234, h: 116 }
export const DATA = { y: 410, h: 150 }
/** Request travels down the left lane, the response comes back up the right one. */
export const LANE = { req: 160, res: 240 } as const
export const GAPS = { upper: [UI.y + UI.h, API.y], lower: [API.y + API.h, DATA.y] } as const

/* Data (viewBox 560 × 500). */
/** Raw rows: [region, units]; null is a missing value. */
export const RAW: readonly (readonly [string | null, number | null])[] = [
  ['North', 5],
  ['South', 10],
  ['East', null],
  ['North', 7],
  [null, 4],
  ['South', 8],
  ['East', 9],
]
export const GROUPED = [
  ['East', 9],
  ['North', 12],
  ['South', 18],
] as const
export const SCALED = ['0.5', '0.67', '1.0'] as const

const ROW0 = 176
const RH = 20
export const rowY = (i: number) => ROW0 + i * RH

/** Where each raw row moves: after dropna (survivors close ranks), then into its group's row. */
export const RAW_MOVES = (() => {
  let kept = 0
  return RAW.map(([region, units], i) => {
    const drop = region === null || units === null
    const cleanIndex = drop ? -1 : kept++
    const groupIndex = GROUPED.findIndex(([g]) => g === region)
    return { drop, clean: drop ? 0 : (cleanIndex - i) * RH, group: (groupIndex - i) * RH }
  })
})()

/* Intelligence — the classifier's final decision boundary (it turns about its own centre). */
export const BOUNDARY = { x1: 24, y1: 64, x2: 286, y2: 226 }
