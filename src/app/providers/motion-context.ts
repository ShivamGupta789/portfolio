import { createContext } from 'react'

/** 'system' follows prefers-reduced-motion; the others are explicit user overrides. */
export type MotionPreference = 'system' | 'reduce' | 'full'

export interface MotionContextValue {
  /** The resolved answer every animation should respect. */
  reduced: boolean
  preference: MotionPreference
  setPreference: (preference: MotionPreference) => void
}

export const MotionContext = createContext<MotionContextValue | null>(null)
