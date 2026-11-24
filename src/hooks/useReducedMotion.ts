import { useContext } from 'react'
import { MotionContext } from '@/app/providers/motion-context'

/** Full motion-preference API (resolved flag + user override). */
export function useMotionPreference() {
  const ctx = useContext(MotionContext)
  if (!ctx) throw new Error('useMotionPreference must be used inside <MotionProvider>')
  return ctx
}

/** Resolved reduced-motion flag: OS preference, unless the user overrode it on-site. */
export function useReducedMotion(): boolean {
  return useMotionPreference().reduced
}
