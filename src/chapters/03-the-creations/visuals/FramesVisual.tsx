import type { Component, Project } from '../creations.content'
import { BasisTag, Picture } from '../components/ProjectParts'

/**
 * Scene 03 visual — real outputs from Animatix's Stable Diffusion app (badged "Real output"),
 * then what exists today: separate prototypes shown side by side with no connecting lines,
 * and the integrated storytelling workflow set apart as a concept.
 */
export function FramesVisual({ project }: { project: Project }) {
  const media = project.media
  const stages = ['script', 'image', 'voice', 'pipeline']
    .map((id) => project.components?.find((c) => c.id === id))
    .filter((c): c is Component => Boolean(c))

  return (
    <figure className="m-0">
      {media && (
        <div className="grid grid-cols-2 gap-3 sm:gap-4">
          {media.items.map((m, i) => (
            <div key={m.webp} data-p="frame" className="relative">
              <Picture media={m} index={i} className="aspect-square" />
              <span aria-hidden className="creations-mono absolute top-2 left-2 bg-canvas/85 px-2 py-0.5 text-[0.6875rem] text-fg">
                FRAME {String(i + 1).padStart(2, '0')}
              </span>
            </div>
          ))}
        </div>
      )}
      {media && (
        <figcaption data-p="caption" className="mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-caption leading-relaxed tracking-[0.02em] text-fg-muted">
          <span className="border border-accent px-2 py-0.5 font-label font-semibold tracking-[0.2em] text-accent uppercase">Real output</span>
          {media.caption}
        </figcaption>
      )}

      {/* What exists today: separate prototypes, side by side — not a connected pipeline. */}
      <div className="mt-10">
        <p className="font-label text-caption font-semibold tracking-[0.24em] text-accent uppercase">Separate prototypes — not one integrated pipeline</p>
        <ul aria-label="Prototypes" className="mt-4 grid gap-3 sm:grid-cols-3">
          {stages
            .filter((c) => c.basis !== 'concept')
            .map((c) => (
              <li key={c.id} data-p="stage-step" className="border border-line p-4">
                <BasisTag basis={c.basis} />
                <p className="mt-2 font-display text-h3 leading-tight text-fg">{c.name}</p>
              </li>
            ))}
        </ul>
        {stages
          .filter((c) => c.basis === 'concept')
          .map((c) => (
            <div key={c.id} data-p="stage-step" className="mt-3 border border-dashed border-accent/60 p-4">
              <BasisTag basis={c.basis} />
              <p className="mt-2 font-display text-h3 leading-tight text-fg">{c.name}</p>
              <p className="mt-1 text-body text-fg-muted">{c.role}</p>
            </div>
          ))}
      </div>
    </figure>
  )
}
