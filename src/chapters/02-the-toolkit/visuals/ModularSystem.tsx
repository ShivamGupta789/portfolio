import type { CSSProperties } from 'react'
import { cn } from '@/lib/cn'
import { CodeLine } from '../components/Code'
import { API, DATA, GAPS, LANE, UI, W, X } from './geometry'
import { caps, line, MONO } from './svg'

type ModuleId = 'ui' | 'api' | 'data' | 'git'

/** Which part of the system each builder lights. */
const MODULE_FOR: Record<string, ModuleId> = { react: 'ui', fastapi: 'api', mysql: 'data', git: 'git' }


const small = { fontFamily: MONO, fontSize: 11 } as const

/**
 * Scene 03 visual — one real full-stack request, as an illustrative architecture (not a
 * specific project):
 *   React renders <ProjectList> → GET /projects → a FastAPI route → SELECT on a MySQL
 *   table → rows come back as JSON → the cards render. Git runs alongside: a feature
 *   branch is committed to and merged into main.
 * The DOM default is the finished state (reduced motion); animations/builders.ts plays the
 * assembly and the request on scroll. Outer data-b="module" groups are GSAP-owned; inner
 * .toolkit-lit groups are CSS-owned spotlight emphasis.
 */
export function ModularSystem({ lit, className }: { lit: string | null; className?: string }) {
  const active = lit ? MODULE_FOR[lit] : undefined
  const emphasis = (id: ModuleId): CSSProperties => ({ opacity: active === undefined ? 0.9 : active === id ? 1 : 0.3 })
  const fill = (id: ModuleId) => (active === id ? 0.07 : 0)
  const frame = (id: ModuleId, { y, h }: { y: number; h: number }) => (
    <path data-b="frame" d={`M ${X} ${y} h ${W} v ${h} h ${-W} Z`} {...line} fill="currentColor" fillOpacity={fill(id)} className="toolkit-lit" />
  )

  return (
    <svg aria-hidden viewBox="0 0 480 600" className={cn('overflow-visible text-accent', className)}>
      <Lanes />

      {/* ── Interface: the component tree and what it renders ── */}
      <g data-b="module">
        <g className="toolkit-lit" style={emphasis('ui')}>
          {frame('ui', UI)}
          <text x={X + 16} y={UI.y + 22} {...caps}>
            UI · REACT
          </text>
          <CodeLine x={X + 16} y={UI.y + 50} size={12.5} tokens={[['<App>', 'k']]} />
          <CodeLine x={X + 16} y={UI.y + 70} size={12.5} indent={2} tokens={[['<ProjectList>', 'k']]} />
          {[0, 1, 2].map((i) => (
            <CodeLine key={i} x={X + 16} y={UI.y + 90 + i * 18} size={12.5} indent={4} tokens={[['<ProjectCard', 'k'], ' ', ['/>', 'k']]} />
          ))}
          {/* The rendered page */}
          <path data-b="detail" d={`M 200 ${UI.y + 16} h 144 v 120 h -144 Z`} {...line} strokeOpacity="0.55" />
          <path data-b="detail" d={`M 200 ${UI.y + 30} h 144`} {...line} strokeOpacity="0.35" />
          {[0, 1, 2].map((i) => (
            <circle key={i} cx={208 + i * 7} cy={UI.y + 23} r="1.8" fill="currentColor" fillOpacity="0.5" />
          ))}
          {[0, 1, 2].map((i) => {
            const cy = UI.y + 38 + i * 32
            return (
              <g key={i}>
                <path data-b="detail" d={`M 208 ${cy} h 128 v 26 h -128 Z`} {...line} strokeOpacity="0.45" />
                {/* Filled in when the response arrives. */}
                <g data-b="card-fill">
                  <rect x="216" y={cy + 7} width={72 - i * 10} height="4" fill="var(--color-fg)" fillOpacity="0.8" />
                  <rect x="216" y={cy + 16} width="40" height="3" fill="currentColor" fillOpacity="0.6" />
                </g>
              </g>
            )
          })}
        </g>
      </g>

      {/* ── API: the FastAPI route that handles the request ── */}
      <g data-b="module">
        <g className="toolkit-lit" style={emphasis('api')}>
          {frame('api', API)}
          <text x={X + 16} y={API.y + 22} {...caps}>
            API · FASTAPI
          </text>
          {[0, 2].map((i) => (
            <rect key={i} data-b="hl" x={X + 10} y={API.y + 36 + i * 22} width={W - 20} height="20" fill="currentColor" fillOpacity="0.12" opacity="0" />
          ))}
          <CodeLine x={X + 16} y={API.y + 50} size={13} tokens={[['@app', 'k'], '.', ['get', 'f'], '(', ['"/projects"', 's'], ')']} />
          <CodeLine x={X + 16} y={API.y + 72} size={13} tokens={[['def', 'k'], ' ', ['list_projects', 'f'], '():']} />
          <CodeLine x={X + 16} y={API.y + 94} size={13} indent={4} tokens={[['return', 'k'], ' ', ['get_projects', 'f'], '(db)']} />
        </g>
      </g>

      {/* ── Data: the MySQL table the query reads ── */}
      <g data-b="module">
        <g className="toolkit-lit" style={emphasis('data')}>
          {frame('data', DATA)}
          <text x={X + 16} y={DATA.y + 22} {...caps}>
            DATA · MYSQL
          </text>
          <text x={X + W - 16} y={DATA.y + 22} textAnchor="end" {...small} fill="var(--color-fg-muted)">
            TABLE projects
          </text>
          {(
            [
              ['id', 36],
              ['title', 84],
              ['created_at', 224],
            ] as const
          ).map(([name, x]) => (
            <text key={name} x={X + x - 8} y={DATA.y + 52} {...small} fill="var(--color-fg-muted)">
              {name}
            </text>
          ))}
          <path data-b="detail" d={`M ${X + 16} ${DATA.y + 60} H ${X + W - 16}`} {...line} strokeOpacity="0.5" />
          {[0, 1, 2].map((i) => {
            const y = DATA.y + 82 + i * 22
            return (
              <g key={i}>
                <rect data-b="row-hl" x={X + 16} y={y - 14} width={W - 32} height="20" fill="currentColor" fillOpacity="0.12" opacity="0" />
                <text x={X + 28} y={y} {...small} fill="var(--color-fg)">
                  {i + 1}
                </text>
                {/* Values are placeholders on purpose — no invented project data. */}
                <rect x={X + 76} y={y - 7} width={96 - i * 14} height="5" fill="var(--color-fg)" fillOpacity="0.55" />
                <rect x={X + 216} y={y - 7} width="70" height="5" fill="var(--color-fg)" fillOpacity="0.3" />
                <path data-b="detail" d={`M ${X + 16} ${y + 8} H ${X + W - 16}`} {...line} strokeOpacity="0.15" />
              </g>
            )
          })}
        </g>
      </g>

      <GitRail style={emphasis('git')} />
    </svg>
  )
}

