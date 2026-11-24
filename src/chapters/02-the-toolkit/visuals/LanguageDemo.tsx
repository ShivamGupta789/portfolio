import type { JSX, ReactNode } from 'react'
import { cn } from '@/lib/cn'
import { CodeLine } from '../components/Code'
import type { Token } from './code-tokens'
import { BOX } from './geometry'
import { caps, ch, line, MONO } from './svg'

/**
 * Scene 02 visuals — each language shown doing the thing it is known for, in real,
 * correct syntax. The DOM default is the finished state (what reduced motion shows);
 * animations/languages.ts plays each demo once when its entry arrives.
 *
 *  python   → significant indentation: a function types itself, its blocks' guides draw,
 *             then it runs in the REPL
 *  cpp      → memory and pointers: p holds x's address; writing through *p changes x
 *  sql      → a query runs over a table: matching rows light and form the result set
 *  html-css → markup becomes a box, then CSS gives it padding and margin (the box model)
 */
export function LanguageDemo({ id, className }: { id: string; className?: string }) {
  const Demo = DEMOS[id]
  if (!Demo) return null
  return (
    <svg aria-hidden viewBox="0 0 360 184" data-demo={id} className={cn('w-full overflow-visible text-accent', className)}>
      <Demo />
    </svg>
  )
}

const S = 12.5 // code size
const X = 14
const W = ch(S)

const DEMOS: Partial<Record<string, () => JSX.Element>> = {
  python: Python,
  cpp: Cpp,
  sql: Sql,
  'html-css': HtmlCss,
}

/* ── Python ───────────────────────────────────────────────────────────── */

const PY: { indent: number; tokens: Token[] }[] = [
  { indent: 0, tokens: [['def', 'k'], ' ', ['greet', 'f'], '(name):'] },
  { indent: 4, tokens: [['if', 'k'], ' name:'] },
  { indent: 8, tokens: [['return', 'k'], ' ', ['f"Hello, {name}!"', 's']] },
  { indent: 4, tokens: [['return', 'k'], ' ', ['"Hello!"', 's']] },
]

function Python() {
  const y = (i: number) => 26 + i * 24
  return (
    <>
      {PY.map((l, i) => (
        <CodeLine key={i} hook="line" x={X} y={y(i)} indent={l.indent} size={S} tokens={l.tokens} />
      ))}
      {/* Indentation guides: in Python the indentation *is* the block structure. */}
      <path data-demo-part="guide" d={`M ${X + 3} ${y(1) - 13} V ${y(3) + 5}`} {...line} strokeOpacity="0.55" />
      <path data-demo-part="guide" d={`M ${X + 4 * W + 3} ${y(2) - 13} V ${y(2) + 5}`} {...line} strokeOpacity="0.55" />

      <path data-demo-part="rule" d={`M ${X} 128 H 346`} {...line} strokeOpacity="0.25" />
      <CodeLine hook="run" x={X} y={152} size={S} tokens={[['>>> ', 'c'], ['greet', 'f'], '(', ['"world"', 's'], ')']} />
      <CodeLine hook="out" x={X} y={174} size={S} tokens={[["'Hello, world!'", 'p']]} />
    </>
  )
}

/* ── C++ ──────────────────────────────────────────────────────────────── */

function Cpp() {
  const cell = (y: number, name: string, value: ReactNode, addr: string) => (
    <g data-demo-part={`cell-${name}`}>
      <rect x="206" y={y} width="140" height="38" {...line} pathLength={undefined} fill="var(--color-canvas)" />
      <text x="218" y={y + 24} fontFamily={MONO} fontSize={S} fill="var(--color-fg)">
        {name}
      </text>
      {value}
      <text x="346" y={y + 54} textAnchor="end" fontFamily={MONO} fontSize={10.5} fill="var(--color-fg-muted)">
        {addr}
      </text>
    </g>
  )
  return (
    <>
      <text x="206" y="18" {...caps} fillOpacity="0.8">
        MEMORY
      </text>
      <CodeLine hook="line" x={X} y={54} size={S} tokens={[['int', 'k'], ' x = ', ['42', 'n'], ';']} />
      <CodeLine hook="line" x={X} y={128} size={S} tokens={[['int', 'k'], '* p = &x;']} />
      <CodeLine hook="line" x={X} y={168} size={S} tokens={['*p = ', ['7', 'n'], '; ', ['// x is now 7', 'c']]} />

      {cell(
        30,
        'x',
        <>
          {/* 42 until the write through the pointer lands, then 7 (the finished state). */}
          <text data-demo-part="old" x="300" y="54" textAnchor="end" fontFamily={MONO} fontSize={S} fill="var(--color-accent)" opacity="0">
            42
          </text>
          <text data-demo-part="new" x="300" y="54" textAnchor="end" fontFamily={MONO} fontSize={S} fill="var(--color-accent)">
            7
          </text>
        </>,
        '0x7ff4',
      )}
      {cell(
        104,
        'p',
        <text x="300" y="128" textAnchor="end" fontFamily={MONO} fontSize={S} fill="var(--color-accent)">
          0x7ff4
        </text>,
        '0x7ff8',
      )}
      {/* p points at x. */}
      <path data-demo-part="arrow" d="M 206 123 C 178 123, 178 49, 204 49" {...line} />
      <path data-demo-part="arrow-head" d="M 197 44 L 205 49 L 197 54" fill="none" stroke="currentColor" vectorEffect="non-scaling-stroke" />
      <path data-demo-part="pulse" className="toolkit-pulse" d="M 206 123 C 178 123, 178 49, 204 49" {...line} strokeWidth={2} />
    </>
  )
}

