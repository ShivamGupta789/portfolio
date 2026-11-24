/**
 * Motion tokens for GSAP + Motion.
 * Mirrors the motion section of src/styles/tokens.css — KEEP IN SYNC.
 * Durations are in seconds (both libraries use seconds).
 */

export const DURATION = {
  instant: 0.1,
  fast: 0.2,
  base: 0.4,
  slow: 0.8,
  cinematic: 1.4,
} as const

export const STAGGER = {
  tight: 0.03,
  base: 0.08,
  loose: 0.15,
} as const

/** Cubic-bezier control points — used by Motion and to build GSAP CustomEases. */
export const BEZIER = {
  outExpo: [0.16, 1, 0.3, 1],
  inOutQuart: [0.76, 0, 0.24, 1],
  cinematic: [0.65, 0, 0.15, 1],
} as const satisfies Record<string, readonly [number, number, number, number]>

/** GSAP ease names (registered in lib/gsap.ts so they match the CSS curves exactly). */
export const EASE = {
  outExpo: 'outExpo',
  inOutQuart: 'inOutQuart',
  cinematic: 'cinematic',
  linear: 'none',
} as const

/** Media queries shared by JS (gsap.matchMedia, hooks). */
export const MEDIA = {
  desktop: '(min-width: 1024px)',
  mobile: '(max-width: 1023.98px)',
  /** A real mouse/trackpad — where Lenis smooth scrolling is enabled. */
  finePointer: '(hover: hover) and (pointer: fine)',
  reducedMotion: '(prefers-reduced-motion: reduce)',
} as const