/** The request / response lanes between layers, labelled with what actually travels on them. */
function Lanes() {
  const lane = (x: number, [a, b]: readonly [number, number], down: boolean) => {
    const [from, to] = down ? [a, b] : [b, a]
    const head = down ? `M ${x - 4} ${to - 7} L ${x} ${to} L ${x + 4} ${to - 7}` : `M ${x - 4} ${to + 7} L ${x} ${to} L ${x + 4} ${to + 7}`
    return (
      <g>
        <path data-b="lane" d={`M ${x} ${from} V ${to}`} {...line} strokeOpacity="0.6" />
        <path data-b="lane-head" d={head} fill="none" stroke="currentColor" strokeOpacity="0.6" vectorEffect="non-scaling-stroke" />
        <path className="toolkit-pulse" d={`M ${x} ${from} V ${to}`} {...line} strokeWidth={2} style={{ '--pulse-duration': '2.4s', '--pulse-delay': down ? '0s' : '-1.2s' } as CSSProperties} />
      </g>
    )
  }
  const label = (x: number, y: number, text: string, end = false) => (
    <text data-b="lane-label" x={x} y={y} textAnchor={end ? 'end' : 'start'} {...small} fill="var(--color-fg)">
      {text}
    </text>
  )
  const mid = (g: readonly [number, number]) => (g[0] + g[1]) / 2 + 4
  return (
    <g data-b="lanes" className="text-accent">
      {lane(LANE.req, GAPS.upper, true)}
      {lane(LANE.res, GAPS.upper, false)}
      {lane(LANE.req, GAPS.lower, true)}
      {lane(LANE.res, GAPS.lower, false)}
      {label(LANE.req - 10, mid(GAPS.upper), 'GET /projects', true)}
      {label(LANE.res + 10, mid(GAPS.upper), '200 OK · JSON')}
      {label(LANE.req - 10, mid(GAPS.lower), 'SELECT … FROM projects', true)}
      {label(LANE.res + 10, mid(GAPS.lower), '3 rows')}
      {/* The request / response itself, travelling the lanes (hidden when at rest). */}
      <circle data-b="packet" cx={LANE.req} cy={GAPS.upper[0]} r="4.5" fill="currentColor" opacity="0" />
      <circle data-b="packet" cx={LANE.req} cy={GAPS.lower[0]} r="4.5" fill="currentColor" opacity="0" />
      <circle data-b="packet" cx={LANE.res} cy={GAPS.lower[1]} r="4.5" fill="currentColor" opacity="0" />
      <circle data-b="packet" cx={LANE.res} cy={GAPS.upper[1]} r="4.5" fill="currentColor" opacity="0" />
    </g>
  )
}

