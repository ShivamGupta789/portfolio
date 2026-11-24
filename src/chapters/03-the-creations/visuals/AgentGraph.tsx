import type { Basis, Component } from '../creations.content'
import { DISPATCH, NODES } from './agent-layout'
import { line } from './svg'

const R = 30

function Node({ id, basis, lit }: { id: string; basis: Basis; lit: boolean }) {
  const n = NODES[id]
  if (!n) return null
  const hub = id === 'orchestration'
  const r = hub ? 44 : R
  return (
    <g data-a="node" data-node={id} className="creations-lit">
      {lit && <circle cx={n.x} cy={n.y} r={r + 9} fill="none" stroke="currentColor" strokeOpacity="0.5" vectorEffect="non-scaling-stroke" />}
      <circle
        cx={n.x}
        cy={n.y}
        r={r}
        fill={basis === 'built' ? 'currentColor' : 'var(--color-canvas)'}
        fillOpacity={basis === 'built' ? 0.16 : 1}
        stroke="currentColor"
        strokeWidth={hub ? 1.5 : 1}
        strokeDasharray={basis === 'designed' ? '5 5' : undefined}
        vectorEffect="non-scaling-stroke"
      />
      {basis === 'built' && <circle cx={n.x} cy={n.y} r="5" fill="currentColor" />}
      {basis === 'in-progress' && <path d={`M ${n.x} ${n.y - 9} A 9 9 0 0 1 ${n.x} ${n.y + 9} Z`} fill="currentColor" />}
      <text x={n.x} y={n.y + r + 22} textAnchor="middle" fill="var(--color-fg)" fontFamily="var(--font-label)" fontSize="14" fontWeight="600" letterSpacing="2">
        {n.short.toUpperCase()}
      </text>
    </g>
  )
}

/**
 * Scene 02 visual (decorative — the component list carries the meaning): AgentForge's
 * architecture as it exists in the code. The planner hands an execution plan to a
 * LangGraph supervisor, which dispatches ready tasks to each agent around a shared state.
 * Node style mirrors each component's basis; a task token travels the dispatch path.
 */
export function AgentGraph({ components, active }: { components: readonly Component[]; active: string | null }) {
  const basis = (id: string) => components.find((c) => c.id === id)?.basis ?? 'designed'
  const hub = NODES.orchestration!
  const planner = NODES.planner!
  const roadmaps = NODES.roadmaps!

  return (
    <svg aria-hidden viewBox="0 0 560 560" className="w-full overflow-visible text-accent">
      {/* The incoming task */}
      <path data-a="edge" d={`M ${planner.x} 0 V ${planner.y - R - 4}`} {...line} strokeOpacity="0.6" />
      <text x={planner.x + 10} y="14" fill="var(--color-fg-muted)" fontFamily="var(--font-label)" fontSize="12" letterSpacing="2">
        TASK
      </text>

      {/* Shared state: one typed state every agent reads and writes. */}
      <circle data-a="state" cx={hub.x} cy={hub.y} r="142" {...line} strokeOpacity="0.35" strokeDasharray="2 6" />
      <text x={hub.x + 92} y={hub.y - 118} textAnchor="start" fill="var(--color-fg-muted)" fontFamily="var(--font-label)" fontSize="12" letterSpacing="2.5">
        SHARED STATE
      </text>

      {/* Planner → supervisor, then supervisor ↔ agents */}
      <path data-a="edge" d={`M ${planner.x} ${planner.y + R} V ${hub.y - 44}`} {...line} strokeOpacity="0.8" />
      {DISPATCH.map((id) => {
        const n = NODES[id]!
        return <path key={id} data-a="edge" d={`M ${hub.x} ${hub.y} L ${n.x} ${n.y}`} {...line} strokeOpacity="0.45" />
      })}
      {/* Designed only: roadmap output from the plan */}
      <path data-a="edge" d={`M ${planner.x + R} ${planner.y} H ${roadmaps.x - R}`} fill="none" stroke="currentColor" strokeOpacity="0.5" strokeDasharray="4 5" vectorEffect="non-scaling-stroke" />

      {Object.keys(NODES).map((id) => (
        <Node key={id} id={id} basis={basis(id)} lit={active === id} />
      ))}

      {/* The task token (hidden at rest; animated along the dispatch path). */}
      <circle data-a="token" cx={planner.x} cy={planner.y} r="7" fill="var(--color-fg)" opacity="0" />
    </svg>
  )
}
