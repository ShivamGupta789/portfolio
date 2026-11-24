import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'
import type { Tool } from '../toolkit.content'
import { LOGOS } from '../visuals/logos'
import type { Spotlight } from './useSpotlight'

interface ToolEntryProps {
  tool: Tool
  spot: Spotlight
  /** Visible numeral (decorative — list semantics already convey order). */
  index?: string
  /** Extra line under the kind, e.g. a builder's role in the architecture. */
  role?: string
  /** Decorative visual beside the details. */
  aside?: ReactNode
  /** Decorative diagram below the description (e.g. a language demo). */
  figure?: ReactNode
  /** 'row': name and details side by side on desktop. 'stack': name above details. */
  layout?: 'row' | 'stack'
  nameClassName?: string
  className?: string
}

/**
 * One tool: a real <h4> whose content is a toggle button (≥44px), its kind, and its
 * description as plain text. The description is never hidden and is not referenced via
 * aria-describedby, so screen readers announce it exactly once, in reading order.
 *
 * Animation hooks: data-t="rule" | "name" | "detail" (GSAP); emphasis is CSS, driven by
 * data-lit / data-dim on the <li> — separate elements/properties, so no owner conflict.
 */
export function ToolEntry({ tool, spot, index, role, aside, figure, layout = 'stack', nameClassName, className }: ToolEntryProps) {
  const lit = spot.lit === tool.id
  const dim = spot.lit !== null && !lit

  return (
    <li
      data-tool={tool.id}
      data-lit={lit}
      data-dim={dim}
      {...spot.hoverProps(tool.id)}
      className={cn(
        'group/tool relative pt-8 pb-10 md:pt-10 md:pb-12',
        layout === 'row' && 'grid gap-x-12 gap-y-6 lg:grid-cols-12 lg:items-end',
        className,
      )}
    >
      <span data-t="rule" aria-hidden className="absolute inset-x-0 top-0 h-px origin-left bg-line" />
      <span
        aria-hidden
        className="absolute top-0 left-0 h-px w-full origin-left scale-x-0 bg-accent transition-transform duration-700 ease-(--ease-out-expo) group-data-[lit=true]/tool:scale-x-100"
      />

      <div data-t="name" className={cn('flex items-baseline gap-5', layout === 'row' && 'lg:col-span-7')}>
        {index && (
          <span aria-hidden className="w-8 shrink-0 font-label text-caption font-medium tracking-[0.2em] text-fg-muted tabular-nums">
            {index}
          </span>
        )}
        <h4 className="min-w-0">
          <button
            type="button"
            {...spot.buttonProps(tool.id)}
            className={cn(
              'min-h-11 cursor-pointer text-left text-fg transition-colors duration-500 ease-(--ease-out-expo)',
              'group-data-[dim=true]/tool:text-fg-muted group-data-[lit=true]/tool:text-accent',
              nameClassName,
            )}
          >
            <LogoMarks id={tool.id} />
            {tool.name}
            {tool.abbreviation && <span className="text-fg-muted"> ({tool.abbreviation})</span>}
          </button>
        </h4>
      </div>

      <div data-t="detail" className={cn('flex items-start gap-6', layout === 'row' ? 'lg:col-span-5' : 'mt-5')}>
        {aside}
        <div className="min-w-0">
          <p className="font-label text-caption font-medium tracking-[0.24em] text-accent uppercase">{tool.kind}</p>
          {role && (
            <p className="mt-2 font-label text-caption font-medium tracking-[0.2em] text-fg uppercase">
              <span aria-hidden className="text-accent">→ </span>
              <span className="sr-only">Role: </span>
              {role}
            </p>
          )}
          <p className="mt-3 max-w-[40ch] text-body text-fg-muted transition-colors duration-500 group-data-[lit=true]/tool:text-fg">
            {tool.description}
          </p>
          {figure && <div className="mt-8 max-w-[26rem]">{figure}</div>}
        </div>
      </div>
    </li>
  )
}

/**
 * Small monochrome logo mark(s) before the name — decorative (the name is the label), sized
 * relative to the name but capped so oversized type doesn't get oversized logos. Tools
 * without an official mark render nothing.
 */
function LogoMarks({ id }: { id: string }) {
  const marks = LOGOS[id]
  if (!marks) return null
  return (
    <span
      aria-hidden
      className="mr-[0.3em] inline-flex gap-[0.12em] align-[-0.04em] text-accent opacity-75 transition-opacity duration-500 group-data-[dim=true]/tool:opacity-35 group-data-[lit=true]/tool:opacity-100"
    >
      {marks.map((m) => (
        <svg key={m.name} viewBox="0 0 24 24" fill="currentColor" className="size-[min(0.62em,2.4rem)]">
          <path d={m.d} />
        </svg>
      ))}
    </span>
  )
}
