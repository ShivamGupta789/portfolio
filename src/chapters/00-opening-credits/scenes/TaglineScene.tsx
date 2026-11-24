import { opening } from '../opening.content'
import { sceneClass } from './scene-layout'

/** Scene 04 copy, set on ivory: "Beyond the code, there is a story." */
export function TaglineScene({ cinematic }: { cinematic: boolean }) {
  return (
    <div data-o="tagline" className={sceneClass(cinematic)}>
      <p
        data-o="tagline-text"
        aria-hidden
        className="max-w-[14ch] font-display text-display font-normal text-balance text-fg lg:max-w-[18ch]"
      >
        {opening.tagline.body} <em className="text-accent">{opening.tagline.emphasis}</em>
      </p>
    </div>
  )
}
