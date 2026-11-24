import type Lenis from 'lenis'
import { createContext } from 'react'

export type ScrollTarget = number | string | HTMLElement

export interface ScrollToOptions {
  /** Jump without easing. Always true when reduced motion is on. */
  immediate?: boolean
  offset?: number
}

export interface ScrollContextValue {
  /** Current Lenis instance — null on touch devices, with reduced motion, or before init. Read it in effects/handlers, not during render. */
  getLenis: () => Lenis | null
  scrollTo: (target: ScrollTarget, options?: ScrollToOptions) => void
  /** Freeze page scroll (e.g. while a modal menu is open). */
  lock: () => void
  unlock: () => void
}

export const ScrollContext = createContext<ScrollContextValue | null>(null)
