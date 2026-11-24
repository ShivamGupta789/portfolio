/**
 * The ONLY place GSAP plugins are registered. Import gsap from here, never from 'gsap' directly.
 */
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { CustomEase } from 'gsap/CustomEase'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { BEZIER, DURATION, EASE } from './motion-tokens'

gsap.registerPlugin(ScrollTrigger, SplitText, CustomEase, useGSAP)

const toPath = ([x1, y1, x2, y2]: readonly number[]) => `M0,0 C${x1},${y1} ${x2},${y2} 1,1`
CustomEase.create(EASE.outExpo, toPath(BEZIER.outExpo))
CustomEase.create(EASE.inOutQuart, toPath(BEZIER.inOutQuart))
CustomEase.create(EASE.cinematic, toPath(BEZIER.cinematic))

gsap.defaults({ ease: EASE.cinematic, duration: DURATION.base })

// iOS address-bar show/hide fires resize events; don't recalculate every pin for it.
ScrollTrigger.config({ ignoreMobileResize: true })

export { gsap, ScrollTrigger, SplitText, useGSAP }
