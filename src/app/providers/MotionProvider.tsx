import { domAnimation, LazyMotion, MotionConfig } from 'motion/react'
import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import { MEDIA } from '@/lib/motion-tokens'
import { MotionContext, type MotionPreference } from './motion-context'

const STORAGE_KEY = 'bts:motion'

function readStoredPreference(): MotionPreference {
  try {
    const value = window.localStorage.getItem(STORAGE_KEY)
    return value === 'reduce' || value === 'full' ? value : 'system'
  } catch {
    return 'system'
  }
}

export function MotionProvider({ children }: { children: ReactNode }) {
  const systemReduced = useMediaQuery(MEDIA.reducedMotion)
  const [preference, setPreferenceState] = useState<MotionPreference>(readStoredPreference)

  const reduced = preference === 'reduce' || (preference === 'system' && systemReduced)

  const setPreference = useCallback((next: MotionPreference) => {
    setPreferenceState(next)
    try {
      if (next === 'system') window.localStorage.removeItem(STORAGE_KEY)
      else window.localStorage.setItem(STORAGE_KEY, next)
    } catch {
      /* storage unavailable — preference lasts for this visit only */
    }
  }, [])

  // Expose to CSS (base.css neutralises CSS transitions under data-motion="reduced").
  useEffect(() => {
    document.documentElement.dataset.motion = reduced ? 'reduced' : 'full'
  }, [reduced])

  const value = useMemo(() => ({ reduced, preference, setPreference }), [reduced, preference, setPreference])

  return (
    <MotionContext.Provider value={value}>
      {/*
        LazyMotion + `m.*` components ship only the domAnimation feature set
        (animations, variants, exit, hover/tap/focus, inView). `strict` throws if
        a full `motion.*` component sneaks in. Switch to domMax if drag/layout is needed.
        reducedMotion 'always' keeps opacity fades but drops transform/layout animation.
      */}
      <LazyMotion features={domAnimation} strict>
        <MotionConfig reducedMotion={reduced ? 'always' : 'never'}>{children}</MotionConfig>
      </LazyMotion>
    </MotionContext.Provider>
  )
}
