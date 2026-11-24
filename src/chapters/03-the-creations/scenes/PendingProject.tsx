import { creations, type Project } from '../creations.content'
import { ProjectHeader } from '../components/ProjectParts'

/**
 * A reserved project: its number, name and status only. Nothing about what it does or
 * how it was built is shown until verified details are supplied — then give the entry a
 * summary, components and a visual, and it becomes a full scene.
 */
export function PendingProject({ project }: { project: Project }) {
  return (
    <article id={`project-${project.id}`} aria-labelledby={`project-${project.id}-title`} tabIndex={-1} data-p="project" className="relative px-safe py-section outline-none">
      <div className="mx-auto max-w-story lg:pr-20">
        <ProjectHeader project={project} />
        <div data-p="stage" className="mt-14 md:mt-20">
          <div data-p="reveal" className="grid min-h-[16rem] place-items-center border border-dashed border-accent/50 px-6 py-16 text-center md:min-h-[22rem]">
            <div>
              <p className="font-display text-h2 font-light text-fg italic">{creations.labels.pendingNote}</p>
              <p className="mt-5 font-label text-caption font-medium tracking-[0.24em] text-fg-muted uppercase">{creations.labels.pending}</p>
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}
