import { cn } from '@/lib/cn'
import { EXAMPLE_TOKENS, EXAMPLE_URL, EXAMPLE_VOTES } from '../creations.content'

/** Deterministic, illustrative TF-IDF weights for the example tokens. */
const WEIGHTS = [0.12, 0.62, 0.55, 0.38, 0.48, 0.1, 0.71, 0.44, 0.83, 0.5]

function ModelGlyph({ model }: { model: string }) {
  return (
    <svg aria-hidden viewBox="0 0 48 40" className="h-9 w-11 text-accent">
      {model === 'Decision Tree' && (
        <g fill="none" stroke="currentColor" vectorEffect="non-scaling-stroke">
          <path d="M24 4 V12 M24 12 L12 24 M24 12 L36 24 M12 24 L6 36 M12 24 L18 36" />
          <circle cx="24" cy="4" r="2.5" fill="currentColor" />
        </g>
      )}
      {model === 'Random Forest' &&
        [8, 24, 40].map((x) => (
          <g key={x} fill="none" stroke="currentColor" vectorEffect="non-scaling-stroke">
            <path d={`M${x} 6 V16 M${x} 16 L${x - 5} 30 M${x} 16 L${x + 5} 30`} />
            <circle cx={x} cy="6" r="2" fill="currentColor" />
          </g>
        ))}
      {model === 'AdaBoost' &&
        [0, 1, 2].map((i) => (
          <g key={i} fill="none" stroke="currentColor" strokeOpacity={0.45 + i * 0.27} vectorEffect="non-scaling-stroke">
            <path d={`M${8 + i * 16} ${10 + i * 4} V${22 + i * 2} M${8 + i * 16} ${22 + i * 2} l-4 10 M${8 + i * 16} ${22 + i * 2} l4 10`} />
          </g>
        ))}
    </svg>
  )
}

/**
 * Scene 05 visual (decorative; the steps list carries the meaning): the classifier's real
 * pipeline on an illustrative URL — tokens exactly as the project's TF-IDF token pattern
 * extracts them, a weighted vector, three models' votes, and a 2-of-3 majority verdict.
 */
export function UrlVisual({ caption }: { caption?: string }) {
  const fake = EXAMPLE_VOTES.filter((v) => v.vote === 'Fake').length
  return (
    <figure className="m-0">
      <div aria-hidden className="border border-line bg-surface/60 p-5 sm:p-7">
        {/* 1 · the URL */}
        <p className="font-label text-caption font-semibold tracking-[0.24em] text-fg-muted uppercase">Input URL</p>
        <p data-u="url" className="creations-mono mt-3 text-[0.8125rem] break-all text-fg sm:text-[0.9375rem]">
          {EXAMPLE_URL}
        </p>

        {/* 2 · tokens */}
        <p className="mt-7 font-label text-caption font-semibold tracking-[0.24em] text-fg-muted uppercase">Tokens</p>
        <ul className="mt-3 flex flex-wrap gap-1.5">
          {EXAMPLE_TOKENS.map((t) => (
            <li key={t} data-u="token" className="creations-mono border border-accent/50 px-2 py-0.5 text-[0.75rem] text-fg">
              {t}
            </li>
          ))}
        </ul>

        {/* 3 · TF-IDF vector */}
        <p className="mt-7 font-label text-caption font-semibold tracking-[0.24em] text-fg-muted uppercase">TF-IDF vector</p>
        <div className="mt-3 flex h-14 items-end gap-1.5">
          {WEIGHTS.map((w, i) => (
            <span key={i} data-u="weight" className="w-full origin-bottom bg-accent/70" style={{ height: `${w * 100}%` }} />
          ))}
        </div>

        {/* 4 · three models vote */}
        <div className="mt-8 grid grid-cols-3 gap-2 sm:gap-3">
          {EXAMPLE_VOTES.map((v) => (
            <div key={v.model} data-u="model" className="border border-line p-3 text-center">
              <div className="flex justify-center">
                <ModelGlyph model={v.model} />
              </div>
              <p className="mt-2 font-label text-[0.625rem] font-semibold tracking-[0.14em] text-fg-muted uppercase sm:text-caption">{v.model}</p>
              <p data-u="vote" className={cn('creations-mono mt-2 text-[0.8125rem]', v.vote === 'Fake' ? 'text-accent' : 'text-fg')}>
                {v.vote}
              </p>
            </div>
          ))}
        </div>

        {/* 5 · majority verdict */}
        <div data-u="verdict" className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
          <p className="creations-mono text-[0.8125rem] text-fg-muted">
            majority: {fake} of {EXAMPLE_VOTES.length} → Fake
          </p>
          <p className="border-2 border-accent px-3 py-1 font-label text-caption font-bold tracking-[0.24em] text-accent uppercase">Potentially malicious</p>
        </div>
      </div>
      {caption && <figcaption className="mt-4 text-caption leading-relaxed tracking-[0.02em] text-fg-muted">{caption}</figcaption>}
    </figure>
  )
}
