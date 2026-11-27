import { ArrowUpRight } from 'lucide-react'
import { useRef } from 'react'
import { useChapterTimeline } from '@/hooks/useChapterTimeline'
import { invitationIn } from '../animations/finale'
import { nextFrame } from '../next-frame.content'

/** Scene 03 — The Invitation. One line, then understated text links (from content/site.ts). */
export function InvitationScene() {
  const ref = useRef<HTMLDivElement>(null)
  const { line, links, newTab } = nextFrame.invitation

  useChapterTimeline(ref, ({ scope, reduced }) => {
    if (!reduced) invitationIn(scope)
  })

  return (
    <div ref={ref} className="relative px-safe py-[clamp(3rem,8vh,5.5rem)]">
      <div data-n="invitation" className="mx-auto flex max-w-story flex-col items-center text-center lg:pr-20">
        <h3 data-n="invite" className="max-w-[30ch] font-display text-h2 font-light text-balance text-fg-muted italic">
          {line}
        </h3>
        <ul className="mt-12 flex flex-col items-center gap-x-12 gap-y-2 sm:flex-row sm:flex-wrap sm:justify-center">
          {links.map((link) => (
            <li key={link.id} data-n="link">
              <a
                href={link.href}
                {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                aria-label={link.external ? `${link.description} ${newTab}` : link.description}
                className="group inline-flex min-h-11 items-center gap-2 border-b border-accent/50 font-display text-h3 text-fg lining-nums transition-colors duration-500 hover:border-accent hover:text-accent"
              >
                {link.label}
                <ArrowUpRight aria-hidden className="size-4 text-accent transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.5} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
