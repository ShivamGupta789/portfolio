import { ScrollTrigger } from './gsap'

/**
 * Chrome tone: keeps the fixed top bar and progress rail legible over light
 * surfaces, without React re-renders.
 *
 * Each light surface "holds" a probe while it sits under that piece of chrome.
 * The <html> attribute is set while ANY holder exists and removed when the last
 * one releases, so overlapping or adjacent surfaces never fight. CSS in base.css
 * re-maps the chrome's colour tokens from those attributes.
 */

export type ChromeProbe = 'top' | 'rail'

const PROBES: readonly ChromeProbe[] = ['top', 'rail']
const ATTRIBUTE: Record<ChromeProbe, 'chromeTop' | 'chromeRail'> = { top: 'chromeTop', rail: 'chromeRail' }
const holders: Record<ChromeProbe, Set<object>> = { top: new Set(), rail: new Set() }

function apply(probe: ChromeProbe) {
  const root = document.documentElement
  if (holders[probe].size > 0) root.dataset[ATTRIBUTE[probe]] = 'light'
  else delete root.dataset[ATTRIBUTE[probe]]
}

export function setChromeTone(probe: ChromeProbe, holder: object, light: boolean) {
  const had = holders[probe].has(holder)
  if (light === had) return
  if (light) holders[probe].add(holder)
  else holders[probe].delete(holder)
  apply(probe)
}

export function releaseChromeTone(holder: object) {
  for (const probe of PROBES) setChromeTone(probe, holder, false)
}

/** Viewport Y (px) where each piece of chrome sits. */
export function chromeProbeY(probe: ChromeProbe): number {
  if (probe === 'rail') return window.innerHeight / 2
  const header = document.querySelector('header')
  return header ? header.getBoundingClientRect().height / 2 : 36
}

interface WatchOptions {
  trigger: Element
  /** Custom start scroll position (defaults to the trigger's top reaching each probe). */
  start?: () => number
}

/**
 * Holds both probes while `trigger` lies under them. Re-evaluates on every
 * ScrollTrigger refresh (resize, layout change). Returns a cleanup that kills
 * the triggers and releases the holder — call it on unmount.
 */
export function watchChromeTone({ trigger, start }: WatchOptions): () => void {
  const holder = {}
  const triggers = PROBES.map((probe) =>
    ScrollTrigger.create({
      trigger,
      start: start ?? (() => `top ${chromeProbeY(probe)}px`),
      end: () => `bottom ${chromeProbeY(probe)}px`,
      invalidateOnRefresh: true,
      onToggle: (self) => setChromeTone(probe, holder, self.isActive),
      onRefresh: (self) => setChromeTone(probe, holder, self.isActive),
    }),
  )
  return () => {
    triggers.forEach((t) => t.kill())
    releaseChromeTone(holder)
  }
}
