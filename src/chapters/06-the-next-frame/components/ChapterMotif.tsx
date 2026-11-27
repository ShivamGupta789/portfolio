const s = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.2, strokeLinecap: 'round', strokeLinejoin: 'round' } as const

/**
 * One small callback glyph per chapter (decorative — the frame's link text carries the
 * meaning). Each echoes a motif the chapter actually used. Keyed by chapter number, so a
 * chapter without a motif simply shows its numeral.
 */
export function ChapterMotif({ number }: { number: string }) {
  return (
    <svg aria-hidden viewBox="0 0 48 32" className="h-8 w-12 text-accent">
      {number === '00' && (
        // The point of light.
        <>
          <circle cx="24" cy="16" r="9" fill="currentColor" opacity="0.12" />
          <circle cx="24" cy="16" r="2.4" fill="currentColor" />
        </>
      )}
      {number === '01' && (
        // Two sides: the developer and the writer.
        <>
          <rect x="10" y="6" width="14" height="20" fill="currentColor" opacity="0.18" />
          <rect x="24" y="6" width="14" height="20" {...s} />
        </>
      )}
      {number === '02' && (
        // A small system of connected nodes.
        <g {...s}>
          <path d="M 12 22 L 24 10 L 36 22 M 12 22 H 36" />
          <circle cx="24" cy="10" r="2.6" fill="currentColor" />
          <circle cx="12" cy="22" r="2.2" />
          <circle cx="36" cy="22" r="2.2" />
        </g>
      )}
      {number === '03' && (
        // A frame of work.
        <g {...s}>
          <rect x="11" y="7" width="26" height="18" rx="1" />
          <path d="M 15 21 L 21 15 L 25 19 L 29 14 L 33 21" />
        </g>
      )}
      {number === '04' && (
        // The bending gold line.
        <path d="M 6 24 C 14 24, 14 10, 22 12 S 32 24, 42 8" {...s} />
      )}
      {number === '05' && (
        // An ink stroke.
        <path d="M 6 20 C 14 22, 18 12, 26 14 C 32 16, 36 22, 42 16" {...s} strokeWidth="1.5" />
      )}
    </svg>
  )
}