/* ── SQL ──────────────────────────────────────────────────────────────── */

const USERS = [
  { name: 'Asha', city: 'Pune', hit: true },
  { name: 'Ravi', city: 'Delhi', hit: false },
  { name: 'Meera', city: 'Pune', hit: true },
  { name: 'Kabir', city: 'Mumbai', hit: false },
] as const

function Sql() {
  const rowY = (i: number) => 118 + i * 18
  const td = { fontFamily: MONO, fontSize: 11.5 } as const
  return (
    <>
      <CodeLine hook="line" x={X} y={20} size={S} tokens={[['SELECT', 'k'], ' name, city']} />
      <CodeLine hook="line" x={X} y={40} size={S} tokens={[['FROM', 'k'], ' users']} />
      <CodeLine hook="line" x={X} y={60} size={S} tokens={[['WHERE', 'k'], ' city = ', ["'Pune'", 's'], ';']} />

      {/* users */}
      <text x={X} y="82" {...caps} fillOpacity="0.8">
        USERS
      </text>
      <path d={`M ${X} 102 H 176`} {...line} strokeOpacity="0.5" />
      <text x={X + 6} y="97" {...td} fill="var(--color-fg-muted)">
        name
      </text>
      <text x={X + 86} y="97" {...td} fill="var(--color-fg-muted)">
        city
      </text>
      <rect data-demo-part="scan" x={X} y={rowY(0) - 13} width={176 - X} height="17" fill="currentColor" fillOpacity="0.1" opacity="0" />
      {USERS.map((u, i) => (
        <g key={u.name} data-demo-part={u.hit ? 'hit' : 'miss'} opacity={u.hit ? 1 : 0.35}>
          {u.hit && <rect data-demo-part="hit-band" x={X} y={rowY(i) - 13} width={176 - X} height="17" fill="currentColor" fillOpacity="0.14" />}
          <text x={X + 6} y={rowY(i)} {...td} fill="var(--color-fg)">
            {u.name}
          </text>
          <text x={X + 86} y={rowY(i)} {...td} fill={u.hit ? 'var(--color-accent)' : 'var(--color-fg)'}>
            {u.city}
          </text>
        </g>
      ))}

      {/* result set */}
      <text x="204" y="82" {...caps} fillOpacity="0.8">
        RESULT · 2 ROWS
      </text>
      <path d="M 204 102 H 346" {...line} strokeOpacity="0.5" />
      {USERS.filter((u) => u.hit).map((u, i) => (
        <g key={u.name} data-demo-part="result">
          <text x="210" y={rowY(i)} {...td} fill="var(--color-fg)">
            {u.name}
          </text>
          <text x="290" y={rowY(i)} {...td} fill="var(--color-accent)">
            {u.city}
          </text>
        </g>
      ))}
    </>
  )
}

/* ── HTML / CSS ───────────────────────────────────────────────────────── */


function HtmlCss() {
  const y = (i: number) => 22 + i * 21
  return (
    <>
      <CodeLine hook="html" x={X} y={y(0)} size={S} tokens={[['<section', 'k'], ' ', ['class', 'f'], '=', ['"card"', 's'], ['>', 'k']]} />
      <CodeLine hook="html" x={X} y={y(1)} indent={2} size={S} tokens={[['<h2>', 'k'], 'Hello', ['</h2>', 'k']]} />
      <CodeLine hook="html" x={X} y={y(2)} size={S} tokens={[['</section>', 'k']]} />
      <CodeLine hook="css" x={X} y={y(3) + 14} size={S} tokens={[['.card', 'f'], ' {']} />
      <CodeLine hook="css" x={X} y={y(4) + 14} indent={2} size={S} tokens={[['padding', 'k'], ': ', ['16px', 'n'], ';']} />
      <CodeLine hook="css" x={X} y={y(5) + 14} indent={2} size={S} tokens={[['margin', 'k'], ': ', ['24px', 'n'], ';']} />
      <CodeLine hook="css" x={X} y={y(6) + 14} size={S} tokens={['}']} />

      {/* margin (dashed, outermost) */}
      <rect data-demo-part="margin" {...BOX.margin} fill="none" stroke="currentColor" strokeOpacity="0.55" strokeDasharray="3 4" vectorEffect="non-scaling-stroke" />
      <text data-demo-part="margin-label" x={BOX.margin.x + 4} y={BOX.margin.y - 6} {...caps} fontSize={8.5} fillOpacity="0.75">
        MARGIN
      </text>
      {/* border box; the fill between it and the content box is the padding */}
      <rect data-demo-part="border" {...BOX.border} fill="currentColor" fillOpacity="0.12" stroke="currentColor" vectorEffect="non-scaling-stroke" />
      <text data-demo-part="padding-label" x={BOX.border.x + 5} y={BOX.border.y + 11} {...caps} fontSize={8.5} fillOpacity="0.75">
        PADDING
      </text>
      <rect data-demo-part="content" {...BOX.content} fill="var(--color-canvas)" stroke="currentColor" strokeOpacity="0.4" vectorEffect="non-scaling-stroke" />
      <text data-demo-part="content-text" x={BOX.content.x + BOX.content.width / 2} y={BOX.content.y + 30} textAnchor="middle" fontFamily="var(--font-display)" fontSize="22" fill="var(--color-fg)">
        Hello
      </text>
    </>
  )
}
