import { useRef, useState } from 'react'
import { useChapterTimeline } from '@/hooks/useChapterTimeline'
import { animateAgentForge } from '../animations/agentforge'
import { revealProject } from '../animations/shared'
import { animateFrames, animateMetro, animateUrl } from '../animations/visuals'
import { BasisTag } from '../components/ProjectParts'
import { ProjectShell } from '../components/ProjectShell'
import type { Project } from '../creations.content'
import { AgentGraph } from '../visuals/AgentGraph'
import { FramesVisual } from '../visuals/FramesVisual'
import { MetroLine } from '../visuals/MetroLine'
import { UrlVisual } from '../visuals/UrlVisual'
import { PendingProject } from './PendingProject'

/**
 * One project, chosen by its data: the shared ProjectShell plus the visual its `visual`
 * key names. A project with no matching visual still renders (text column only), so new
 * projects can be added through content alone.
 */
export function ProjectScene({ project, sticky }: { project: Project; sticky: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState<string | null>(null)

  useChapterTimeline(
    ref,
    ({ scope, reduced }) => {
      if (reduced) return
      revealProject(scope)
      if (project.visual === 'agents') animateAgentForge(scope, sticky)
      if (project.visual === 'frames') animateFrames(scope)
      if (project.visual === 'metro') animateMetro(scope, sticky)
      if (project.visual === 'url') animateUrl(scope)
    },
    [sticky, project.visual],
  )

  if (project.visual === 'pending')
    return (
      <div ref={ref}>
        <PendingProject project={project} />
      </div>
    )

  let visual = null
  let side: 'left' | 'right' = 'left'
  if (project.visual === 'agents' && project.components)
    visual = (
      <figure className="m-0">
        <AgentGraph components={project.components} active={active} />
        <div aria-hidden className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
          <BasisTag basis="built" />
          <BasisTag basis="in-progress" />
          <BasisTag basis="designed" />
        </div>
        {project.visualCaption && <figcaption className="mt-3 text-caption leading-relaxed tracking-[0.02em] text-fg-muted">{project.visualCaption}</figcaption>}
      </figure>
    )
  if (project.visual === 'frames') {
    visual = <FramesVisual project={project} />
    side = 'right'
  }
  if (project.visual === 'metro')
    visual = (
      <figure className="m-0">
        <MetroLine />
        {project.forecastNote && (
          <p className="mt-6 border-l border-accent pl-4 text-body text-fg">
            <span className="font-label text-caption font-semibold tracking-[0.2em] text-accent uppercase">Note · </span>
            {project.forecastNote}
          </p>
        )}
        {project.visualCaption && <figcaption className="mt-4 text-caption leading-relaxed tracking-[0.02em] text-fg-muted">{project.visualCaption}</figcaption>}
      </figure>
    )
  if (project.visual === 'url') {
    visual = <UrlVisual caption={project.visualCaption} />
    side = 'right'
  }

  return (
    <div ref={ref}>
      <ProjectShell project={project} sticky={sticky} visual={visual} visualSide={side} active={active} onActive={setActive} />
    </div>
  )
}
