import { chapters } from '@/chapters/registry'
import { StoryLayout } from '@/components/layout/StoryLayout'
import { MotionProvider } from './providers/MotionProvider'
import { ScrollProvider } from './providers/ScrollProvider'
import { StoryProvider } from './providers/StoryProvider'

/** Provider order matters: scroll reads the motion preference; story reads nothing but its chapters. */
export function App() {
  return (
    <MotionProvider>
      <ScrollProvider>
        <StoryProvider chapters={chapters}>
          <StoryLayout />
        </StoryProvider>
      </ScrollProvider>
    </MotionProvider>
  )
}
