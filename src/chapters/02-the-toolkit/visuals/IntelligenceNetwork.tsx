import type { CSSProperties, ReactNode } from 'react'
import { cn } from '@/lib/cn'
import { CodeLine } from '../components/Code'
import { BOUNDARY } from './geometry'
import { caps, line, MONO, rand } from './svg'

/**
 * Scene 04 — the Artificial Intelligence frame: the ML panel (a classifier trains: its
 * decision boundary turns until it separates two classes, the loss falls, and a new point
 * is predicted) beside `children` (the AI and ML entries). RAG has its own demonstration
 * below (components/RagDemo.tsx). Illustrative — no real dataset or model. The DOM
 * default is the finished state; animations/intelligence.ts plays it on scroll.
 */
export function IntelligenceNetwork({ lit, children, className }: { lit: string | null; children?: ReactNode; className?: string }) {
  const panel: CSSProperties = { opacity: lit === 'rag' ? 0.3 : 1 }

  return (
    <div
      className={cn(
        'toolkit-lit relative border px-4 pt-10 pb-5 transition-colors duration-700 sm:px-6',
        lit === 'ai' ? 'border-accent' : 'border-line',
        className,
      )}
    >
      <p aria-hidden className="absolute -top-2.5 left-4 bg-canvas px-2 font-label text-caption font-semibold tracking-[0.24em] text-accent uppercase sm:left-6">
        Artificial intelligence
      </p>
      <div className="grid gap-10 md:grid-cols-2 md:gap-12 lg:gap-16">
        <div data-n="panel" className="toolkit-lit mx-auto w-full max-w-[28rem]" style={panel}>
          <MachineLearning />
        </div>
        <div className="min-w-0 self-center">{children}</div>
      </div>
    </div>
  )
}

/* ── Machine learning: a classifier being trained ─────────────────────── */

const side = (x: number, y: number) =>
  (BOUNDARY.x2 - BOUNDARY.x1) * (y - BOUNDARY.y1) - (BOUNDARY.y2 - BOUNDARY.y1) * (x - BOUNDARY.x1)

/** Two separable classes, deterministic, kept a clear margin from the boundary. */
const SAMPLES = (() => {
  const out: { x: number; y: number; cls: 'a' | 'b' }[] = []
  for (let s = 1; out.length < 26 && s < 300; s++) {
    const x = 26 + rand(s) * 256
    const y = 62 + rand(s + 77) * 164
    const d = side(x, y) / 300
    if (Math.abs(d) < 22) continue
    out.push({ x, y, cls: d > 0 ? 'a' : 'b' })
  }
  return out
})()

const LOSS = 'M 34 266 C 60 330, 90 345, 140 350 S 240 356, 286 357'

function MachineLearning() {
  return (
    <svg aria-hidden data-ml viewBox="0 0 300 392" className="w-full overflow-visible text-accent">
      <text x="2" y="12" {...caps}>
        MACHINE LEARNING
      </text>
      <CodeLine hook="ml" x={2} y={38} size={12} tokens={['model.', ['fit', 'f'], '(X_train, y_train)']} />

      {/* Training data: two classes. */}
      <path d="M 20 52 V 236 H 292" {...line} strokeOpacity="0.3" />
      {SAMPLES.map((p, i) =>
        p.cls === 'a' ? (
          <circle key={i} data-n="sample" cx={p.x} cy={p.y} r="3.4" fill="currentColor" />
        ) : (
          <circle key={i} data-n="sample" cx={p.x} cy={p.y} r="3.4" fill="none" stroke="var(--color-fg)" strokeOpacity="0.85" vectorEffect="non-scaling-stroke" />
        ),
      )}
      {/* The learned decision boundary. */}
      <line data-n="boundary" {...BOUNDARY} stroke="currentColor" strokeWidth="1.5" strokeDasharray="5 4" vectorEffect="non-scaling-stroke" />
      {/* A new, unseen point — predicted as the filled class. */}
      <g data-n="predict">
        <circle cx="96" cy="196" r="9" fill="none" stroke="currentColor" strokeOpacity="0.6" vectorEffect="non-scaling-stroke" />
        <circle cx="96" cy="196" r="3.4" fill="currentColor" />
        <text x="110" y="200" fontFamily={MONO} fontSize="10.5" fill="var(--color-fg)">
          predict → class A
        </text>
      </g>

      {/* Loss falls as the model learns. */}
      <path d="M 34 258 V 362 H 290" {...line} strokeOpacity="0.4" />
      <text x="40" y="262" fontFamily={MONO} fontSize="10" fill="var(--color-fg-muted)">
        loss
      </text>
      <text x="290" y="380" textAnchor="end" fontFamily={MONO} fontSize="10" fill="var(--color-fg-muted)">
        epochs
      </text>
      <path data-n="loss" d={LOSS} {...line} strokeWidth={1.5} />
    </svg>
  )
}