/** Git: main, with a feature branch that is committed to and merged back. */
function GitRail({ style }: { style: CSSProperties }) {
  const MAIN = 400
  const BRANCH = 440
  return (
    <g data-b="module">
      <g className="toolkit-lit" style={style}>
        {[UI, API, DATA].map(({ y, h }) => (
          <path key={y} d={`M ${X + W + 6} ${y + h / 2} H ${MAIN - 8}`} fill="none" stroke="currentColor" strokeOpacity="0.35" strokeDasharray="2 5" vectorEffect="non-scaling-stroke" />
        ))}
        <text x={MAIN - 6} y="16" {...caps}>
          GIT
        </text>
        <path data-b="rail" d={`M ${MAIN} 30 V 572`} {...line} />
        <path data-b="rail" d={`M ${MAIN} 150 C ${MAIN} 180, ${BRANCH} 180, ${BRANCH} 210 V 420 C ${BRANCH} 450, ${MAIN} 450, ${MAIN} 476`} {...line} strokeOpacity="0.75" />
        <text x={MAIN - 6} y="592" {...small} fill="var(--color-fg-muted)">
          main
        </text>
        <text transform={`translate(${BRANCH + 14} 236) rotate(90)`} {...small} fill="var(--color-fg-muted)">
          feature/projects
        </text>
        {[60, 150].map((cy) => (
          <circle key={cy} cx={MAIN} cy={cy} r="4.5" fill="var(--color-canvas)" stroke="currentColor" vectorEffect="non-scaling-stroke" />
        ))}
        {[248, 318, 388].map((cy) => (
          <circle key={cy} data-b="commit" cx={BRANCH} cy={cy} r="4" fill="currentColor" />
        ))}
        {/* The merge commit */}
        <g data-b="merge">
          <circle cx={MAIN} cy="476" r="8" fill="none" stroke="currentColor" strokeOpacity="0.5" vectorEffect="non-scaling-stroke" />
          <circle cx={MAIN} cy="476" r="4.5" fill="currentColor" />
        </g>
      </g>
    </g>
  )
}
