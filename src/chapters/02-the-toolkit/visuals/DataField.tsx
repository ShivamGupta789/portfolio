import type { CSSProperties } from 'react'
import { cn } from '@/lib/cn'
import { CodeLine } from '../components/Code'
import type { Token } from './code-tokens'
import { GROUPED, RAW, RAW_MOVES, rowY, SCALED } from './geometry'
import { caps, line, MONO } from './svg'

/**
 * Scene 05 visual — a small analysis, run for real on a toy table (illustrative values,
 * no real dataset or findings). Every number is consistent with the code shown:
 *   pandas    read_csv → dropna() removes the two rows with NaN → groupby("region").sum()
 *             gives East 9 · North 12 · South 18 (groupby sorts its keys)
 *   NumPy     to_numpy() → one vectorised division: [9, 12, 18] / 18 → [0.5, 0.67, 1.0]
 *   Analytics the scaled totals as a chart, and the insight they show
 * The DOM default is the finished state (grouped table, scaled array, chart). The raw rows
 * exist only for the animation (animations/data.ts) and rest invisible.
 */

const SCRIPT: { tool: 'pandas' | 'numpy'; tokens: Token[] }[] = [
  { tool: 'pandas', tokens: ['df = pd.', ['read_csv', 'f'], '(', ['"data.csv"', 's'], ')'] },
  { tool: 'pandas', tokens: ['df = df.', ['dropna', 'f'], '()'] },
  { tool: 'pandas', tokens: ['totals = df.', ['groupby', 'f'], '(', ['"region"', 's'], ')[', ['"units"', 's'], '].', ['sum', 'f'], '()'] },
  { tool: 'numpy', tokens: ['arr = totals.', ['to_numpy', 'f'], '()'] },
  { tool: 'numpy', tokens: ['scaled = (arr / arr.', ['max', 'f'], '()).', ['round', 'f'], '(', ['2', 'n'], ')'] },
]

const td = { fontFamily: MONO, fontSize: 11.5 } as const
/**
 * Two arrangements of the same diagram: wide (sections side by side) and compact for
 * phones (stacked, so the code stays at a readable size). Only positions differ.
 */
const LAYOUTS = {
  wide: { w: 560, h: 500, numpy: { x: 262, y: 134 }, chart: { y: 326, base: 470, x0: 70, step: 170 } },
  compact: { w: 360, h: 690, numpy: { x: 0, y: 346 }, chart: { y: 470, base: 650, x0: 20, step: 120 } },
} as const
const BAR_MAX = 96

