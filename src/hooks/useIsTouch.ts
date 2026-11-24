import { MEDIA } from '@/lib/motion-tokens'
import { useMediaQuery } from './useMediaQuery'

/** True on touch-first devices (no hover / coarse pointer). */
export function useIsTouch(): boolean {
  return !useMediaQuery(MEDIA.finePointer)
}
