import { cn } from '@/lib/cn'

/**
 * The Writer's environment: paper grain, two soft ink blooms, and one
 * unbroken hand-drawn flourish (drawn in on scroll). No faux handwriting text.
 */
interface InkFieldProps {
  className?: string
  /**
   * 'frame': inside the sticky split (flourish low-right).
   * 'panel': stacked mobile panel — flourish sits below the bridge line, and the
   * whole field fades out at the bottom so the panel meets Scene 05's plain ivory seamlessly.
   */
  layout?: 'frame' | 'panel'
}

export function InkField({ className, layout = 'frame' }: InkFieldProps) {
  return (
    <div
      aria-hidden
      className={cn(
        'pointer-events-none absolute inset-0 overflow-hidden',
        layout === 'panel' && '[mask-image:linear-gradient(to_bottom,black_75%,transparent)]',
        className,
      )}
    >
      <div className="protagonist-paper absolute inset-0" />
      <div
        className="absolute -top-[10%] -right-[15%] h-[55%] w-[70%] rotate-[-18deg] rounded-[50%]"
        style={{ background: 'radial-gradient(ellipse at center, rgb(16 16 16 / 0.075) 0%, rgb(16 16 16 / 0.03) 45%, transparent 70%)' }}
      />
      <div
        className="absolute -bottom-[12%] left-[5%] h-[40%] w-[55%] rotate-[12deg] rounded-[50%]"
        style={{ background: 'radial-gradient(ellipse at center, rgb(125 98 67 / 0.09) 0%, transparent 65%)' }}
      />
      <svg
        viewBox="0 0 600 200"
        preserveAspectRatio="xMidYMid meet"
        className={cn(
          'absolute text-obsidian-900',
          layout === 'frame' ? 'right-[8%] bottom-[16%] w-[min(70%,30rem)]' : 'right-[4%] bottom-[6%] w-[min(78%,26rem)]',
        )}
      >
        <path
          data-t="ink-stroke"
          d="M10 140 C 60 40, 110 40, 120 110 C 128 170, 70 170, 90 110 C 110 50, 200 60, 230 120 C 250 160, 300 160, 330 100 C 350 60, 400 50, 440 90 C 470 120, 520 130, 590 70"
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.38"
          strokeWidth="1.4"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          pathLength={1}
        />
      </svg>
    </div>
  )
}
