import { cn } from '@/lib/cn'

/**
 * Cinematic mode: scenes are stacked layers inside one pinned 100svh stage.
 * Static mode (reduced motion): the same scenes flow as normal full-height
 * sections, fully visible — no animation state can ever hide content.
 */
export function sceneClass(cinematic: boolean, className?: string) {
  return cn(
    'flex flex-col items-center justify-center px-safe text-center',
    cinematic ? 'pointer-events-none absolute inset-0' : 'relative min-h-svh py-section',
    className,
  )
}
