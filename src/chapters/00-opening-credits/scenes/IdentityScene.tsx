import type { Ref } from 'react'
import { opening } from '../opening.content'
import { sceneClass } from './scene-layout'

interface IdentitySceneProps {
  cinematic: boolean
  ref?: Ref<HTMLDivElement>
}

/** Scene 03: SHIVAM GUPTA + the statement. Visual only — the accessible copy lives in the sr-only narrative. */
export function IdentityScene({ cinematic, ref }: IdentitySceneProps) {
  const { name, presenting, statement } = opening
  return (
    <div ref={ref} data-o="identity" className={sceneClass(cinematic)}>
      <div aria-hidden className="flex flex-col items-center">
        <p data-o="presenting" className="font-label text-caption font-medium tracking-[0.42em] text-accent uppercase">
          {presenting}
        </p>

        <p
          data-o="name"
          className="mt-6 font-display text-[clamp(3.5rem,1rem+7.2vw,8.5rem)] leading-[0.92] font-light tracking-[0.08em] text-fg uppercase"
        >
          <span className="block lg:inline">{name.first}</span> <span className="block lg:inline">{name.last}</span>
        </p>

        <span data-o="rule" className="mt-8 block h-px w-20 origin-center bg-accent sm:w-28" />

        <p data-o="statement" className="mt-8 max-w-[22ch] font-display text-h3 text-balance text-fg sm:max-w-none">
          {statement.lead}{' '}
          <span className="align-[0.12em] font-label text-[0.58em] font-medium tracking-[0.18em] uppercase">
            {statement.code}
          </span>{' '}
          {statement.join} <em className="text-accent">{statement.verse}</em>.
        </p>
      </div>
    </div>
  )
}
