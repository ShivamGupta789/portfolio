import { line } from './svg'

/** A schematic line: horizontal and 45° runs, like a transit map. */
const STATIONS = [
  { x: 24, y: 320 },
  { x: 126, y: 320 },
  { x: 190, y: 256 },
  { x: 306, y: 256 },
  { x: 370, y: 192 },
  { x: 474, y: 192 },
  { x: 536, y: 130 },
] as const
/** Illustrative loads (0–1) — shapes only, not project data. */
const LOADS = [0.35, 0.6, 0.85, 0.45, 1, 0.7, 0.4] as const
const PATH = STATIONS.map((s, i) => `${i ? 'L' : 'M'} ${s.x} ${s.y}`).join(' ')
const BAR = 92

/**
 * Scene 04 visual (decorative, illustrative): one continuous metro line, its stations,
 * passenger flow as pulses along the track, and a forecast-style load above each station.
 * Each stop (station + its load) is one group, so nothing appears without its station.
 */
export function MetroLine() {
  return (
    <svg aria-hidden viewBox="0 0 560 360" className="w-full overflow-visible text-accent">
      {/* Track, one segment per hop, so it can be drawn station by station */}
      {STATIONS.slice(1).map((s, i) => {
        const from = STATIONS[i]!
        // No non-scaling stroke here: with it, browsers measure dashes in screen space and
        // the normalised pathLength draw would start mid-segment.
        return <path key={i} data-m="segment" d={`M ${from.x} ${from.y} L ${s.x} ${s.y}`} fill="none" stroke="currentColor" strokeWidth={3} pathLength={1} />
      })}
      <path className="creations-pulse" d={PATH} {...line} stroke="var(--color-fg)" strokeWidth={3} strokeLinejoin="round" />
      <path className="creations-pulse" d={PATH} {...line} stroke="var(--color-fg)" strokeWidth={3} strokeLinejoin="round" style={{ animationDelay: '-2.6s' }} />

      {/* Each stop: its forecast load (track + level) and the station, appearing together */}
      {STATIONS.map((s, i) => {
        const h = (LOADS[i] ?? 0) * BAR
        return (
          <g key={i} data-m="stop">
            <path d={`M ${s.x} ${s.y - 18} V ${s.y - 18 - BAR}`} stroke="var(--color-fg)" strokeOpacity="0.08" strokeWidth="10" vectorEffect="non-scaling-stroke" />
            <rect data-m="load" x={s.x - 5} y={s.y - 18 - h} width="10" height={h} fill="currentColor" fillOpacity={0.25 + (LOADS[i] ?? 0) * 0.6} />
            <circle data-m="station" cx={s.x} cy={s.y} r="8" fill="var(--color-canvas)" stroke="currentColor" strokeWidth="2" vectorEffect="non-scaling-stroke" />
          </g>
        )
      })}

      <text x="24" y="352" fill="var(--color-fg-muted)" fontFamily="var(--font-label)" fontSize="12" letterSpacing="2.5">
        STATIONS · FORECAST LOAD
      </text>
    </svg>
  )
}