export function DataField({ lit, compact = false, className }: { lit: string | null; compact?: boolean; className?: string }) {
  const L = LAYOUTS[compact ? 'compact' : 'wide']
  const BASE = L.chart.base
  const last = L.chart.x0 + (GROUPED.length - 1) * L.chart.step
  const emphasis = (id: string): CSSProperties => ({ opacity: lit === null ? 1 : lit === id ? 1 : 0.25 })

  return (
    <svg aria-hidden viewBox={`0 0 ${L.w} ${L.h}`} className={cn('overflow-visible text-accent', className)}>
      {/* The script, line by line */}
      {SCRIPT.map((l, i) => (
        <g key={i} className="toolkit-lit" style={emphasis(l.tool)}>
          <CodeLine hook="script" x={0} y={18 + i * 20} size={12} tokens={l.tokens} />
        </g>
      ))}

      {/* ── pandas: the DataFrame ── */}
      <g className="toolkit-lit" style={emphasis('pandas')}>
        <text x="0" y="134" {...caps}>
          PANDAS · DATAFRAME
        </text>
        <text x="8" y="154" {...td} fill="var(--color-fg-muted)">
          region
        </text>
        <text x="200" y="154" textAnchor="end" {...td} fill="var(--color-fg-muted)">
          units
        </text>
        <path d="M 0 162 H 210" {...line} strokeOpacity="0.5" />

        {RAW.map(([region, units], i) => (
          <g key={i} data-d="raw" data-drop={RAW_MOVES[i]?.drop || undefined} opacity="0">
            <text x="8" y={rowY(i)} {...td} fill={region ? 'var(--color-fg)' : 'currentColor'}>
              {region ?? 'NaN'}
            </text>
            <text x="200" y={rowY(i)} textAnchor="end" {...td} fill={units === null ? 'currentColor' : 'var(--color-fg)'}>
              {units ?? 'NaN'}
            </text>
            {RAW_MOVES[i]?.drop && <path data-d="strike" d={`M 0 ${rowY(i) - 4} H 210`} {...line} />}
          </g>
        ))}
        {GROUPED.map(([region, total], i) => (
          <g key={region} data-d="group">
            <text x="8" y={rowY(i)} {...td} fill="var(--color-fg)">
              {region}
            </text>
            <text x="200" y={rowY(i)} textAnchor="end" {...td} fill="currentColor">
              {total}
            </text>
          </g>
        ))}
      </g>

      {/* ── NumPy: one vectorised operation on the whole array ── */}
      <g className="toolkit-lit" style={emphasis('numpy')}>
        <text x={L.numpy.x} y={L.numpy.y} {...caps}>
          NUMPY · ARRAY
        </text>
        {GROUPED.map(([, total], i) => {
          const x = L.numpy.x + i * 98
          return (
            <g key={i} data-d="cell">
              <rect x={x} y={L.numpy.y + 12} width="86" height="34" fill="none" stroke="currentColor" strokeOpacity="0.6" vectorEffect="non-scaling-stroke" />
              <text data-d="old" x={x + 43} y={L.numpy.y + 34} textAnchor="middle" {...td} fill="var(--color-fg)" opacity="0">
                {total}
              </text>
              <text data-d="new" x={x + 43} y={L.numpy.y + 34} textAnchor="middle" {...td} fill="currentColor">
                {SCALED[i]}
              </text>
            </g>
          )
        })}
        <text data-d="op" x={L.numpy.x} y={L.numpy.y + 70} {...td} fontSize={10.5} fill="var(--color-fg-muted)">
          ÷ arr.max() → every element at once
        </text>
      </g>

      {/* ── Analytics: what the numbers say ── */}
      <g className="toolkit-lit" style={emphasis('analytics')}>
        <text x="0" y={L.chart.y} {...caps}>
          ANALYTICS
        </text>
        <path d={`M 0 ${BASE} H ${L.w}`} {...line} strokeOpacity="0.5" />
        {GROUPED.map(([region], i) => {
          const h = Number(SCALED[i]) * BAR_MAX
          const x = L.chart.x0 + i * L.chart.step
          const top = i === GROUPED.length - 1
          return (
            <g key={region}>
              <rect
                data-d="bar"
                x={x}
                y={BASE - h}
                width="80"
                height={h}
                fill={top ? 'currentColor' : 'var(--color-fg)'}
                fillOpacity={top ? 0.85 : 0.22}
              />
              <text data-d="bar-label" x={x + 40} y={BASE - h - 8} textAnchor="middle" {...td} fontSize={10.5} fill="var(--color-fg-muted)">
                {SCALED[i]}
              </text>
              <text data-d="bar-label" x={x + 40} y={BASE + 18} textAnchor="middle" {...td} fill="var(--color-fg)">
                {region}
              </text>
            </g>
          )
        })}
        <g data-d="insight">
          <path d={`M ${last + 10} ${BASE - BAR_MAX - 30} H ${last + 60} V ${BASE - BAR_MAX - 22}`} {...line} strokeOpacity="0.8" />
          <text x={last + 4} y={BASE - BAR_MAX - 26} textAnchor="end" {...td} fontSize={11} fill="currentColor">
            South leads: highest total
          </text>
        </g>
      </g>
    </svg>
  )
}
