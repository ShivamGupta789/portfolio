import type { CSSProperties } from 'react'
import { cn } from '@/lib/cn'
import { line } from './svg'

const C = { x: 320, y: 210 }

/** The four earlier motifs, in miniature, with where they start (scattered) before converging. */
const MOTIFS = [
  { key: 'languages', x: 110, y: 80, from: [-120, -50] },
  { key: 'builders', x: 530, y: 80, from: [120, -50] },
  { key: 'intelligence', x: 110, y: 340, from: [-120, 50] },
  { key: 'data', x: 530, y: 340, from: [120, 50] },
] as const

function Motif({ kind }: { kind: (typeof MOTIFS)[number]['key'] }) {
  switch (kind) {
    case 'languages': // the box model
      return (
        <>
          <path d="M -34 -28 H 34 V 28 H -34 Z" {...line} strokeOpacity="0.45" />
          <path d="M -20 -16 H 20 V 16 H -20 Z" {...line} />
          <rect x="-8" y="-6" width="16" height="12" fill="currentColor" fillOpacity="0.3" />
        </>
      )
    case 'builders': // stacked layers
      return (
        <>
          {[-26, -4, 18].map((y, i) => (
            <path key={y} d={`M -34 ${y} h 68 v 14 h -68 Z`} {...line} strokeOpacity={0.5 + i * 0.25} />
          ))}
        </>
      )
    case 'intelligence': // a hub and its connections
      return (
        <>
          {[0, 60, 120, 180, 240, 300].map((a) => {
            const r = (a * Math.PI) / 180
            return (
              <g key={a}>
                <path d={`M 0 0 L ${Math.cos(r) * 30} ${Math.sin(r) * 30}`} {...line} strokeOpacity="0.5" />
                <circle cx={Math.cos(r) * 30} cy={Math.sin(r) * 30} r="2.4" fill="currentColor" />
              </g>
            )
          })}
          <circle r="9" {...line} fill="var(--color-canvas)" />
        </>
      )
    case 'data': // an organised grid with a pattern
      return (
        <>
          {Array.from({ length: 16 }, (_, i) => (
            <circle
              key={i}
              cx={-27 + (i % 4) * 18}
              cy={-27 + Math.floor(i / 4) * 18}
              r={i === 12 || i === 9 || i === 6 || i === 3 ? 3.6 : 1.8}
              fill="currentColor"
              fillOpacity={i === 12 || i === 9 || i === 6 || i === 3 ? 1 : 0.4}
            />
          ))}
        </>
      )
  }
}

/**
 * Scene 06 visual: the four motifs converge and connect through one centre — where
 * the tools meet the idea. Outer <g data-c="motif"> wrappers are GSAP-owned; the
 * resting DOM state is the finished, connected composition.
 */
export function ConnectedToolkit({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 640 420" className={cn('overflow-visible text-accent', className)}>
      {MOTIFS.map((m, i) => (
        <g key={m.key}>
          <path data-c="link" d={`M ${m.x} ${m.y} L ${C.x} ${C.y}`} {...line} strokeOpacity="0.45" />
          <path
            className="toolkit-pulse"
            d={`M ${m.x} ${m.y} L ${C.x} ${C.y}`}
            {...line}
            strokeWidth={2}
            style={{ '--pulse-duration': '3.4s', '--pulse-delay': `${-i * 0.85}s` } as CSSProperties}
          />
        </g>
      ))}

      <g data-c="centre">
        <circle cx={C.x} cy={C.y} r="64" {...line} strokeOpacity="0.2" />
        <circle cx={C.x} cy={C.y} r="40" {...line} fill="var(--color-canvas)" strokeOpacity="0.7" />
        <rect x={C.x - 9} y={C.y - 9} width="18" height="18" transform={`rotate(45 ${C.x} ${C.y})`} {...line} />
        <circle cx={C.x} cy={C.y} r="3" fill="currentColor" />
      </g>

      {MOTIFS.map((m) => (
        <g key={m.key} data-c="motif" data-fx={m.from[0]} data-fy={m.from[1]}>
          <g transform={`translate(${m.x} ${m.y})`}>
            <circle r="52" fill="var(--color-canvas)" />
            <Motif kind={m.key} />
          </g>
        </g>
      ))}
    </svg>
  )
}
