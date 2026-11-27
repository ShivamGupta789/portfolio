import type { ChapterProps } from '@/types/chapter'
import './next-frame.css'
import { FinalFrameScene } from './scenes/FinalFrameScene'
import { InvitationScene } from './scenes/InvitationScene'
import { PresentScene } from './scenes/PresentScene'
import { ReflectionScene } from './scenes/ReflectionScene'

/**
 * Chapter 06 — The Next Frame. The finale: a brief look back (links to every chapter),
 * the identity, an invitation, and one empty frame filling with light. Short, normal
 * document flow, nothing pinned. Copy in next-frame.content.ts; links in content/site.ts.
 */
export default function TheNextFrame({ chapter }: ChapterProps) {
  return (
    <div className="bg-canvas">
      <ReflectionScene chapter={chapter} />
      <PresentScene />
      <InvitationScene />
      <FinalFrameScene />
    </div>
  )
}
