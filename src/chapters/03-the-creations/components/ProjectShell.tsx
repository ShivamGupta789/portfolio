import type { ReactNode } from 'react'
import { Surface } from '@/components/layout/Surface'
import { cn } from '@/lib/cn'
import { creations, type Project } from '../creations.content'
import { Block, ComponentList, Notes, ProjectHeader, ProjectLinks, Steps, TechStack } from './ProjectParts'

const { labels } = creations

interface ProjectShellProps {
  project: Project
  /** Desktop + full motion: the visual column stays in view while the text scrolls. */
  sticky: boolean
  /** The project's own visual (decorative or real output). */
  visual?: ReactNode
  visualSide?: 'left' | 'right'
  /** Lights a component in the visual while it's hovered in the list. */
  active?: string | null
  onActive?: (id: string | null) => void
}

/**
 * The reusable project presentation: an <article> labelled by its title, a header, then a
 * visual column beside the text — overview, how it's built (each part with its basis),
 * technology, source and notes. Light projects sit on an ivory <Surface>, so the fixed
 * chrome switches tone over them. Missing information renders as pending, never blank.
 */
export function ProjectShell({ project, sticky, visual, visualSide = 'left', active, onActive }: ProjectShellProps) {
  const light = project.tone === 'light'
  const body = (
    <article
      id={`project-${project.id}`}
      aria-labelledby={`project-${project.id}-title`}
      tabIndex={-1}
      data-p="project"
      className="relative px-safe py-section outline-none"
    >
      <div className="mx-auto max-w-story lg:pr-20">
        <ProjectHeader project={project} />

        <div data-p="stage" className="mt-16 grid gap-x-16 gap-y-14 md:mt-24 lg:grid-cols-12">
          {visual && (
            <div className={cn('min-w-0 lg:col-span-7 lg:row-start-1', visualSide === 'right' ? 'lg:col-start-6' : 'lg:col-start-1')}>
              <div data-p="visual" className={cn(sticky && 'lg:sticky lg:top-[calc(var(--chrome-height)+2rem)]')}>
                {visual}
              </div>
            </div>
          )}

          <div className={cn('grid min-w-0 content-start gap-12 lg:col-span-5 lg:row-start-1', visualSide === 'right' ? 'lg:col-start-1' : 'lg:col-start-8', !visual && 'lg:col-span-7')}>
            {project.statusNote && (
              <p data-p="reveal" className="max-w-[44ch] text-lead text-pretty text-fg">
                {project.statusNote}
              </p>
            )}
            <Block title={labels.summary}>
              <p className="max-w-[48ch] text-body text-fg-muted">{project.summary ?? labels.pending}</p>
            </Block>
            {project.components && (
              <Block title={labels.components}>
                <ComponentList items={project.components} active={active} onActive={onActive} />
              </Block>
            )}
            {project.steps && (
              <Block title={labels.steps}>
                <Steps steps={project.steps} />
              </Block>
            )}
            <Block title={labels.stack}>
              {project.stack ? <TechStack stack={project.stack} /> : <p className="text-body text-fg-muted">{labels.pending}</p>}
            </Block>
            <Block title={labels.links}>
              <ProjectLinks project={project} />
            </Block>
            <Notes notes={project.notes} />
          </div>
        </div>
      </div>
    </article>
  )

  return light ? (
    <Surface tone="light" data-chapter-theme="ivory" data-p="light" className="relative bg-canvas text-fg">
      {body}
    </Surface>
  ) : (
    body
  )
}
