import { useEffect, type RefObject } from 'react'
import { gsap } from '@/lib/gsap'

/**
 * Pointer response for Scene 02, without React re-renders:
 * - the point drifts slightly toward the cursor (`point-follow`)
 * - an ambient pool of light trails the cursor (`ambient-follow`)
 * - the halo brightens as the cursor nears the point (`halo-boost`)
 * Only enabled for fine pointers with full motion; listens on the stage only.
 */
export function useLightPointer(stageRef: RefObject<HTMLElement | null>, enabled: boolean) {
  useEffect(() => {
    const stage = stageRef.current
    if (!enabled || !stage) return
    const q = gsap.utils.selector(stage)
    const [point] = q('[data-o="point-follow"]')
    const [ambient] = q('[data-o="ambient-follow"]')
    const [boost] = q('[data-o="halo-boost"]')
    if (!point || !ambient || !boost) return

    const pointX = gsap.quickTo(point, 'x', { duration: 1.2, ease: 'power3' })
    const pointY = gsap.quickTo(point, 'y', { duration: 1.2, ease: 'power3' })
    const ambientX = gsap.quickTo(ambient, 'x', { duration: 1.8, ease: 'power3' })
    const ambientY = gsap.quickTo(ambient, 'y', { duration: 1.8, ease: 'power3' })
    const boostOpacity = gsap.quickTo(boost, 'opacity', { duration: 0.6, ease: 'power2' })
    gsap.set(ambient, { autoAlpha: 1 })

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' && event.pointerType !== 'pen') return
      const rect = stage.getBoundingClientRect()
      const dx = event.clientX - (rect.left + rect.width / 2)
      const dy = event.clientY - (rect.top + rect.height / 2)
      pointX(dx * 0.06)
      pointY(dy * 0.06)
      ambientX(dx)
      ambientY(dy)
      const proximity = 1 - Math.min(1, Math.hypot(dx, dy) / (Math.min(rect.width, rect.height) * 0.45))
      boostOpacity(proximity * proximity)
    }
    const onLeave = () => {
      pointX(0)
      pointY(0)
      boostOpacity(0)
    }

    stage.addEventListener('pointermove', onMove)
    stage.addEventListener('pointerleave', onLeave)
    return () => {
      stage.removeEventListener('pointermove', onMove)
      stage.removeEventListener('pointerleave', onLeave)
      gsap.killTweensOf([point, ambient, boost])
      gsap.set([point, ambient, boost], { clearProps: 'all' })
    }
  }, [stageRef, enabled])
}
