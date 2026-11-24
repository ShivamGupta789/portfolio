import { Label } from '@/components/ui/Typography'
import { sceneClass } from './scene-layout'

interface VoidSceneProps {
  cinematic: boolean
  hint: { primary: string; secondary: string }
  onBegin: () => void
}

/**
 * Scenes 01–02: the void and the point of light.
 * Wrapper ownership — point: scroll timeline · point-follow: pointer · *-core: load entrance.
 */
export function VoidScene({ cinematic, hint, onBegin }: VoidSceneProps) {
  return (
    <div className={sceneClass(cinematic)}>
      <div data-o="point" className="relative">
        <div data-o="point-follow">
          <button
            type="button"
            onClick={onBegin}
            aria-label="Begin the story"
            className="group pointer-events-auto relative grid size-28 place-items-center rounded-full outline-offset-8"
          >
            <span
              data-o="halo-core"
              aria-hidden
              className="pointer-events-none absolute size-[min(22rem,80vw)] rounded-full"
              style={{ background: 'radial-gradient(circle, rgb(197 164 126 / 0.26) 0%, rgb(197 164 126 / 0.08) 35%, transparent 68%)' }}
            />
            <span
              data-o="halo-boost"
              aria-hidden
              className="pointer-events-none absolute size-[min(22rem,80vw)] rounded-full opacity-0"
              style={{ background: 'radial-gradient(circle, rgb(241 239 233 / 0.2) 0%, transparent 50%)' }}
            />
            <span data-o="point-core" aria-hidden className="relative grid place-items-center">
              <span className="opening-breathe absolute size-6 rounded-full border border-gold-300/40" />
              <span
                className="block size-2.5 rounded-full bg-ivory-50 transition-transform duration-(--duration-base) group-hover:scale-150"
                style={{ boxShadow: '0 0 12px 2px rgb(241 239 233 / 0.9), 0 0 42px 10px rgb(197 164 126 / 0.45)' }}
              />
            </span>
          </button>
        </div>
      </div>

      <div
        data-o="hint"
        className={cinematic ? 'absolute inset-x-0 top-1/2 mt-28 px-safe' : 'mt-12'}
      >
        <div data-o="hint-core" className="flex flex-col items-center gap-3">
          <Label tone="default" className="tracking-[0.32em]">
            {hint.primary}
          </Label>
          <span className="font-label text-caption tracking-[0.12em] text-fg-muted">{hint.secondary}</span>
        </div>
      </div>
    </div>
  )
}
