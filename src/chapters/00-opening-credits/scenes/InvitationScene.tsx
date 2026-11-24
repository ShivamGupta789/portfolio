import { ArrowDown } from 'lucide-react'
import { Label } from '@/components/ui/Typography'
import { cn } from '@/lib/cn'
import { opening } from '../opening.content'
import { sceneClass } from './scene-layout'

/** From engineered to expressive: geometric sans → roman serif → italic serif. */
const themeStyle = [
  'font-label text-[0.6em] font-semibold tracking-[0.24em]',
  'font-display font-normal tracking-[0.08em]',
  'font-display font-normal italic tracking-[0.06em]',
] as const

interface InvitationSceneProps {
  cinematic: boolean
  nextLabel?: string
  onBegin: () => void
}

/** Scene 05: BUILD. CREATE. EXPRESS. → roles → "The story begins ↓". */
export function InvitationScene({ cinematic, nextLabel, onBegin }: InvitationSceneProps) {
  return (
    <div data-o="invitation" className={sceneClass(cinematic)}>
      <div aria-hidden className="flex flex-col items-center gap-1 text-h1 text-fg uppercase lg:flex-row lg:items-baseline lg:gap-10">
        {opening.themes.map((word, i) => (
          <span key={word} className="block overflow-hidden px-1 py-1">
            <span data-o="theme" className={cn('block leading-none', themeStyle[i])}>
              {word}
              <span className="text-accent">.</span>
            </span>
          </span>
        ))}
      </div>

      <p data-o="roles" aria-hidden className="mt-10 font-sans text-lead text-fg-muted">
        {opening.roles}
      </p>

      <button
        data-o="begin"
        type="button"
        onClick={onBegin}
        aria-label={nextLabel ? `${opening.invitation} — go to ${nextLabel}` : opening.invitation}
        className="group pointer-events-auto mt-14 inline-flex min-h-11 items-center gap-3 px-3"
      >
        <Label tone="default" className="tracking-[0.32em]">
          {opening.invitation}
        </Label>
        <ArrowDown aria-hidden className="opening-nudge size-4 text-accent" strokeWidth={1.5} />
      </button>
    </div>
  )
}
