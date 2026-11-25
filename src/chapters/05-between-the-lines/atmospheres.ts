import type { CSSProperties } from 'react'
import type { AtmosphereId } from './poems/types'

/** Decorative particles a section may carry (never rendered under reduced motion). */
export type ParticleKind = 'dust' | 'glints' | 'petals' | 'stars'

export interface Atmosphere {
  /** The colour text sits on. Contrast is checked against this. */
  core: string
  /** Fixed chrome (top bar / rail) palette while this sits under it. */
  tone: 'light' | 'dark'
  fg: string
  muted: string
  accent: string
  /** Hairlines. */
  line: string
  /** Optional soft light layered over the core (never under text at full strength). */
  glow?: string
  particles?: ParticleKind
  /** A colour to route a light ↔ dark arrival through (avoids grey midpoints). */
  via?: string
}

/**
 * Restrained palette: blush, dusty rose, ivory, muted gold, occasional midnight.
 * Verse uses `fg` on `core` (≥ 4.5:1, verified in the browser suite).
 */
export const ATMOSPHERES: Record<AtmosphereId, Atmosphere> = {
  'first-glance': {
    core: '#1d1620',
    tone: 'dark',
    fg: '#f4ebe1',
    muted: '#c9b7a8',
    accent: '#dcb886',
    line: 'rgb(244 235 225 / 0.14)',
    glow: 'radial-gradient(ellipse 55% 42% at 50% 46%, rgb(220 184 134 / 0.2), transparent 72%)',
    particles: 'dust',
  },
  sunlight: {
    core: '#f6ead7',
    tone: 'light',
    fg: '#2b1f17',
    muted: '#6b5444',
    accent: '#8f6226',
    line: 'rgb(43 31 23 / 0.14)',
    glow: 'radial-gradient(ellipse 50% 60% at 86% 22%, rgb(255 236 196 / 0.9), transparent 70%)',
    particles: 'glints',
    via: '#b9906f',
  },
  understanding: {
    core: '#f0dcd5',
    tone: 'light',
    fg: '#33222a',
    muted: '#6e5059',
    accent: '#85434f',
    line: 'rgb(51 34 42 / 0.14)',
  },
  dusk: {
    core: '#5a3a47',
    tone: 'dark',
    fg: '#f7e9e6',
    muted: '#dcc1c4',
    accent: '#f0bdb7',
    line: 'rgb(247 233 230 / 0.16)',
    particles: 'petals',
    via: '#b98892',
  },
  'dusk-glow': {
    core: '#6b4452',
    tone: 'dark',
    fg: '#f9ece8',
    muted: '#e2c8ca',
    accent: '#f4c6bd',
    line: 'rgb(249 236 232 / 0.16)',
    glow: 'radial-gradient(ellipse 65% 42% at 40% 50%, rgb(240 189 170 / 0.16), transparent 75%)',
    particles: 'petals',
  },
  newsprint: {
    core: '#f3efe6',
    tone: 'light',
    fg: '#1b1916',
    muted: '#56504a',
    accent: '#8c2f2b',
    line: 'rgb(27 25 22 / 0.18)',
    glow: 'radial-gradient(ellipse 70% 55% at 50% 40%, rgb(255 252 244 / 0.8), transparent 75%)',
  },
  unfinished: {
    core: '#141019',
    tone: 'dark',
    fg: '#efe8f0',
    muted: '#aca2b4',
    accent: '#cdbbd9',
    line: 'rgb(239 232 240 / 0.14)',
    particles: 'stars',
  },
}

/** Chapter scenes outside the poems. */
export const SCENE = {
  /** Continues Chapter 04's ivory page. */
  paper: { core: '#f1efe9', tone: 'light', fg: '#1a1416', muted: '#5f5458', accent: '#8a5560', line: 'rgb(26 20 22 / 0.12)' },
  /** The contents page: the ivory sinks through rose into midnight plum. */
  twilight: {
    core: '#1a1420',
    tone: 'dark',
    fg: '#f3eaee',
    muted: '#b8a9b6',
    accent: '#e0b9be',
    line: 'rgb(243 234 238 / 0.14)',
    via: '#b88f98',
    glow: 'radial-gradient(ellipse 60% 50% at 80% 30%, rgb(184 143 152 / 0.16), transparent 70%)',
  },
  /** The Last Line: a blank journal page at dawn. */
  dawn: { core: '#f3ede4', tone: 'light', fg: '#1d1719', muted: '#5f5458', accent: '#8a5560', line: 'rgb(29 23 25 / 0.12)', via: '#b98a8f' },
} satisfies Record<string, Atmosphere>

/** Local design tokens for a section, so shared utilities (text-fg, bg-line…) follow its mood. */
export function tokens(a: { core: string; fg: string; muted: string; accent: string; line: string }): CSSProperties {
  return {
    ['--color-canvas' as string]: a.core,
    ['--color-fg' as string]: a.fg,
    ['--color-fg-muted' as string]: a.muted,
    ['--color-accent' as string]: a.accent,
    ['--color-line' as string]: a.line,
    color: a.fg,
  }
}

/* ---------- Smooth arrivals between moods ---------- */

const hex = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)) as [number, number, number]
const toHex = (rgb: number[]) => `#${rgb.map((v) => Math.round(v).toString(16).padStart(2, '0')).join('')}`
const smootherstep = (t: number) => t * t * t * (t * (t * 6 - 15) + 10)

/** Colour on an eased curve from `a` to `b`, optionally bending through `via` (no grey midpoints). */
function mix(a: string, b: string, t: number, via?: string) {
  const e = smootherstep(t)
  const [A, B] = [hex(a), hex(b)]
  if (!via) return toHex(A.map((v, i) => v + (B[i]! - v) * e))
  const V = hex(via)
  return toHex(A.map((v, i) => (1 - e) ** 2 * v + 2 * (1 - e) * e * V[i]! + e * e * B[i]!))
}

/**
 * Background for a section that arrives from `from`: an eased blend over its first
 * `blend` (CSS length — the section's top padding, so no text sits on it), then the
 * solid core. Many stops, so the transition has no visible edge.
 */
export function arrival(from: string, to: string, blend: string, via?: string, steps = 10): string {
  const stops = Array.from({ length: steps + 1 }, (_, k) => `${mix(from, to, k / steps, via)} calc(${blend} * ${(k / steps).toFixed(2)})`)
  return `linear-gradient(to bottom, ${stops.join(', ')}, ${to} 100%)`
}

/** The section blend length (and matching top padding). */
export const BLEND = 'clamp(5rem, 13vh, 8.5rem)'
/** Between moods of the same tone (dark → dark, light → light): the change is gentle. */
export const BLEND_SHORT = 'clamp(2.5rem, 6vh, 4rem)'
/** The longer sink from the ivory opening into the twilight contents. */
export const BLEND_LONG = 'clamp(8rem, 22vh, 13rem)'
